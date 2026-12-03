import {
  authSettings,
  createAdminSession,
  isSameOrigin,
  reserveLoginAttempt,
  SESSION_COOKIE,
  sessionCookieOptions,
} from "@/lib/cms/auth";
import { adminJson } from "@/lib/cms/http";
import { matchesPassword } from "@/lib/cms/password";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  if (!isSameOrigin(request))
    return adminJson({ error: "Open the sign-in page and try again." }, 403);
  const settings = authSettings();
  if (!settings)
    return adminJson({ error: "Admin access has not been configured." }, 503);

  const body = await request.json().catch(() => null);
  const password: unknown = body?.password;
  if (typeof password !== "string" || !password || password.length > 256) {
    return adminJson({ error: "Enter your admin password." }, 400);
  }

  try {
    const retryAfter = await reserveLoginAttempt();
    if (retryAfter) {
      return adminJson(
        { error: "Too many attempts. Try again in a few minutes." },
        429,
        {
          "Retry-After": String(retryAfter),
        },
      );
    }
    if (!(await matchesPassword(password, settings.passwordHash))) {
      return adminJson({ error: "That password is incorrect." }, 401);
    }

    const response = NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
    response.cookies.set(
      SESSION_COOKIE,
      createAdminSession(settings),
      sessionCookieOptions,
    );
    return response;
  } catch {
    console.error("Admin sign-in service unavailable.");
    return adminJson(
      { error: "Sign-in is unavailable. Try again shortly." },
      503,
    );
  }
}
