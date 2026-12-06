// The ways a student writes a direction in a typed ЭЕШ physics cell ("Лоренцын хүч [a] чиглэлд үйлчилнэ").
// The site marks typed text by exact match (case and end punctuation aside), so each accepted phrase is listed with the
// endings it is written with: «төв рүү», «төв рүү чиглэнэ», «төв рүү чиглэсэн», «төв рүү чиглэлд».
// Used by build-entrance-mocks.mjs; tests/review-fixes.test.mjs holds the papers to it.
const ENDINGS = ["", " чиглэнэ", " чиглэсэн", " чиглэлд"];
const CENTRE = ["тойргийн төв рүү", "төв рүү", "тойргийн төврүү", "төврүү"];
const CENTRE_EXTRA = ["тойргийн төвийг чиглэнэ", "тойргийн төвийг чиглэсэн", "төвийг чиглэнэ", "төвийг чиглэсэн"];

const withEndings = phrase => /чигл\S*$/u.test(phrase) ? [phrase] : ENDINGS.map(ending => phrase + ending);
const towardsCentre = text => /төв.*рүү|рүү.*төв/iu.test(text) && !text.includes(",");

/** Every accepted spelling of a keyed direction and of the other directions its task accepts, the key first. */
export function directionAnswers(answer, accept = []) {
  const forms = phrase => towardsCentre(phrase) ? [phrase, ...CENTRE.flatMap(withEndings), ...CENTRE_EXTRA] : withEndings(phrase);
  return [...new Set([answer, ...forms(answer), ...accept.flatMap(forms)])];
}
