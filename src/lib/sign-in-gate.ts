// The Workspace is for signed-in students only (owner rule 2026-11-23). `src/proxy.ts` turns away requests with no
// session cookie; `WorkspaceFrame` then checks the session itself. Both send the visitor to this address.

/** Request header the proxy sets with the address asked for, so the frame can return there after sign-in. */
export const RETURN_HEADER = "x-education-return-path";

/** The sign-in address that returns to `path`; the login page keeps only paths `safeReturnPath` knows. */
export function signInPath(path: string | null | undefined) {
  return path && path.startsWith("/") && !path.startsWith("//") && path.length <= 300 ? "/login?next=" + encodeURIComponent(path) : "/login";
}
