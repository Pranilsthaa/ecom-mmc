import {
  isSameOrigin,
  SESSION_COOKIE,
  sessionCookieOptions,
} from "@/lib/cms/auth";
import { adminJson } from "@/lib/cms/http";
import { NextResponse } from "next/server";

export function POST(request: Request) {
  if (!isSameOrigin(request))
    return adminJson({ error: "Open the admin page and try again." }, 403);
  const response = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set(SESSION_COOKIE, "", {
    ...sessionCookieOptions,
    maxAge: 0,
  });
  return response;
}
