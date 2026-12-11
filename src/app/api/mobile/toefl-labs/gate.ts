import "server-only";
import { workshopPlanNames } from "@/modules/subscriptions/mock-access";

/**
 * What the TOEFL Workshop pages show instead of a test or studio a student's plans do not open (`WorkshopLocked`), as
 * data for the mobile app: the page's title and the same sentence. The app links it to the plans page.
 */
export type ToeflGate = { status: "locked"; title: string; text: string };
export const toeflGate = (title: string): ToeflGate => ({ status: "locked", title, text: `Энэ хэсэг ${workshopPlanNames("toefl")} багцад багтана.` });
export const lockedNote = (locked: number) => locked ? `Бусад ${locked} тест ${workshopPlanNames("toefl")} багцад нээгдэнэ.` : null;
