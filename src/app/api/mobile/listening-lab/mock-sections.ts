import "server-only";
import { labMocks, type LabExam, type LabMock } from "@/modules/exam-practice/lab-mocks";
import { mockPractice } from "@/modules/exam-practice/form";
import { sectionSkill, type LabSkill } from "@/modules/exam-practice/skills";
import { findExam } from "@/modules/exams/definitions";

/**
 * The Workshop labs' mock list (labMocks, the lab pages' own loader) for the mobile app. The website opens a mock's skill
 * in its lab mock page (practice mode narrowed to that skill); the app has no such page, so each open mock also names the
 * first practice section of that skill and the app opens its practice screen there. The practice routes check the
 * mock's access and the open-sitting block again, as the lab mock page does. A locked mock keeps its briefing `href`.
 */
export type MobileLabMock = LabMock & { section: string | null };
const cache = new Map<string, string | null>();
function firstSection(slug: string, skill: LabSkill) {
  const key = skill + ":" + slug;
  if (cache.has(key)) return cache.get(key)!;
  const definition = findExam(slug);
  const form = definition ? mockPractice(definition).form : null;
  const id = form?.sections.find(section => sectionSkill(form.subject, section) === skill)?.id ?? null;
  cache.set(key, id);
  return id;
}
export async function mobileLabMocks(userId: string, exam: LabExam, skill: LabSkill): Promise<MobileLabMock[]> {
  return (await labMocks(userId, exam, skill)).map(mock => ({ ...mock, section: mock.open ? firstSection(mock.slug, skill) : null }));
}
