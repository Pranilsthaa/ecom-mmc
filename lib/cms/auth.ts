import { cookies } from "next/headers";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cmsDatabase } from "./database";
import { isPasswordHash } from "./password";

export const SESSION_COOKIE = "mmc_admin";
const sessionAge = 60 * 60 * 8;
const loginWindow = 5 * 60;
const maxAttempts = 12;

export function authSettings() {
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (
    !isPasswordHash(passwordHash) ||
    !secret ||
    secret.length < 32 ||
    !process.env.MMC_DATABASE_URL
  ) {
    return null;
  }
  return { passwordHash, secret };
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge: sessionAge,
};

function signature(
  payload: string,
  settings: NonNullable<ReturnType<typeof authSettings>>,
) {
  return createHmac("sha256", settings.secret)
    .update(settings.passwordHash)
    .update(".")
    .update(payload)
    .digest("hex");
}

export function createAdminSession(
  settings: NonNullable<ReturnType<typeof authSettings>>,
) {
  const expiresAt = Math.floor(Date.now() / 1000) + sessionAge;
  const payload = `${expiresAt}.${randomBytes(16).toString("hex")}`;
  return `${payload}.${signature(payload, settings)}`;
}

export async function hasAdminSession() {
  const session = (await cookies()).get(SESSION_COOKIE)?.value;
  const settings = authSettings();
  if (
    !settings ||
    !session ||
    !/^\d{1,12}\.[a-f0-9]{32}\.[a-f0-9]{64}$/.test(session)
  ) {
    return false;
  }

  const boundary = session.lastIndexOf(".");
  const payload = session.slice(0, boundary);
  const expiration = Number(payload.split(".")[0]);
  if (expiration <= Math.floor(Date.now() / 1000)) return false;

  return timingSafeEqual(
    Buffer.from(session.slice(boundary + 1), "hex"),
    Buffer.from(signature(payload, settings), "hex"),
  );
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  if (origin === new URL(request.url).origin) return true;
  // Next's request URL can use an internal host when it is behind a proxy.
  const host = request.headers.get("host");
  return Boolean(
    host &&
    (origin === `https://${host}` ||
      (process.env.NODE_ENV !== "production" && origin === `http://${host}`)),
  );
}

export async function reserveLoginAttempt() {
  const now = Math.floor(Date.now() / 1000);
  const windowStart = now - (now % loginWindow);
  const sql = cmsDatabase();
  const [attempt] = await sql.begin(async (tx) => {
    await tx`DELETE FROM cms_login_attempts WHERE window_start < ${windowStart - loginWindow}`;
    return tx<{ count: number }[]>`
      INSERT INTO cms_login_attempts (window_start, count) VALUES (${windowStart}, 1)
      ON CONFLICT (window_start) DO UPDATE SET count = cms_login_attempts.count + 1
      WHERE cms_login_attempts.count < ${maxAttempts}
      RETURNING count
    `;
  });
  return attempt ? 0 : windowStart + loginWindow - now;
}
