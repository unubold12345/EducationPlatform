import "server-only";
import { ApiError, apiFailure, privateJson } from "./api";

// A checkout page left open keeps the price it was drawn with. It sends that price as `shownMnt`, so a price that moved
// meanwhile (an admin edit, a sale that ended, a release) stops the payment instead of charging an amount the student has
// not seen (owner request 2026-12-23). `shownMnt` is only ever compared: what is charged is always the server's own price.

/** The price moved after the page was drawn: nothing was charged, and the reply carries the price charged now. */
export class PriceChanged extends ApiError {
  constructor(public amountMnt: number) { super(409, "Үнэ өөрчлөгдсөн. Төлбөр хийгдээгүй. Хуудсаа сэргээгээд дахин оролдоно уу."); }
}
/** The `shownMnt` of a request body; undefined for a caller that does not send it, which is priced as before. */
export function readShownPrice(input: object): number | undefined {
  if (!("shownMnt" in input)) return undefined;
  const shown = input.shownMnt;
  if (typeof shown !== "number" || !Number.isSafeInteger(shown) || shown < 0) throw new ApiError(400, "Үнийн мэдээлэл буруу.");
  return shown;
}
export function checkShownPrice(shownMnt: number | undefined, amountMnt: number) {
  if (shownMnt !== undefined && shownMnt !== amountMnt) throw new PriceChanged(amountMnt);
}
/** `apiFailure` for the order and payment routes: a moved price also names the new amount. */
export function paymentFailure(error: unknown) {
  return error instanceof PriceChanged ? privateJson({ error: error.message, amountMnt: error.amountMnt }, error.status) : apiFailure(error);
}
