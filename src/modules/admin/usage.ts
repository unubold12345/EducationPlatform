import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import { getDb } from "@/lib/db";
import { findExam } from "@/modules/exams/definitions";
import { AI_ACTIONS, isAiAction } from "@/modules/credits/pricing";
import { dayRows, examRows, funnelRows, sinceDate, type UsagePeriod } from "./usage-rules";

/**
 * Admin usage report (owner request 2026-12-06): what students do, from tables the site already keeps.
 * `userFilter` is the admin page's real / test data scope, so test accounts never mix into real figures.
 */
type Scope = Prisma.UserWhereInput;
const PAID = { status: "PAID" };

/** Accounts opened in the period and how far each has got since (not limited to the period). */
export async function usageFunnel(userFilter: Scope, now: Date, days: UsagePeriod) {
  const db = getDb(), cohort: Scope = { AND: [userFilter, { createdAt: { gte: sinceDate(now, days) } }] };
  const [signedUp, verified, started, finished, paid] = await Promise.all([
    db.user.count({ where: cohort }),
    db.user.count({ where: { AND: [cohort, { emailVerified: true }] } }),
    db.user.count({ where: { AND: [cohort, { OR: [{ mockAttempts: { some: {} } }, { practiceSessions: { some: {} } }] }] } }),
    db.user.count({ where: { AND: [cohort, { mockAttempts: { some: { status: "SUBMITTED" } } }] } }),
    db.user.count({ where: { AND: [cohort, { OR: [{ subscriptionOrders: { some: PAID } }, { mockPurchases: { some: PAID } }, { creditOrders: { some: PAID } }] }] } }),
  ]);
  return funnelRows({ signedUp, verified, started, finished, paid });
}

/** Timed sittings started in the period, per exam. */
export async function usageExams(userFilter: Scope, now: Date, days: UsagePeriod) {
  const attempts = await getDb().mockAttempt.findMany({ where: { createdAt: { gte: sinceDate(now, days) }, user: userFilter }, select: { slug: true, status: true, userId: true }, orderBy: { createdAt: "desc" }, take: 50000 });
  return examRows(attempts, slug => findExam(slug)?.program);
}

export type ToolRow = { label: string; items: number; students: number };
/** What was used in the period: one row per part of the site, with how many things were made and by how many students. */
export async function usageTools(userFilter: Scope, now: Date, days: UsagePeriod): Promise<ToolRow[]> {
  const db = getDb(), where = { createdAt: { gte: sinceDate(now, days) }, user: userFilter };
  const people = { where, distinct: ["userId" as const], select: { userId: true } };
  const [mocks, mockPeople, practice, practicePeople, words, wordPeople, decks, deckPeople, reading, readingPeople, books, bookPeople, essays, essayPeople, chats, chatPeople, charges] = await Promise.all([
    db.mockAttempt.count({ where }), db.mockAttempt.findMany(people),
    db.practiceSession.count({ where }), db.practiceSession.findMany(people),
    db.vocabularyWord.count({ where }), db.vocabularyWord.findMany(people),
    db.languageDeckProgress.count({ where }), db.languageDeckProgress.findMany(people),
    db.readingPractice.count({ where }), db.readingPractice.findMany(people),
    db.readingBook.count({ where }), db.readingBook.findMany(people),
    db.essayReview.count({ where }), db.essayReview.findMany(people),
    db.chatThread.count({ where }), db.chatThread.findMany(people),
    db.creditCharge.findMany({ where, select: { action: true, userId: true }, orderBy: { createdAt: "desc" }, take: 50000 }),
  ]);
  const rows: ToolRow[] = [
    { label: "Бүтэн mock (хугацаатай)", items: mocks, students: mockPeople.length },
    { label: "Цаггүй дадлага", items: practice, students: practicePeople.length },
    { label: "Үгийн сан: хадгалсан үг", items: words, students: wordPeople.length },
    { label: "Үгийн багц: эхлүүлсэн багц", items: decks, students: deckPeople.length },
    { label: "Reading Lab: эхлүүлсэн тест", items: reading, students: readingPeople.length },
    { label: "Ном унших: нэмсэн ном", items: books, students: bookPeople.length },
    { label: "Эссэ шалгуулсан", items: essays, students: essayPeople.length },
    { label: "AI туслах: шинэ яриа", items: chats, students: chatPeople.length },
  ];
  const ai = new Map<string, { items: number; students: Set<string> }>();
  for (const charge of charges) {
    const label = "AI · " + (isAiAction(charge.action) ? AI_ACTIONS[charge.action].area : charge.action);
    if (!ai.has(label)) ai.set(label, { items: 0, students: new Set() });
    const row = ai.get(label)!; row.items++; row.students.add(charge.userId);
  }
  return [...rows, ...[...ai].map(([label, row]) => ({ label, items: row.items, students: row.students.size })).sort((a, b) => b.items - a.items)];
}

/** One row per Ulaanbaatar day of the period, today first. */
export async function usageDays(userFilter: Scope, now: Date, days: UsagePeriod) {
  const db = getDb(), since = sinceDate(now, days), paidWhere = { status: "PAID", paidAt: { gte: since }, user: userFilter };
  const [users, signIns, started, finished, charges, plans, mocks, credits] = await Promise.all([
    db.user.findMany({ where: { AND: [userFilter, { createdAt: { gte: since } }] }, select: { createdAt: true } }),
    db.userEvent.findMany({ where: { type: "sign-in", createdAt: { gte: since }, user: userFilter }, select: { userId: true, createdAt: true }, take: 100000 }),
    db.mockAttempt.findMany({ where: { createdAt: { gte: since }, user: userFilter }, select: { createdAt: true }, take: 50000 }),
    db.mockAttempt.findMany({ where: { status: "SUBMITTED", updatedAt: { gte: since }, user: userFilter }, select: { updatedAt: true }, take: 50000 }),
    db.creditCharge.findMany({ where: { createdAt: { gte: since }, user: userFilter }, select: { createdAt: true }, take: 100000 }),
    db.subscriptionOrder.findMany({ where: paidWhere, select: { paidAt: true } }),
    db.mockPurchase.findMany({ where: paidWhere, select: { paidAt: true } }),
    db.creditOrder.findMany({ where: paidWhere, select: { paidAt: true } }),
  ]);
  return dayRows(now, days, {
    signUps: users.map(row => row.createdAt), signIns: signIns.map(row => ({ userId: row.userId, at: row.createdAt })),
    started: started.map(row => row.createdAt), finished: finished.map(row => row.updatedAt), aiActions: charges.map(row => row.createdAt),
    payments: [...plans, ...mocks, ...credits].flatMap(row => row.paidAt ? [row.paidAt] : []),
  });
}
