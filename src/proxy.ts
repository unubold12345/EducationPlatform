import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
import { RETURN_HEADER, signInPath } from "@/lib/sign-in-gate";

// Guests never enter the Workspace (owner rule 2026-11-23): every address that renders inside the Workspace shell
// (the six layouts that use `WorkspaceFrame`) goes to sign-in when the request carries no session cookie. This is only
// the first check, without the database; `WorkspaceFrame` verifies the session, and each page and API keeps its own.
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname + request.nextUrl.search;
  if (!getSessionCookie(request, { cookiePrefix: "education-platform" })) return NextResponse.redirect(new URL(signInPath(path), request.url));
  // The header is always overwritten here, so a value sent by the browser never reaches the frame.
  const headers = new Headers(request.headers);
  headers.set(RETURN_HEADER, path);
  return NextResponse.next({ request: { headers } });
}

// Keep in step with `inWorkspace` (src/modules/workspace/paths.ts) and the layouts that render `WorkspaceFrame`.
export const config = {
  matcher: ["/workspace/:path*", "/exams/:path*", "/labs/:path*", "/checkout/:path*", "/subscribe/:path*", "/workshops/:path*"],
};
