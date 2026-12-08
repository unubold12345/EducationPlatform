// The hand-written Digital SAT forms (Mocks 10 onward), in order. additional-definitions.ts turns each into a mock and
// sat-figure-files.ts lists its figures.
import type { SatForm } from "./sat-authored.ts";
import { satForm10 } from "./sat-form-10.ts";
import { satForm11 } from "./sat-form-11.ts";
import { satForm12 } from "./sat-form-12.ts";

export const SAT_AUTHORED_FORMS: SatForm[] = [satForm10, satForm11, satForm12];
