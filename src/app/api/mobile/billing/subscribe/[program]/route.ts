import { ApiError, apiFailure, apiUser, privateJson } from "@/lib/api";
import { getDb } from "@/lib/db";
import { mockPilotPaymentsEnabled } from "@/lib/local-pilot";
import { planHomeHref, termLabel } from "@/modules/subscriptions/plans";
import { pricedPlan } from "@/modules/subscriptions/prices";

// The mobile app's counterpart of /subscribe/[program]?term=3 (src/app/subscribe/[program]/page.tsx): the plan on sale,
// both of its terms at their current (sale) prices, and the student's own subscription to it. Read-only; the order is
// created and confirmed through /api/subscriptions/orders, which prices it again. A retired or unknown plan is a 404.
export async function GET(request: Request, { params }: { params: Promise<{ program: string }> }) {
  try {
    const user = await apiUser(request);
    const { program } = await params;
    const plan = program.length > 30 ? undefined : await pricedPlan(program);
    if (!plan) throw new ApiError(404, "Багц олдсонгүй.");
    const months = new URL(request.url).searchParams.get("term") === "3" ? 3 : 1;
    const current = await getDb().subscription.findUnique({ where: { userId_program: { userId: user.id, program: plan.program } } });
    const now = new Date();
    const active = Boolean(current && current.startsAt <= now && current.endsAt > now);
    const short = new Intl.DateTimeFormat("mn-MN", { timeZone: "Asia/Ulaanbaatar", dateStyle: "medium" });
    const long = new Intl.DateTimeFormat("mn-MN", { timeZone: "Asia/Ulaanbaatar", dateStyle: "long", timeStyle: "short" });
    const monthly = plan.terms[0];
    const scope = plan.program === "entrance" ? "Зөвхөн ЭЕШ хөтөлбөрийн эрх. " : `Зөвхөн ${plan.shortTitle.replace(/ (Basic|Pro)$/, "")}-ийн mock, workshop; бусад шалгалт тусдаа багцтай. `;
    // "/programs/entrance" or "/exams/<exam>": the app maps the website path to its own screen.
    const home = planHomeHref(plan.program);
    return privateJson({
      plan: { program: plan.program, title: plan.title, symbol: plan.symbol, description: plan.description, features: plan.features, tier: plan.tier },
      months,
      terms: plan.terms.map(term => {
        const save = term.months > 1 ? Math.round((1 - term.amountMnt / (monthly.amountMnt * term.months)) * 100) : 0;
        return {
          months: term.months, label: termLabel(term.months), amountMnt: term.amountMnt, regularMnt: term.regularMnt, onSale: term.onSale,
          saleUntil: term.onSale && term.saleEndsAt ? short.format(term.saleEndsAt) : null,
          note: term.months > 1 ? `сард ₮${(Math.round(term.amountMnt / term.months / 100) * 100).toLocaleString("en-US")}${save > 0 ? ` · ${save}% хэмнэнэ` : ""}` : "нэг календарь сар",
          total: term.months === 1 ? "Нэг календарь сар" : `${term.months} календарь сар`,
        };
      }),
      fine: scope + "Хугацаа дууссан ч эхэлсэн оролдлогоо дуусгаж, өөрийн үр дүнг харж болно. Шинэ шалгалт эхлэхэд идэвхтэй эрх шаардлагатай.",
      current: current ? { active, until: long.format(current.endsAt) } : null,
      home: { href: home, label: plan.program === "entrance" ? "Хөтөлбөр рүү" : "Шалгалт руу" },
      enabled: mockPilotPaymentsEnabled(),
    });
  } catch (error) { return apiFailure(error); }
}
