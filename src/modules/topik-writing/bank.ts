// The TOPIK Writing Studio's prompts (owner request 2026-12-08): six original tasks for each of TOPIK Ⅱ 쓰기 51–54, written
// for the studio in the paper's format. None repeats a situation, passage, chart topic or essay topic of the TOPIK Ⅱ mocks
// (tests/topik-writing.test.mjs checks). Charts are invented survey figures. Gap prompts carry no key: keys.ts holds
// those, and only the server reads it. Pure data: the browser and Node's test runner import this file.
import type { TopikItem } from "../exams/types.ts";

export type TopikTask = "51" | "52" | "53" | "54";
/** One studio task. `theme` is the Mongolian label in the picker; `topik` is printed with the TOPIK paper views. */
export type TopikPrompt = { id: string; task: TopikTask; theme: string; topik: TopikItem };

const GAPS = ["㉠", "㉡"];

export const topikPrompts: TopikPrompt[] = [
  // 51 · practical texts: a notice, a lost-property post, an invitation, a call for entries, a repair request, a farewell.
  { id: "t51-library-closed", task: "51", theme: "Номын сангийн мэдэгдэл", topik: { gaps: GAPS, doc: { kind: "notice", title: "도서관 임시 휴관 안내", lines: [
    "안녕하십니까? 한빛시립도서관입니다.",
    "도서관 내부 공사로 인해 다음 주 월요일부터 수요일까지 ( ㉠ ).",
    "공사 기간에는 책을 빌리거나 반납할 수 없습니다.",
    "다만 반납 기한이 이 기간에 끝나는 분들은 걱정하지 않으셔도 됩니다.",
    "반납 기한을 ( ㉡ ).",
    "목요일에 도서관이 다시 문을 열면 그때 반납하시면 됩니다.",
  ] } } },
  { id: "t51-lost-wallet", task: "51", theme: "Гээсэн эд зүйл", topik: { gaps: GAPS, doc: { kind: "notice", title: "지갑을 찾습니다", lines: [
    "어제 오후 3시쯤 학생회관 2층 식당에서 ( ㉠ ).",
    "검은색 가죽 지갑이고 안에 학생증과 가족사진이 들어 있습니다.",
    "돈은 많이 들어 있지 않지만 사진은 저에게 아주 소중한 것입니다.",
    "혹시 이 지갑을 주우신 분은 ( ㉡ ).",
    "작은 선물로 감사의 마음을 전하겠습니다.",
    "연락처: 010-2345-6789 (김민수)",
  ] } } },
  { id: "t51-housewarming", task: "51", theme: "Урилга", topik: { gaps: GAPS, doc: { kind: "message", title: "집들이에 초대합니다", from: "왕리", to: "한국어반 친구들", lines: [
    "여러분, 안녕하세요? 지난달에 학교 근처로 ( ㉠ ).",
    "그동안 짐 정리 때문에 바빴는데 이제 거의 다 끝났어요.",
    "그래서 이번 토요일 저녁 6시에 우리 집에서 집들이를 하려고 해요.",
    "음식은 제가 다 준비할 테니까 ( ㉡ ).",
    "그냥 편하게 와서 맛있게 먹고 즐겁게 이야기해요.",
    "올 수 있는 사람은 금요일까지 알려 주세요.",
  ] } } },
  { id: "t51-speech-contest", task: "51", theme: "Тэмцээний зар", topik: { gaps: GAPS, doc: { kind: "notice", title: "외국인 한국어 말하기 대회 참가자 모집", lines: [
    "한국어 실력을 뽐내고 싶은 외국인 여러분을 기다립니다.",
    "이번 대회의 주제는 ‘내가 경험한 한국 문화’입니다.",
    "한국에 온 지 1년 이상 된 외국인이라면 ( ㉠ ).",
    "참가를 원하시는 분은 이달 20일까지 ( ㉡ ).",
    "신청서는 국제교류센터 누리집에서 내려받으실 수 있습니다.",
    "1등에게는 고향 왕복 항공권을 드립니다.",
  ] } } },
  { id: "t51-boiler-repair", task: "51", theme: "Засварын хүсэлт", topik: { gaps: GAPS, doc: { kind: "email", title: "보일러 수리를 요청합니다", from: "305호 주민", to: "관리사무소", lines: [
    "안녕하십니까? 저는 305호에 사는 주민입니다.",
    "며칠 전부터 보일러에서 이상한 소리가 나더니 어젯밤부터는 ( ㉠ ).",
    "날씨가 추워서 아이들이 감기에 걸릴까 봐 걱정입니다.",
    "바쁘시겠지만 ( ㉡ ).",
    "저는 오후 6시 이후에 집에 있으니 그 이후에 방문해 주시면 감사하겠습니다.",
  ] } } },
  { id: "t51-farewell-party", task: "51", theme: "Үдэлтийн мэдэгдэл", topik: { gaps: GAPS, doc: { kind: "email", title: "박지훈 과장님 송별회 안내", from: "총무팀", to: "영업부 직원 여러분", lines: [
    "영업부 직원 여러분, 안녕하십니까?",
    "그동안 우리 부서를 위해 애써 주신 박지훈 과장님께서 이번 달을 끝으로 ( ㉠ ).",
    "그래서 과장님과 함께하는 마지막 시간을 마련하고자 송별회를 준비했습니다.",
    "날짜는 25일 금요일 저녁 7시이고, 장소는 회사 근처 ‘한마음 식당’입니다.",
    "정확한 인원을 알아야 식당을 예약할 수 있으니 ( ㉡ ).",
    "많은 참석 부탁드립니다.",
  ] } } },

  // 52 · explanatory paragraphs in the written -다 style.
  { id: "t52-yawning", task: "52", theme: "Эвшээх", topik: { gaps: GAPS, passage: "다른 사람이 하품하는 모습을 보면 나도 모르게 하품이 나올 때가 있다. 이처럼 하품이 다른 사람에게 옮는 현상은 ( ㉠ ). 실제로 한 연구에 따르면 낯선 사람보다 가족이나 친한 친구가 하품할 때 따라서 하품하는 경우가 더 많았다. 다른 사람의 감정을 잘 이해하고 공감하는 사람일수록 ( ㉡ )." } },
  { id: "t52-migratory-birds", task: "52", theme: "Нүүдлийн шувуу", topik: { gaps: GAPS, passage: "철새들은 해마다 수천 킬로미터를 날아 정확히 같은 곳으로 돌아온다. 지도도 없는 새들이 ( ㉠ )? 과학자들에 따르면 철새는 낮에는 해의 위치를, 밤에는 별의 위치를 보고 방향을 정한다. 또한 지구의 자기장을 느낄 수 있어서 ( ㉡ ). 그래서 구름이 많아 해나 별이 보이지 않는 날에도 길을 잃지 않는다." } },
  { id: "t52-floating-ice", task: "52", theme: "Мөс", topik: { gaps: GAPS, passage: "대부분의 물질은 액체에서 고체로 변하면 부피가 줄어든다. 그런데 물은 반대로 얼면 ( ㉠ ). 부피는 커지지만 무게는 그대로이기 때문에 얼음은 같은 부피의 물보다 가볍다. 그래서 얼음은 물에 가라앉지 않고 ( ㉡ ). 겨울에 호수의 표면만 얼고 그 아래에서 물고기가 살 수 있는 것도 이 때문이다." } },
  { id: "t52-handwritten-notes", task: "52", theme: "Гараар тэмдэглэх", topik: { gaps: GAPS, passage: "강의 내용을 노트북으로 받아 적는 학생보다 손으로 적는 학생이 내용을 더 오래 기억한다는 연구 결과가 있다. 손으로 쓰는 속도는 자판을 치는 속도보다 느리기 때문에 ( ㉠ ). 그래서 손으로 적는 학생은 들은 내용을 그대로 옮기지 않고 중요한 내용만 골라 자신의 말로 정리하게 된다. 이렇게 내용을 정리하는 과정에서 ( ㉡ )." } },
  { id: "t52-drinking-water", task: "52", theme: "Ус уух", topik: { gaps: GAPS, passage: "목이 마르다고 느낄 때는 이미 몸에 물이 부족한 상태라고 한다. 그러므로 ( ㉠ ). 특히 나이가 들수록 목마름을 잘 느끼지 못하기 때문에 더 주의해야 한다. 그러나 한꺼번에 많은 양의 물을 마시는 것은 좋지 않다. 몸이 한 번에 받아들일 수 있는 물의 양에는 한계가 있기 때문이다. 따라서 물은 ( ㉡ )." } },
  { id: "t52-elevator-mirror", task: "52", theme: "Цахилгаан шат", topik: { gaps: GAPS, passage: "엘리베이터 안에는 대부분 거울이 붙어 있다. 거울을 단 이유는 ( ㉠ ). 엘리베이터가 처음 생겼을 때 사람들은 엘리베이터가 너무 느리다고 불평했다. 그런데 안에 거울을 달자 사람들은 거울을 보며 옷차림을 확인하느라 ( ㉡ ). 엘리베이터의 속도는 그대로였지만 불평은 크게 줄었다." } },

  // 53 · a 200–300 character report of survey charts.
  { id: "t53-single-households", task: "53", theme: "Ганц бие өрх", topik: { topic: "1인 가구의 변화", chars: [200, 300],
    charts: [
      { type: "bar", title: "전체 가구 중 1인 가구의 비율", unit: "%", labels: ["2004년", "2014년", "2024년"], series: [{ name: "비율", values: [16, 25, 34] }], note: "조사 기관: 한국생활연구소, 조사 대상: 전국 3,000가구" },
      { type: "hbar", title: "혼자 사는 이유", unit: "%", labels: ["직장·학교", "혼자가 편해서", "가족과 떨어져서", "기타"], series: [{ name: "응답", values: [38, 31, 22, 9] }] },
    ],
    notes: ["전망: 2034년에는 1인 가구가 전체의 40%를 넘을 것으로 예상"] } },
  { id: "t53-reading-books", task: "53", theme: "Ном унших", topik: { topic: "성인 독서량의 변화", chars: [200, 300],
    charts: [
      { type: "line", title: "성인 1인당 1년 독서량", unit: "권", labels: ["2014년", "2019년", "2024년"], series: [{ name: "독서량", values: [10, 7.5, 4.8] }], note: "조사 기관: 한국출판연구원, 조사 대상: 성인 2,000명" },
      { type: "hbar", title: "책을 읽지 않는 이유", unit: "%", labels: ["스마트폰 이용", "시간이 없어서", "독서 습관 부족", "기타"], series: [{ name: "응답", values: [41, 33, 18, 8] }] },
    ],
    notes: ["전자책 이용률: 2014년 4% → 2024년 19%"] } },
  { id: "t53-international-students", task: "53", theme: "Гадаад оюутан", topik: { topic: "외국인 유학생 수의 변화", chars: [200, 300],
    charts: [
      { type: "bar", title: "한국의 외국인 유학생 수", unit: "만 명", labels: ["2010년", "2017년", "2024년"], series: [{ name: "유학생 수", values: [8, 12, 21] }], note: "조사 기관: 국제교육진흥원" },
      { type: "hbar", title: "한국 유학을 선택한 이유", unit: "%", labels: ["한국 문화 관심", "취업에 도움", "장학금 기회", "기타"], series: [{ name: "응답", values: [39, 28, 18, 15] }] },
    ],
    notes: ["전망: 2030년에는 유학생이 30만 명에 이를 것으로 예상"] } },
  { id: "t53-regular-exercise", task: "53", theme: "Дасгал хөдөлгөөн", topik: { topic: "규칙적으로 운동하는 성인의 변화", chars: [200, 300],
    charts: [
      { type: "line", title: "규칙적으로 운동하는 성인의 비율", unit: "%", labels: ["2014년", "2019년", "2024년"], series: [{ name: "남자", values: [38, 42, 49] }, { name: "여자", values: [29, 36, 47] }], note: "조사 기관: 국민건강연구원, 조사 대상: 성인 남녀 4,000명" },
      { type: "hbar", title: "운동을 하는 이유", unit: "%", labels: ["건강 관리", "스트레스 해소", "체중 조절", "기타"], series: [{ name: "응답", values: [52, 24, 17, 7] }] },
    ] } },
  { id: "t53-student-jobs", task: "53", theme: "Оюутны цагийн ажил", topik: { topic: "아르바이트를 하는 대학생의 변화", chars: [200, 300],
    charts: [
      { type: "bar", title: "아르바이트를 하는 대학생의 비율", unit: "%", labels: ["2014년", "2019년", "2024년"], series: [{ name: "비율", values: [46, 52, 61] }], note: "조사 기관: 대학생활연구소, 조사 대상: 대학생 1,500명" },
      { type: "hbar", title: "아르바이트를 하는 이유", unit: "%", labels: ["생활비 마련", "용돈 마련", "사회 경험", "기타"], series: [{ name: "응답", values: [48, 25, 19, 8] }] },
    ],
    notes: ["문제점: 응답자의 37%가 ‘공부할 시간이 부족하다’고 답함"] } },
  { id: "t53-leisure-time", task: "53", theme: "Чөлөөт цаг", topik: { topic: "여가 생활의 변화", chars: [200, 300],
    charts: [
      { type: "bar", title: "하루 평균 여가 시간", unit: "시간", labels: ["2014년", "2024년"], series: [{ name: "평일", values: [3.6, 3.1] }, { name: "주말", values: [5.8, 5.2] }], note: "조사 기관: 한국문화여가연구원, 조사 대상: 성인 3,000명" },
      { type: "pie", title: "여가 시간에 주로 하는 활동 (2024년)", unit: "%", labels: ["동영상 시청", "휴식", "운동", "여행", "기타"], series: [{ name: "응답", values: [36, 24, 16, 12, 12] }] },
    ] } },

  // 54 · a 600–700 character opinion essay on three questions.
  { id: "t54-early-languages", task: "54", theme: "Эрт гадаад хэл заах", topik: { chars: [600, 700],
    prompt: "최근 아이가 어릴 때부터 외국어를 가르치는 부모가 늘고 있다. 언어는 어릴 때 배울수록 쉽게 익힐 수 있다는 의견이 있는 반면, 모국어를 충분히 익히기 전에 외국어를 배우면 오히려 부담이 된다는 의견도 있다. 아래의 내용을 중심으로 ‘외국어 조기 교육’에 대한 자신의 생각을 쓰라.",
    bullets: ["외국어 조기 교육이 늘어나는 이유는 무엇인가?", "외국어 조기 교육의 장점과 문제점은 무엇인가?", "외국어 교육은 언제 시작하는 것이 바람직한가? 그 이유는 무엇인가?"] } },
  { id: "t54-teen-smartphones", task: "54", theme: "Өсвөр насныхан ба утас", topik: { chars: [600, 700],
    prompt: "청소년의 스마트폰 사용 시간이 해마다 늘어나면서 학교나 가정에서 스마트폰 사용을 제한해야 한다는 목소리가 높아지고 있다. 그러나 스마트폰은 이미 생활과 학습에 꼭 필요한 도구가 되었기 때문에 제한하기보다 바르게 사용하는 방법을 가르쳐야 한다는 의견도 있다. 아래의 내용을 중심으로 ‘청소년의 스마트폰 사용’에 대한 자신의 생각을 쓰라.",
    bullets: ["청소년의 스마트폰 사용이 늘어난 이유는 무엇인가?", "스마트폰 사용은 청소년에게 어떤 영향을 미치는가?", "청소년의 스마트폰 사용을 제한하는 것에 대한 자신의 생각은 무엇인가?"] } },
  { id: "t54-competition", task: "54", theme: "Өрсөлдөөн", topik: { chars: [600, 700],
    prompt: "우리는 학교와 회사, 사회 곳곳에서 다른 사람과 경쟁하며 살아간다. 경쟁은 사람들이 더 노력하게 만들어 개인과 사회를 발전시키기도 하지만, 지나친 경쟁은 여러 가지 문제를 낳기도 한다. 아래의 내용을 중심으로 ‘경쟁이 개인과 사회에 미치는 영향’에 대한 자신의 생각을 쓰라.",
    bullets: ["경쟁의 긍정적인 면은 무엇인가?", "지나친 경쟁은 어떤 문제를 일으키는가?", "바람직한 경쟁을 위해 어떤 노력이 필요한가?"] } },
  { id: "t54-value-of-failure", task: "54", theme: "Бүтэлгүйтэл", topik: { chars: [600, 700],
    prompt: "많은 사람들이 실패를 두려워하여 새로운 일에 도전하는 것을 망설인다. 하지만 크게 성공한 사람들 중에는 여러 번의 실패를 겪은 사람이 많으며, 실패의 경험이 성공의 바탕이 되었다고 말하는 사람도 적지 않다. 아래의 내용을 중심으로 ‘실패의 의미’에 대한 자신의 생각을 쓰라.",
    bullets: ["사람들이 실패를 두려워하는 이유는 무엇인가?", "실패를 통해 무엇을 배울 수 있는가?", "실패를 성장의 기회로 만들기 위해서는 어떻게 해야 하는가?"] } },
  { id: "t54-aging-society", task: "54", theme: "Хүн амын хөгшрөлт", topik: { chars: [600, 700],
    prompt: "평균 수명이 늘어나고 아이를 적게 낳으면서 전체 인구 중 노인이 차지하는 비율이 빠르게 높아지고 있다. 이러한 변화는 일하는 사람의 수와 복지 비용, 세대 간의 관계 등 사회 여러 분야에 영향을 미친다. 아래의 내용을 중심으로 ‘고령화 사회’에 대한 자신의 생각을 쓰라.",
    bullets: ["고령화가 빠르게 진행되는 이유는 무엇인가?", "고령화로 인해 어떤 문제가 생기는가?", "이 문제를 해결하기 위해 어떤 노력이 필요한가?"] } },
  { id: "t54-false-information", task: "54", theme: "Худал мэдээлэл", topik: { chars: [600, 700],
    prompt: "인터넷과 누리소통망(SNS)이 발달하면서 누구나 쉽게 정보를 만들고 나눌 수 있게 되었다. 그러나 사실이 아닌 정보도 함께 빠르게 퍼지면서 이로 인한 피해가 늘고 있다. 아래의 내용을 중심으로 ‘잘못된 정보의 확산’에 대한 자신의 생각을 쓰라.",
    bullets: ["잘못된 정보가 빠르게 퍼지는 이유는 무엇인가?", "잘못된 정보는 어떤 문제를 일으키는가?", "올바른 정보를 가려내기 위해 어떤 태도가 필요한가?"] } },
];

export const findTopikPrompt = (id: string) => topikPrompts.find(prompt => prompt.id === id);
