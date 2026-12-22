/** `?was=` of a checkout address (`changedPriceHref`): the amount the page showed before; undefined for anything else. */
export function readPriceWas(value: string | string[] | undefined): number | undefined {
  return typeof value === "string" && /^\d{1,9}$/.test(value) ? Number(value) : undefined;
}
