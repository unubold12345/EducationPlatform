"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function ConnectGoogle({ linked }: { linked: boolean }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function connect() {
    if (pending) return;
    setPending(true); setError("");
    try {
      const result = await authClient.linkSocial({ provider: "google", callbackURL: "/workspace/profile", errorCallbackURL: "/workspace/profile" });
      if (!result.error) return;
      setError("Google холбож чадсангүй. Дахин оролдоно уу.");
    } catch { setError("Холболт тасарлаа. Дахин оролдоно уу."); }
    setPending(false);
  }
  // The linked/not linked state is the profile row's value; this is only the row's action.
  if (linked) return null;
  return <div className="google-connection"><button className="button secondary small" type="button" disabled={pending} onClick={connect}>{pending ? "Google рүү шилжиж байна…" : "Google холбох"}</button>{error && <p className="error-message" role="alert">{error}</p>}</div>;
}
