"use client";
// Shared by the plan checkout and the single-mock checkout: posting an order or a payment, and what the page says when the
// price moved after it was drawn (owner request 2026-12-23).

export type PaymentReply<T> = { kind: "ok"; data: T } | { kind: "login" } | { kind: "price" } | { kind: "refused"; message: string };

/**
 * One order or payment request. A refusal the student can act on comes back as a reply: "price" when the server's price is no
 * longer the one on this page (nothing was charged), "refused" with the server's own words. Anything else throws.
 */
export async function postPayment<T>(url: string, body: Record<string, unknown>): Promise<PaymentReply<T>> {
  const response = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) });
  if (response.status === 401) return { kind: "login" };
  const data = await response.json().catch(() => ({}));
  if (response.ok) return { kind: "ok", data: data as T };
  if (response.status === 409 && typeof data.amountMnt === "number") return { kind: "price" };
  if ((response.status === 409 || response.status === 404) && typeof data.error === "string") return { kind: "refused", message: data.error };
  throw Error("payment");
}

const money = (value: number) => "₮" + value.toLocaleString("en-US");
/**
 * The same checkout, drawn again with the price now. `was` is the price it showed; it sits in the address so the notice also
 * survives the full page load that follows a new release.
 */
export const changedPriceHref = (path: string, was: number) => path + (path.includes("?") ? "&" : "?") + "was=" + was;
/** After a payment the address drops `was`, so a reload does not say that nothing was paid. */
export function clearPriceWas(path: string, was: number | undefined) {
  if (was !== undefined) window.history.replaceState(null, "", path);
}
/** Why the first press did not pay. Drawn beside the pay button, which already carries the new price. */
export function PriceChangedNotice({ was, now }: { was?: number; now: number }) {
  if (was === undefined || was === now) return null;
  return <p className="error-message" role="alert" data-price-changed=""><strong>Үнэ өөрчлөгдсөн: {money(was)} → {money(now)}.</strong> Төлбөр хийгдээгүй. Шинэ үнээр авах бол доорх товчийг дахин дарна уу.</p>;
}
