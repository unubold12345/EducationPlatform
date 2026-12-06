"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
export function SignOut() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function signOut() {
    setPending(true); setError("");
    try {
      const result = await authClient.signOut();
      if (result.error) throw new Error("signout");
      // A full page load, so no Workspace page the router fetched while signed in is shown again.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- the full load is the point
      window.location.assign("/login");
    } catch { setError("Гарч чадсангүй. Дахин оролдоно уу."); }
    finally { setPending(false); }
  }
  return <div><button className="button secondary small" onClick={signOut} disabled={pending}>{pending ? "Түр хүлээнэ үү…" : "Гарах"}</button>{error ? <p role="alert" className="error-message">{error}</p> : null}</div>;
}

