// Sample sitting for the five exam-layout previews (/exam-layouts). Original practice text written for the previews:
// no mock content, keys or explanations, because the previews are open to anyone who has the address.

export type Passage = { id: string; title: string; paragraphs: string[] };
export type Question = {
  id: string;
  part: string;
  skill: string;
  passage?: string;
  prompt: string;
  /** Notes or a statement shown above the prompt, one line each. */
  lines?: string[];
  options?: string[];
  kind: "choice" | "number";
};
export type Part = { id: string; title: string };
export type Section = {
  id: "reading" | "math";
  title: string;
  stageIndex: number;
  startSeconds: number;
  directions: string;
  calculator: boolean;
  parts: Part[];
  passages: Record<string, Passage>;
  questions: Question[];
  /** Answers and flags already set when a preview opens, so every state shows at once. */
  preset: { answers: Record<string, string>; flags: string[]; current: number };
};

export const mockTitle = "SAT · Жишээ mock";
export const stages = ["Reading and Writing · Module 1", "Reading and Writing · Module 2", "Завсарлага", "Math · Module 1", "Math · Module 2"];

const reading: Section = {
  id: "reading",
  title: "Reading and Writing · Module 1",
  stageIndex: 0,
  startSeconds: 31 * 60 + 20,
  calculator: false,
  directions: "The questions in this section address a number of important reading and writing skills. Each question includes one or more passages, which may include a table or graph. Read each passage and question carefully, and then choose the best answer to the question based on the passage(s). All questions in this section are multiple-choice with four answer choices, except where a statement is to be judged TRUE, FALSE or NOT GIVEN.",
  parts: [
    { id: "p1", title: "Text 1 · The return of the night train" },
    { id: "p2", title: "Short texts" },
  ],
  passages: {
    night: {
      id: "night",
      title: "The return of the night train",
      paragraphs: [
        "For most of the late twentieth century, Europe's overnight trains seemed to be heading for retirement. Budget airlines could carry a passenger from Vienna to Brussels in under two hours, and rail operators, facing ageing sleeping cars and falling ticket sales, quietly cut one route after another. By 2016 several national operators had abandoned sleeper services altogether.",
        "The revival that followed was driven less by nostalgia than by arithmetic. When Austria's state railway took over a handful of abandoned routes, it discovered that a well-filled sleeper could earn money twice: once from the journey, and again from the hotel night the traveller no longer needed to buy. A business traveller who boards at ten in the evening and arrives at seven the next morning has, in effect, lost no working hours at all.",
        "Environmental concern added a second argument. Surveys in Germany and Switzerland found that a growing share of travellers were willing to accept a longer journey if it produced lower emissions, provided the trip did not require an extra day of leave. Overnight trains, which turn travelling time into sleeping time, met that condition more neatly than any daytime service could.",
        "The obstacles, however, remain considerable. Sleeping cars are expensive to build and can be used only once in every twenty-four hours, while track-access charges differ from country to country, making a single cross-border journey subject to several sets of fees. Some operators now argue that the future of the night train depends less on demand, which appears secure, than on whether governments are prepared to treat these charges as a matter of transport policy rather than of accounting.",
      ],
    },
    violin: { id: "violin", title: "Text", paragraphs: ["The violinist's interpretation of the sonata was notably ______: rather than adding the flourishes that audiences had come to expect, she played each phrase exactly as written, letting the music's structure speak for itself."] },
    gobi: { id: "gobi", title: "Text", paragraphs: ["Early maps of the Gobi showed the desert as an empty expanse. ______ surveys in the twentieth century recorded hundreds of seasonal springs, many of them used by herders for generations."] },
    river: { id: "river", title: "Text", paragraphs: ["The research team's findings were ______ the samples collected near the river mouth contained twice as much sediment as those collected upstream."] },
    orkhon: { id: "orkhon", title: "Notes", paragraphs: [
      "While researching a topic, a student has taken the following notes:",
      "• The Orkhon inscriptions are the oldest known texts in a Turkic language.\n• They were carved on stone monuments in the eighth century.\n• The monuments stand in the Orkhon Valley in present-day Mongolia.\n• Scholars first deciphered the inscriptions in 1893.",
    ] },
    garden: { id: "garden", title: "Text", paragraphs: ["In a study of urban gardens, researchers found that plots shaded for more than half the day produced fewer tomatoes but similar amounts of lettuce compared with fully sunny plots. The researchers concluded that gardeners with limited sunlight ______"] },
  },
  questions: [
    { id: "r1", part: "p1", skill: "Central idea", passage: "night", kind: "choice", prompt: "Which choice best states the main purpose of the text?", options: [
      "To argue that airlines should be taxed to support railway companies",
      "To explain why overnight rail services declined, revived and still face difficulties",
      "To compare the comfort of sleeping cars with that of budget flights",
      "To describe how Austria's railway designed a new kind of sleeping car",
    ] },
    { id: "r2", part: "p1", skill: "Detail", passage: "night", kind: "choice", prompt: "According to the second paragraph, why could a well-filled sleeper train make money?", options: [
      "It carried more passengers than a daytime train on the same route.",
      "It replaced both a journey and a night's accommodation for the traveller.",
      "Business travellers were charged higher fares than other passengers.",
      "Governments paid operators a fee for every overnight service.",
    ] },
    { id: "r3", part: "p1", skill: "Words in context", passage: "night", kind: "choice", prompt: "As used in the fourth paragraph, the word “considerable” most nearly means", options: ["thoughtful", "significant", "respectable", "unexpected"] },
    { id: "r4", part: "p1", skill: "True / False / Not given", passage: "night", kind: "choice", lines: ["By 2016, some national rail operators had stopped running sleeper trains."], prompt: "Does the statement agree with the information in the text?", options: ["TRUE", "FALSE", "NOT GIVEN"] },
    { id: "r5", part: "p1", skill: "True / False / Not given", passage: "night", kind: "choice", lines: ["The writer believes that a lack of demand is the main obstacle to the future of night trains."], prompt: "Does the statement agree with the information in the text?", options: ["TRUE", "FALSE", "NOT GIVEN"] },
    { id: "r6", part: "p2", skill: "Words in context", passage: "violin", kind: "choice", prompt: "Which choice completes the text with the most logical and precise word?", options: ["extravagant", "restrained", "hesitant", "improvised"] },
    { id: "r7", part: "p2", skill: "Transitions", passage: "gobi", kind: "choice", prompt: "Which choice completes the text with the most logical transition?", options: ["Similarly,", "In contrast,", "For example,", "As a result,"] },
    { id: "r8", part: "p2", skill: "Boundaries", passage: "river", kind: "choice", prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?", options: ["striking,", "striking:", "striking", "striking, which"] },
    { id: "r9", part: "p2", skill: "Rhetorical synthesis", passage: "orkhon", kind: "choice", prompt: "The student wants to emphasize when the inscriptions were deciphered. Which choice most effectively uses relevant information from the notes to accomplish this goal?", options: [
      "The Orkhon inscriptions, carved in the eighth century, stand in present-day Mongolia.",
      "In 1893, scholars deciphered the Orkhon inscriptions, the oldest known texts in a Turkic language.",
      "The oldest known texts in a Turkic language were carved on stone monuments.",
      "The Orkhon Valley is home to stone monuments from the eighth century.",
    ] },
    { id: "r10", part: "p2", skill: "Inferences", passage: "garden", kind: "choice", prompt: "Which choice most logically completes the text?", options: [
      "should avoid growing vegetables entirely.",
      "may benefit from choosing leafy crops over fruiting ones.",
      "will harvest more lettuce than gardeners with sunny plots.",
      "cannot grow tomatoes under any conditions.",
    ] },
  ],
  preset: { answers: { r1: "1", r2: "1", r4: "0", r6: "1" }, flags: ["r3"], current: 2 },
};

const math: Section = {
  id: "math",
  title: "Math · Module 1",
  stageIndex: 3,
  startSeconds: 34 * 60 + 5,
  calculator: true,
  directions: "The questions in this section address a number of important math skills. Use of a calculator is permitted for all questions. For multiple-choice questions, solve each problem and choose the correct answer from the choices provided. For student-produced response questions, enter your answer as an integer, a decimal or a fraction.",
  parts: [
    { id: "p1", title: "Algebra" },
    { id: "p2", title: "Problem solving" },
  ],
  passages: {},
  questions: [
    { id: "m1", part: "p1", skill: "Linear equations", kind: "choice", prompt: "If 3x − 7 = 11, what is the value of x?", options: ["4/3", "6", "8", "18"] },
    { id: "m2", part: "p1", skill: "Lines", kind: "number", prompt: "A line in the xy-plane passes through the points (0, 2) and (4, 10). What is the slope of the line?" },
    { id: "m3", part: "p1", skill: "Quadratics", kind: "choice", prompt: "Which of the following is a zero of the function f(x) = x² − 5x + 6?", options: ["−3", "−2", "2", "6"] },
    { id: "m4", part: "p2", skill: "Percentages", kind: "choice", prompt: "A jacket that normally costs ₮80,000 is on sale for 15% off. What is the sale price of the jacket?", options: ["₮12,000", "₮65,000", "₮68,000", "₮92,000"] },
    { id: "m5", part: "p2", skill: "Systems of equations", kind: "number", prompt: "If 2a + b = 13 and a − b = 2, what is the value of a?" },
    { id: "m6", part: "p2", skill: "Right triangles", kind: "choice", prompt: "A right triangle has legs of lengths 6 and 8. What is the length of its hypotenuse?", options: ["7", "10", "12", "14"] },
  ],
  preset: { answers: { m1: "1", m2: "2" }, flags: ["m4"], current: 2 },
};

export const sections = { reading, math } as const;
export type SectionId = keyof typeof sections;
export const letters = ["A", "B", "C", "D", "E"];
