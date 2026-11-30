import "server-only";
import { findExam } from "@/modules/exams/definitions";
import { findSubscriptionPlan } from "@/modules/subscriptions/plans";

// Only exact known app paths survive sign-in; anything else returns to the Workspace home.
const workspacePaths = ["/workspace", "/workspace/dashboard", "/workspace/chat", "/workspace/vocabulary", "/workspace/my-exams", "/workspace/review", "/workspace/workshop", "/workspace/profile", "/workspace/plans"];
export function safeReturnPath(value: unknown) {
  if (typeof value !== "string") return "/workspace";
  if (workspacePaths.includes(value)) return value;
  // The old flashcards address redirects to the vocabulary bank.
  if (value === "/workspace/flashcards") return "/workspace/vocabulary";
  if (value === "/labs/ielts-speaking" || value === "/labs/ielts-reading") return value;
  // TOEFL Reading, where a student makes their own TOEFL practice (2026-11-24).
  if (value === "/labs/toefl-reading") return value;
  // One of its ten full Reading tests (2026-11-30).
  if (/^\/labs\/toefl-reading\/(0[1-9]|10)$/.test(value)) return value;
  // Workshop → ЭЕШ pages that need sign-in (2026-11-20): only the five subjects and these pages, exact paths.
  if (/^\/labs\/eesh\/(math|physics|chemistry|biology|english)\/(drill|part2|reading|figures|years|pace|plan|tools)$/.test(value)) return value;
  // Workshop → SAT pages (2026-11-20): exact paths only.
  if (/^\/labs\/sat-(rw|math|grammar|expression|desmos|pace|score)$/.test(value)) return value;
  // Цагийн менежмент of each exam (2026-11-24).
  if (/^\/labs\/pace\/(sat|ielts|toefl|jlpt|hsk|topik)$/.test(value)) return value;
  // The English grammar handbook (2026-11-21): its page, the SAT and ЭЕШ English frames of it, with a topic and an exam
  // filter at most (ids are lower-case words and hyphens); the old IELTS and TOEFL addresses redirect to it.
  if (/^\/labs\/(grammar|sat-grammar|eesh\/english\/grammar)(\?topic=[a-z0-9-]{1,40}(&exam=(eesh|sat|toefl|ielts))?)?$/.test(value)) return value;
  if (["/labs/ielts-grammar", "/labs/toefl-grammar"].includes(value)) return value;
  // The Pro book library (Workshop, 2026-11-23): the shelf, the add page, a book (lower-case ASCII address) and its parts.
  if (/^\/labs\/library(\/add|\/[a-z0-9]+(-[a-z0-9]+)*(\/[1-9]\d{0,3}(\/practice)?)?)?$/.test(value)) return value;
  // Pro coaching «Ахиц ба таамаг» (Workshop, 2026-11-23): the page only; the old Workspace address redirects to it.
  if (value === "/labs/progress" || value === "/workspace/progress") return "/labs/progress";
  if (value === "/admin") return value;
  // The exam library and its hubs need sign-in since 2026-11-23, so the homepage's exam links return to them.
  if (["/exams","/exams/sat","/exams/ielts","/exams/eesh","/exams/toefl","/exams/jlpt","/exams/hsk","/exams/topik"].includes(value)) return value;
  // A Workshop exam tab, exact names only.
  if (/^\/workspace\/workshop\?exam=(ielts|toefl|sat|jlpt|hsk|topik|eesh)$/.test(value)) return value;
  if (value.startsWith("/subscribe/") && findSubscriptionPlan(value.slice(11).replace(/\?term=3$/, ""))) return value;
  if (value.startsWith("/checkout/") && findExam(value.slice(10))) return value;
  if (value.startsWith("/exams/") && findExam(value.slice(7))) return value;
  return "/workspace";
}
