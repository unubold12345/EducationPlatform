import "server-only";
import type { ReactNode } from "react";
import { Manrope } from "next/font/google";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { RETURN_HEADER, signInPath } from "@/lib/sign-in-gate";
import { WorkspaceShell } from "./shell";
import { shellAccount } from "./data";
import "./workspace.css";

// Mongolian Ө and Ү live in the cyrillic-ext subset, so both Cyrillic subsets are required.
const workspaceFont = Manrope({ subsets: ["latin", "cyrillic", "cyrillic-ext"], variable: "--font-wsp", display: "swap" });

/** Server half of the Workspace frame: who is signed in and which plans are active. The daily streak was removed
 * on 2026-11-14 (owner request). */
export async function WorkspaceFrame({ children }: { children: ReactNode }) {
  // Guests never see the Workspace (owner rule 2026-11-23): no verified session, no shell and no page inside it.
  // `src/proxy.ts` already turned away requests without a cookie and names the address to return to.
  if (!await getSession()) redirect(signInPath((await headers()).get(RETURN_HEADER)));
  const account = await shellAccount();
  return <WorkspaceShell account={account} fontClass={workspaceFont.variable}>{children}</WorkspaceShell>;
}
