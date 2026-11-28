"use client";

import { useId, useState, type ReactNode } from "react";

// One row of the profile's account card: what it is, its current value, and a button that opens its form under the row
// (2026-11-26 overview board). The form stays mounted while closed, so a save message survives the router refresh.
export function ProfileEditRow({ label, value, action, className, children }: { label: string; value: ReactNode; action: string; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return <div className={"profile-setting" + (className ? " " + className : "") + (open ? " is-open" : "")}>
    <span className="profile-setting-label" id={id + "label"}>{label}</span>
    <div className="profile-setting-value">{value}</div>
    <button type="button" className="profile-setting-action" aria-expanded={open} aria-controls={id + "panel"} aria-describedby={id + "label"} onClick={() => setOpen(shown => !shown)}>{open ? "Болих" : action}</button>
    <div className="profile-setting-panel" id={id + "panel"} hidden={!open}>{children}</div>
  </div>;
}
