/**
 * Why an AI request was not taken, read from the day's count: the day's limit, or only a request still in flight (or the
 * short pause after a reply). One sentence used to cover both, so a message sent a moment too early read as "the day is
 * used up".
 */
export const aiRefusal = (count: number, limit: number) => count >= limit
  ? `Өнөөдрийн ${limit} хүсэлтийн хязгаарт хүрлээ. Маргааш дахин оролдоно уу.`
  : "Өмнөх хүсэлт дуусаагүй байна. Хэдэн секунд хүлээгээд дахин илгээнэ үү.";
