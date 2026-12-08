// Full-mark answers for the studio's 51–52 gap prompts (bank.ts), one line per gap, alternatives split by " / ". Only the
// server service reads this file (tests/topik-writing.test.mjs checks): the model gets them as examples of a full-mark
// answer, and the student sees the review's own better sentence, never this list before a check.
export const TOPIK_REFERENCES: Record<string, string> = {
  "t51-library-closed": "㉠ 도서관 문을 닫습니다 / 휴관합니다 / 도서관을 이용하실 수 없습니다\n㉡ 목요일까지 연장해 드리겠습니다 / 자동으로 늘려 드립니다 / 다음 주 목요일까지 연장해 드립니다",
  "t51-lost-wallet": "㉠ 지갑을 잃어버렸습니다 / 지갑을 두고 나왔습니다\n㉡ 위의 번호로 연락해 주시기 바랍니다 / 아래 연락처로 연락 주십시오",
  "t51-housewarming": "㉠ 이사했어요 / 이사를 왔어요\n㉡ 아무것도 가져오지 마세요 / 선물은 준비하지 않아도 돼요 / 그냥 몸만 오세요",
  "t51-speech-contest": "㉠ 누구나 참가할 수 있습니다 / 누구든지 신청하실 수 있습니다\n㉡ 신청서를 내 주시기 바랍니다 / 신청서를 작성해서 보내 주십시오",
  "t51-boiler-repair": "㉠ 따뜻한 물이 나오지 않습니다 / 보일러가 작동하지 않습니다 / 난방이 되지 않습니다\n㉡ 빨리 수리해 주시기 바랍니다 / 되도록 빨리 고쳐 주셨으면 합니다",
  "t51-farewell-party": "㉠ 회사를 그만두시게 되었습니다 / 다른 회사로 옮기시게 되었습니다 / 퇴직하시게 되었습니다\n㉡ 참석 여부를 미리 알려 주시기 바랍니다 / 참석하실 분은 수요일까지 알려 주십시오",
  "t52-yawning": "㉠ 공감 능력과 관련이 있다고 한다 / 상대에게 공감하기 때문에 일어난다\n㉡ 하품을 더 쉽게 따라 한다 / 다른 사람의 하품이 더 잘 옮는다",
  "t52-migratory-birds": "㉠ 어떻게 길을 찾아오는 것일까 / 어떻게 길을 잃지 않고 돌아올 수 있을까\n㉡ 해나 별이 없어도 방향을 알 수 있다 / 자기장을 이용해 방향을 찾기도 한다",
  "t52-floating-ice": "㉠ 부피가 늘어난다 / 부피가 커진다\n㉡ 물 위에 뜬다 / 물 위로 떠오른다",
  "t52-handwritten-notes": "㉠ 들은 내용을 모두 받아 적을 수 없다 / 모든 내용을 다 적기가 어렵다\n㉡ 내용을 더 깊이 이해하고 오래 기억하게 된다 / 내용이 머릿속에 더 잘 남는다",
  "t52-drinking-water": "㉠ 목이 마르기 전에 물을 마시는 것이 좋다 / 목마름을 느끼기 전에 미리 물을 마셔야 한다\n㉡ 조금씩 자주 마시는 것이 좋다 / 여러 번에 나누어 마셔야 한다",
  "t52-elevator-mirror": "㉠ 기다리는 시간을 짧게 느끼게 하기 위해서이다 / 타고 있는 시간이 지루하지 않게 하기 위해서이다\n㉡ 시간이 가는 줄 몰랐다 / 엘리베이터가 느리다는 것을 느끼지 못했다",
};
