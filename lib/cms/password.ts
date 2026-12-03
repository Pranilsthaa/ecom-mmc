import { randomBytes, scrypt, scryptSync, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const deriveKey = promisify(scrypt);

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

export function isPasswordHash(value: string | undefined): value is string {
  return typeof value === "string" && /^[a-f0-9]{32}:[a-f0-9]{128}$/.test(value);
}

export async function matchesPassword(password: string, hash: string) {
  const [salt, key] = hash.split(":");
  const candidate = await deriveKey(password, salt, 64) as Buffer;
  return timingSafeEqual(candidate, Buffer.from(key, "hex"));
}
