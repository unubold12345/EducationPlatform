import type { NextConfig } from "next";
const nextConfig: NextConfig = {
 poweredByHeader: false,
 // Sent with every response. No other site may put a page in a frame (checkout, a timed sitting, the admin page), files
 // are served as the type they declare, and only the site's own pages may ask for the microphone (Speaking Lab, mocks).
 // The policy has no script-src yet: the inline theme script in the root layout needs a nonce first.
 async headers() {
  return [{ source: "/:path*", headers: [
   { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
   { key: "X-Frame-Options", value: "SAMEORIGIN" },
   { key: "X-Content-Type-Options", value: "nosniff" },
   { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
   { key: "Permissions-Policy", value: "microphone=(self), camera=(), geolocation=()" },
  ] }];
 },
 serverExternalPackages: ["kokoro-js", "@huggingface/transformers", "onnxruntime-node", "phonemizer", "nodemailer"],
 outputFileTracingIncludes:{
  "/*":["./assets/entrance-mocks/**/*.json","./assets/jlpt/*.json","./assets/hsk/*.json","./assets/free-mocks/*.json","./assets/language-decks/*.json","./assets/toefl/*.json","./assets/topik/*.json"],
  // The IELTS mock's AI examiner uses the same local voice and transcription from its own routes.
  "/api/mock-attempts/*/speaking/*":[
   "./node_modules/kokoro-js/voices/bm_george.bin",
   `./node_modules/onnxruntime-node/bin/napi-v3/${process.platform}/${process.arch}/*`,
  ],
  "/api/exam-practice/*/speaking/*":[
   "./node_modules/kokoro-js/voices/bm_george.bin",
   `./node_modules/onnxruntime-node/bin/napi-v3/${process.platform}/${process.arch}/*`,
  ],
  "/api/labs/ielts-speaking/*":[
   "./node_modules/kokoro-js/voices/{af_heart,af_bella,am_michael,bf_emma,bm_george,bm_lewis}.bin",
   `./node_modules/onnxruntime-node/bin/napi-v3/${process.platform}/${process.arch}/*`,
  ],
  // Recordings: every audio route bundles one folder into its function, which must stay under Vercel's 250 MB.
  // `/audio` reads assets/exams (IELTS 01–06, JLPT) through audio-response.ts, which the tracer follows on its own.
  // Do not add an `/audio` key here: keys match anywhere in the route, so it would also add those files to `/audio/forms`.
  // `/audio/forms` reads assets/ielts-forms (IELTS 07–12) through audio-response-forms.ts:
  "/api/mock-attempts/*/audio/forms":["./assets/ielts-forms/*.mp3"],
  "/api/exam-practice/*/audio/forms":["./assets/ielts-forms/*.mp3"],
  // `/audio/hsk` reads assets/hsk-audio (HSK 1–2, about 35 MB) through audio-response-hsk.ts:
  "/api/mock-attempts/*/audio/hsk":["./assets/hsk-audio/*.mp3"],
  "/api/exam-practice/*/audio/hsk":["./assets/hsk-audio/*.mp3"],
  // `/audio/hsk-v2` reads assets/hsk-audio-v2 (HSK audio revision 2, CosyVoice) through audio-response-hsk-v2.ts:
  "/api/mock-attempts/*/audio/hsk-v2":["./assets/hsk-audio-v2/*.mp3"],
  "/api/exam-practice/*/audio/hsk-v2":["./assets/hsk-audio-v2/*.mp3"],
  // `/audio/hsk-legacy` reads assets/hsk-audio-legacy (the HSK 2.0 papers' recordings, about 35 MB):
  "/api/mock-attempts/*/audio/hsk-legacy":["./assets/hsk-audio-legacy/*.mp3"],
  // `/audio/free` reads assets/free-audio (the free half-length mocks) through audio-response-free.ts:
  "/api/mock-attempts/*/audio/free":["./assets/free-audio/*.mp3"],
  "/api/exam-practice/*/audio/free":["./assets/free-audio/*.mp3"],
  // `/audio/jlpt` reads assets/jlpt-audio (JLPT audio revision 2) through audio-response-jlpt.ts:
  "/api/mock-attempts/*/audio/jlpt":["./assets/jlpt-audio/*.mp3"],
  "/api/exam-practice/*/audio/jlpt":["./assets/jlpt-audio/*.mp3"],
  // `/audio/toefl` reads assets/toefl-audio (TOEFL iBT 01–09, about 65 MB) through audio-response-toefl.ts; the attempt route
  // also reads assets/toefl-audio-legacy (27 recordings, 4.5 MB, that sittings started before a re-recording keep):
  "/api/mock-attempts/*/audio/toefl":["./assets/toefl-audio/*.mp3","./assets/toefl-audio-legacy/*.mp3"],
  "/api/exam-practice/*/audio/toefl":["./assets/toefl-audio/*.mp3"],
  // `/audio/topik` reads assets/topik-audio (TOPIK I and II 01–03, about 70 MB) through audio-response-topik.ts:
  "/api/mock-attempts/*/audio/topik":["./assets/topik-audio/*.mp3"],
  "/api/exam-practice/*/audio/topik":["./assets/topik-audio/*.mp3"],
  // `/audio/real` reads assets/ielts-real-audio (IELTS 01–12 audio revision 4, about 110 MB) through audio-response-real.ts:
  "/api/mock-attempts/*/audio/real":["./assets/ielts-real-audio/*.mp3"],
  "/api/exam-practice/*/audio/real":["./assets/ielts-real-audio/*.mp3"],
  "/api/exams/audio-check":["./assets/exams/audio-check.mp3"],
  // `/listening-lab/[file]` reads assets/listening-lab (the Listening Lab's ten recorded tests, about 100 MB) through
  // listening-lab/audio-response.ts; Tests 2–10 need the IELTS Workshop plan, so they are not in public/:
  "/listening-lab/*":["./assets/listening-lab/*.mp3"],
  // `/api/labs/toefl-listening/tests/[id]/audio` reads assets/toefl-listening (the TOEFL Listening Lab's ten tests)
  // through toefl-listening/audio-response.ts; a sitting opens its recordings module by module, so they are not in public/:
  "/api/labs/toefl-listening/tests/*/audio":["./assets/toefl-listening/*.mp3"],
  // `/api/labs/jlpt-tests/[id]/audio` reads assets/jlpt-tests (the JLPT Workshop listening tests, one MP3 per question)
  // through jlpt-tests/audio-response.ts; a test opens its recordings when it starts, so they are not in public/:
  "/api/labs/jlpt-tests/*/audio":["./assets/jlpt-tests/*.mp3"],
  // The same for the HSK Workshop listening tests (assets/hsk-tests, hsk-tests/audio-response.ts):
  "/api/labs/hsk-tests/*/audio":["./assets/hsk-tests/*.mp3"],
  // And for the TOPIK Workshop listening tests (assets/topik-tests, topik-tests/audio-response.ts):
  "/api/labs/topik-tests/*/audio":["./assets/topik-tests/*.mp3"],
 },
};
export default nextConfig;

