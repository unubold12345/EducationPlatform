import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/session";
import { coachingPlan, SAT_DOMAINS } from "@/modules/pro-perks/service";
import { CoachingLocked } from "@/modules/pro-perks/progress";
import { SatDrill } from "@/modules/pro-perks/drill";
import { typeTip } from "@/modules/pro-perks/tips";
import styles from "@/modules/pro-perks/pro.module.css";

export const metadata: Metadata = { title: "SAT чадварын дасгал", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

// SAT Pro → weak-spot plan → ten SAT questions of one skill domain (?type=). The plan is checked here and again by
// the drill API; answers go through the practice check API.
export default async function SatDrillPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const user = await requireUser("/labs/progress");
  const requested = (await searchParams).type;
  const domain = SAT_DOMAINS.find(item => item === requested) ?? SAT_DOMAINS[0];
  const plan = await coachingPlan(user.id, ["sat"]);
  return <div className={"wsp-page " + styles.page}>
    <Link className="wsp-back" href="/labs/progress?exam=sat">← Ахиц ба таамаг</Link>
    <header className={styles.head}><div><h1 lang="en">{domain}</h1><p className={styles.muted}>{typeTip(domain)}</p></div></header>
    {plan ? <SatDrill key={domain} domain={domain} domains={SAT_DOMAINS} /> : <CoachingLocked feature="drill" />}
  </div>;
}
