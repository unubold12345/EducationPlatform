/**
 * Admin usage report: the counting rules, free of database and framework code so they can be tested alone.
 * The report reads tables the site already keeps (accounts, sittings, orders, AI charges); nothing tracks page views.
 */
export const USAGE_PERIODS = [7, 30, 90] as const;
export type UsagePeriod = typeof USAGE_PERIODS[number];
export const usagePeriod = (value: string): UsagePeriod => USAGE_PERIODS.find(days => String(days) === value) ?? 30;

export const USAGE_VIEWS = [["funnel", "Юүлүүр"], ["exams", "Шалгалтаар"], ["tools", "Хэрэгслээр"], ["days", "Өдрөөр"]] as const;
export type UsageView = typeof USAGE_VIEWS[number][0];
export const usageView = (value: string): UsageView => USAGE_VIEWS.find(([key]) => key === value)?.[0] ?? "funnel";

const share = (part: number, whole: number) => whole > 0 ? Math.round((part / whole) * 100) + "%" : "—";

export type FunnelCounts = { signedUp: number; verified: number; started: number; finished: number; paid: number };
/**
 * Accounts opened in the period, and what each of them has done since. Each step is a share of the sign-ups: the steps
 * do not strictly follow one another (a plan can be bought before any mock is finished).
 */
export function funnelRows(counts: FunnelCounts) {
  const steps: [string, number][] = [
    ["Бүртгүүлсэн", counts.signedUp], ["Имэйлээ баталгаажуулсан", counts.verified], ["Шалгалт эсвэл дадлага эхлүүлсэн", counts.started],
    ["Бүтэн mock дуусгасан", counts.finished], ["Багц, шалгалт эсвэл кредит авсан", counts.paid],
  ];
  return steps.map(([label, count]) => ({ label, count, ofAll: share(count, counts.signedUp) }));
}

const PROGRAMS: [string, string][] = [["sat", "SAT"], ["ielts", "IELTS"], ["toefl", "TOEFL"], ["entrance", "ЭЕШ"], ["jlpt", "JLPT"], ["hsk", "HSK"], ["topik", "TOPIK"], ["other", "Бусад"]];
/** Timed sittings started in the period, per exam: most started first; exams nobody sat are left out. */
export function examRows(attempts: { slug: string; status: string; userId: string }[], programOf: (slug: string) => string | undefined) {
  const rows = new Map(PROGRAMS.map(([key, label]) => [key, { key, label, started: 0, finished: 0, stopped: 0, open: 0, students: new Set<string>() }]));
  for (const attempt of attempts) {
    const row = rows.get(programOf(attempt.slug) ?? "other") ?? rows.get("other")!;
    row.started++; row.students.add(attempt.userId);
    if (attempt.status === "SUBMITTED") row.finished++; else if (attempt.status === "ABANDONED") row.stopped++; else row.open++;
  }
  const order = PROGRAMS.map(([key]) => key);
  return [...rows.values()].filter(row => row.started)
    .sort((a, b) => b.started - a.started || order.indexOf(a.key) - order.indexOf(b.key))
    .map(row => ({ ...row, students: row.students.size, finishRate: share(row.finished, row.started) }));
}

/** Ulaanbaatar is UTC+8 all year. */
const UB_OFFSET_MS = 8 * 60 * 60 * 1000;
export const dayOf = (date: Date) => new Date(date.getTime() + UB_OFFSET_MS).toISOString().slice(0, 10);
/** The last `days` Ulaanbaatar days, today first. */
export function dayKeys(now: Date, days: number) {
  return Array.from({ length: days }, (_, back) => dayOf(new Date(now.getTime() - back * 864e5)));
}
/** Ulaanbaatar midnight at the start of the period's first day. */
export function sinceDate(now: Date, days: number) {
  return new Date(Date.parse(dayKeys(now, days)[days - 1] + "T00:00:00Z") - UB_OFFSET_MS);
}

export type DayEvents = { signUps: Date[]; signIns: { userId: string; at: Date }[]; started: Date[]; finished: Date[]; aiActions: Date[]; payments: Date[] };
export function dayRows(now: Date, days: number, events: DayEvents) {
  const tally = (dates: Date[]) => { const counts = new Map<string, number>(); for (const date of dates) { const day = dayOf(date); counts.set(day, (counts.get(day) ?? 0) + 1); } return counts; };
  const signUps = tally(events.signUps), started = tally(events.started), finished = tally(events.finished), aiActions = tally(events.aiActions), payments = tally(events.payments);
  const people = new Map<string, Set<string>>();
  for (const event of events.signIns) { const day = dayOf(event.at); if (!people.has(day)) people.set(day, new Set()); people.get(day)!.add(event.userId); }
  return dayKeys(now, days).map(day => ({ day, signUps: signUps.get(day) ?? 0, signedIn: people.get(day)?.size ?? 0, started: started.get(day) ?? 0, finished: finished.get(day) ?? 0, aiActions: aiActions.get(day) ?? 0, payments: payments.get(day) ?? 0 }));
}
