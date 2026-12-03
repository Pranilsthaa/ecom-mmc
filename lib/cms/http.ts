import { hasAdminSession, isSameOrigin } from "./auth";

export function adminJson(body: unknown, status = 200, headers?: Record<string, string>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function checkAdminRequest(request: Request) {
  if (!(await hasAdminSession())) return adminJson({ error: "Sign in to continue." }, 401);
  if (request.method !== "GET" && !isSameOrigin(request)) {
    return adminJson({ error: "Open the admin page and try again." }, 403);
  }
  return null;
}
