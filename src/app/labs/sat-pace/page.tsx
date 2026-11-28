import { redirect } from "next/navigation";

// The SAT pacing trainer's old address (2026-11-20). Since 2026-11-24 (owner request: pick a section of a mock, not random
// 5 or 10 questions) every exam's time management is one trainer at /labs/pace/<exam>.
export default function SatPacePage() {
  redirect("/labs/pace/sat");
}
