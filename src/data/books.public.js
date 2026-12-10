import { BBC_LEARNING_SENTENCE_IDS, bbcLearningQuizChapters } from "./bbcLearningEnglishContent.js";
import { tongilQuizQuestions } from "./tongilQuizContent.js";
import {
  LIVE_ACADEMY_TODDLER_BOOK_ID,
  LIVE_ACADEMY_TODDLER_CARD_IDS,
} from "./liveAcademyToddlerContent.js";
import {
  ALLTAG_KO_DE_BOOK_ID,
  ALLTAG_KO_DE_CARD_IDS,
} from "./alltagKoDeContent.js";
import {
  PM_SOFTWARE_AGILE_BOOK_ID,
  PM_SOFTWARE_AGILE_CARD_IDS,
} from "./pmSoftwareAgileContent.js";
import { DAY_VOCAB_BOOK_ID } from "./dayVocabSample.js";
import { POKSAK_VOCAB_BOOK_ID } from "./poksakTangerinesVocab.js";
import {
  WAERME_KARTEIKARTEN_BOOK_ID,
  WAERME_KARTEIKARTEN_CARD_IDS,
} from "./waermeKarteikartenContent.js";
import {
  BB84_PROTOCOL_BOOK_ID,
  BB84_PROTOCOL_CARD_IDS,
} from "./bb84ProtocolContent.js";
import {
  LATIN_VOCAB_BOOK_ID,
  LATIN_VOCAB_CARD_IDS,
} from "./latinVocabContent.js";
import {
  LATIN_VOCAB_L14_BOOK_ID,
  LATIN_VOCAB_L14_CARD_IDS,
} from "./latinVocabL14Content.js";
import {
  LATIN_VOCAB_L15_BOOK_ID,
  LATIN_VOCAB_L15_CARD_IDS,
} from "./latinVocabL15Content.js";
import {
  LATIN_VOCAB_L16_BOOK_ID,
  LATIN_VOCAB_L16_CARD_IDS,
} from "./latinVocabL16Content.js";
import {
  LATIN_VOCAB_KA2_BOOK_ID,
  LATIN_VOCAB_KA2_CARD_IDS,
} from "./latinVocabKa2Content.js";
import {
  ABSOLUTISMUS_BOOK_ID,
  ABSOLUTISMUS_CARD_IDS,
} from "./absolutismusContent.js";
import {
  SPANISH_LLUVIAS_BOOK_ID,
  SPANISH_LLUVIAS_CARD_IDS,
} from "./spanishLluviasContent.js";
// import {
//   PHYSIK_MAGNETISMUS_BOOK_ID,
//   PHYSIK_MAGNETISMUS_CARD_IDS,
// } from "./physikMagnetismusContent.js";
import {
  PHYSIK_K9_NOTES_BOOK_ID,
  PHYSIK_K9_NOTES_RELATED_FLASHCARD_ID,
} from "./physikKlasse9NotesContent.js";
import {
  PHYSIK_PROBE_FRAGEN_BOOK_ID,
  PHYSIK_PROBE_FRAGEN_CARD_IDS,
} from "./physikProbeFragenContent.js";
import { CHEMIE_K9_NOTES_BOOK_ID } from "./chemieKlasse9NotesContent.js";
import {
  CHEMIE_K9_FLASHCARDS_BOOK_ID,
  CHEMIE_K9_FLASHCARD_IDS,
  CHEMIE_K9_FLASHCARDS_RELATED_NOTES_ID,
} from "./chemieKlasse9FlashcardsContent.js";
import {
  MATH_QUIZ_BOOK_ID,
  MATH_QUIZ_QUESTION_IDS,
  MATH_WORKSHEET_PAGE_IDS,
} from "./mathQuizContent.js";
import {
  PHYSIK_MAG_ELEK_K8_BOOK_ID,
  PHYSIK_MAG_ELEK_K8_CARD_IDS,
} from "./physikMagnetismusElektrostatikK8Content.js";
export { TONGIL_QUIZ_BOOK_ID } from "./quizWorkbookRegistry.js";
export const TONGIL_QUIZ_QUESTION_IDS = tongilQuizQuestions.map((q) => q.id);

export const publicBooks = [
  {
    id: BB84_PROTOCOL_BOOK_ID,
    templateType: "flashcard",
    title: "BB84 Protocol",
    subtitle: "발표 스크립트 + 워크샵 대화 · 한→English",
    description:
      "BB84 발표 원문(한국어)과 워크샵 팀 대화(영어)를 플래시카드로 연습합니다. 1–2일차: 프로토콜 이해 확인, AI·IDE·Colab·Qiskit 셋업.",
    coverColor: "book-cover-a",
    cardIds: BB84_PROTOCOL_CARD_IDS,
  },
  {
    id: "book-bbc-learning",
    templateType: "speaking-listening",
    title: "BBC Learning English",
    subtitle: "뉴스 헤드라인 속 표현",
    description:
      "BBC 뉴스 스타일 헤드라인으로 시사 표현(lock eyes, give urgency, in the wake of 등)을 문맥 속에서 반복 학습합니다.",
    coverColor: "book-cover-b",
    paragraphIds: ["p4"],
    sentenceIds: [...BBC_LEARNING_SENTENCE_IDS],
    quizChapters: bbcLearningQuizChapters,
  },
  // {
  //   id: TONGIL_QUIZ_BOOK_ID,
  //   templateType: "quiz-workbook",
  //   title: "2026 청소년 통일골든벨",
  //   subtitle: "기본학습문제 (공개 200문항)",
  //   description:
  //     "통일원정대 공개문제 200선. 문제·보기·답·해설로 공부하고, 공부한 문항만 랜덤 퀴즈 10문제로 복습할 수 있습니다.",
  //   coverColor: "book-cover-c",
  //   questionIds: TONGIL_QUIZ_QUESTION_IDS,
  // },
  {
    id: LIVE_ACADEMY_TODDLER_BOOK_ID,
    templateType: "flashcard",
    title: "라이브 아카데미 토들러",
    subtitle: "여행 기본질문 · 한↔Deutsch / English",
    description:
      "Live Academy Toddler 영상에서 정리한 플래시카드 62장. 한국어를 보고 독일어 또는 영어로 외웁니다.",
    coverColor: "book-cover-b",
    cardIds: LIVE_ACADEMY_TODDLER_CARD_IDS,
  },
  {
    id: ALLTAG_KO_DE_BOOK_ID,
    templateType: "flashcard",
    title: "Alltag · 한↔외",
    subtitle: "Karteikarten — 일상 회화 · Deutsch / English",
    description:
      "일상에서 말하고 싶은 한국어 문장을 독일어 또는 영어로 외웁니다. 헤더에서 공부할 언어를 선택하세요. SM-2 간격 반복(Again/Hard/Good/Easy)으로 복습합니다.",
    coverColor: "book-cover-e",
    cardIds: ALLTAG_KO_DE_CARD_IDS,
  },
  {
    id: DAY_VOCAB_BOOK_ID,
    templateType: "day-vocab",
    title: "DAY 단어장",
    subtitle: "날짜별 · 독→한 / 영→독",
    description:
      "날짜별 단어장. Day 9–31은 Betriebssystem Deutsch B2 녹취록(System Call→Paging·구어 통합). 공부 체크·다시 보기 필터·예문 연습 지원.",
    coverColor: "book-cover-a",
    owner: "hyejin",
  },
  {
    id: POKSAK_VOCAB_BOOK_ID,
    templateType: "day-vocab",
    title: "폭싹 속았수다",
    subtitle: "독일어 자막 · 독→한 / 영→독",
    description:
      "넷플릭스 「폭싹 속았수다」 독일어 자막에서 뽑은 날짜별 단어장. 1화 「호로록 봄」부터 · 하루 약 30개.",
    coverColor: "book-cover-e",
    owner: "hyejin",
  },
  {
    id: PM_SOFTWARE_AGILE_BOOK_ID,
    templateType: "flashcard",
    title: "PM-Software · agile Projekte",
    subtitle: "Erwartete Fragen — Frage → Antwort",
    description:
      "Agile PM-Tools 발표용 예상 질문 52장 (독일어). 앞면: Frage, 뒷면: Antwort. 우선순위·연습 시나리오별로 접어 복습합니다.",
    coverColor: "book-cover-c",
    cardIds: PM_SOFTWARE_AGILE_CARD_IDS,
    owner: "hyejin",
  },
  {
    id: WAERME_KARTEIKARTEN_BOOK_ID,
    templateType: "flashcard",
    title: "Physik · Wärme",
    subtitle: "Karteikarten — Klasse 7 · LEK 5.6.",
    description:
      "7학년 LEK Wärmelehre: Ausdehnung, Anwendungen, Begriffe, Wärmeübertragung, Teilchenmodell, Dämmung 등 19장. 독일어·한국어(7학년).",
    coverColor: "book-cover-d",
    cardIds: WAERME_KARTEIKARTEN_CARD_IDS,
    owner: "amin",
    grade: 7,
    subjectKey: "physik",
    subjectLabel: "물리",
  },
  {
    id: LATIN_VOCAB_BOOK_ID,
    templateType: "flashcard",
    title: "Latein · Vokabeln",
    subtitle: "Karteikarten — Latein → Deutsch",
    description:
      "라틴어 단어 29개. 앞면: 라틴어, 뒷면: 변형(활용·품사)과 독일어 뜻. SM-2 간격 반복(Again/Hard/Good/Easy)으로 복습합니다.",
    coverColor: "book-cover-c",
    cardIds: LATIN_VOCAB_CARD_IDS,
    owner: "amin",
    grade: 7,
    subjectKey: "latein",
    subjectLabel: "라틴어",
  },
  {
    id: LATIN_VOCAB_L14_BOOK_ID,
    templateType: "flashcard",
    title: "Latein · Lektion 14",
    subtitle: "Bauern und Adlige · Latein → Deutsch",
    description:
      "8학년 라틴어 Lektion 14 단어 36장 (Wiederholung + Lektionstext + Vokabular 14 + Wendungen). 앞면: 라틴어, 뒷면: 변형·독일어 뜻.",
    coverColor: "book-cover-b",
    cardIds: LATIN_VOCAB_L14_CARD_IDS,
    owner: "amin",
    grade: 8,
    subjectKey: "latein",
    subjectLabel: "라틴어",
  },
  {
    id: LATIN_VOCAB_L15_BOOK_ID,
    templateType: "flashcard",
    title: "Latein · Lektion 15",
    subtitle: "Römische exempla · Latein → Deutsch",
    description:
      "8학년 라틴어 Lektion 15 단어 65장 (Wiederholung + Lektionstext + Vokabular + Wendungen + Übungen/PPP). 앞면: 라틴어, 뒷면: 변형·독일어 뜻.",
    coverColor: "book-cover-d",
    cardIds: LATIN_VOCAB_L15_CARD_IDS,
    owner: "amin",
    grade: 8,
    subjectKey: "latein",
    subjectLabel: "라틴어",
  },
  {
    id: LATIN_VOCAB_L16_BOOK_ID,
    templateType: "flashcard",
    title: "Latein · Lektion 16",
    subtitle: "Geben und Nehmen: Politik in Rom · Latein → Deutsch",
    description:
      "8학년 라틴어 Lektion 16 단어 39장 (Wiederholung + Lektionstext + Vokabular 16). 앞면: 라틴어, 뒷면: 변형·독일어 뜻.",
    coverColor: "book-cover-a",
    cardIds: LATIN_VOCAB_L16_CARD_IDS,
    owner: "amin",
    grade: 8,
    subjectKey: "latein",
    subjectLabel: "라틴어",
  },
  {
    id: LATIN_VOCAB_KA2_BOOK_ID,
    templateType: "flashcard",
    title: "Latein · 2. KA",
    subtitle: "zusätzlich zu L. 22 · Latein → Deutsch",
    description:
      "8학년 라틴어 2. KA 단어 62장 (Vokabelliste zusätzlich zu L. 22). 앞면: 라틴어, 뒷면: 변형·독일어 뜻.",
    coverColor: "book-cover-e",
    cardIds: LATIN_VOCAB_KA2_CARD_IDS,
    owner: "amin",
    grade: 8,
    subjectKey: "latein",
    subjectLabel: "라틴어",
  },
  {
    id: ABSOLUTISMUS_BOOK_ID,
    templateType: "flashcard",
    title: "Geschichte · Absolutismus & Revolution",
    subtitle: "Karteikarten — Begriff → Erklärung",
    description:
      "역사 73장 · Absolutismus, Französische Revolution, Karikatur M1–M3, M6–M8. 섹션별로 접어서 공부하세요.",
    coverColor: "book-cover-a",
    cardIds: ABSOLUTISMUS_CARD_IDS,
    owner: "hangyeol",
    grade: 8,
    subjectKey: "geschichte",
    subjectLabel: "역사",
  },
  {
    id: SPANISH_LLUVIAS_BOOK_ID,
    templateType: "flashcard",
    title: "Español · Lluvias tropicales",
    subtitle: "Vocabulario · Deutsch ↔ Español",
    description:
      "9학년 스페인어 Lluvias tropicales 표현 37장 (가족 상황 · Chacho와 Efraín · 책/이야기 말하기). 앞면 언어(Deutsch/Español)를 선택할 수 있습니다.",
    coverColor: "book-cover-e",
    cardIds: SPANISH_LLUVIAS_CARD_IDS,
    owner: "hangyeol",
    grade: 9,
    subjectKey: "spanisch",
    subjectLabel: "스페인어",
  },
  {
    id: PHYSIK_K9_NOTES_BOOK_ID,
    templateType: "study-notes",
    title: "Physik · Klasse 9 Notizen",
    subtitle: "수업 노트 읽기 — Strom · Magnetismus · BSL-Übung",
    description:
      "9학년 물리 수업 노트(독·한). 챕터별 스크롤 읽기, DE / KO / 양쪽 전환. BSL 연습문제 포함. 이해한 뒤 플래시카드로 암기하세요.",
    coverColor: "book-cover-c",
    relatedFlashcardBookId: PHYSIK_K9_NOTES_RELATED_FLASHCARD_ID,
    owner: "hangyeol",
    grade: 9,
    subjectKey: "physik",
    subjectLabel: "물리",
  },
  // {
  //   id: PHYSIK_MAGNETISMUS_BOOK_ID,
  //   templateType: "flashcard",
  //   title: "Physik · Magnetismus",
  //   subtitle: "Karteikarten — Klasse 9 · Strom · Magnet · Elektromagnet",
  //   description:
  //     "9학년 물리: 전류 복습, 자극·자기력선·소자석·지구자기장·코일·전자석. 앞면 독일어 문단, 뒷면 한국어. 다이어그램 포함.",
  //   coverColor: "book-cover-d",
  //   cardIds: PHYSIK_MAGNETISMUS_CARD_IDS,
  //   relatedNotesBookId: PHYSIK_K9_NOTES_BOOK_ID,
  //   owner: "hangyeol",
  //   grade: 9,
  //   subjectKey: "physik",
  //   subjectLabel: "물리",
  // },
  {
    id: PHYSIK_PROBE_FRAGEN_BOOK_ID,
    templateType: "flashcard",
    title: "Physik · Probe-Fragen",
    subtitle: "Frage vorne · Antwort leer — selbst formulieren",
    description:
      "9학년 물리 시험 연습: 질문만 앞면(DE 또는 DE+KO). 답을 입력하면 로컬에 저장되고, 마지막에 JSON으로 제출(내보내기)할 수 있습니다. 67문항 (BSL 포함).",
    coverColor: "book-cover-a",
    cardIds: PHYSIK_PROBE_FRAGEN_CARD_IDS,
    relatedNotesBookId: PHYSIK_K9_NOTES_BOOK_ID,
    owner: "hangyeol",
    grade: 9,
    subjectKey: "physik",
    subjectLabel: "물리",
  },
  {
    id: CHEMIE_K9_NOTES_BOOK_ID,
    templateType: "study-notes",
    title: "Chemie · Klasse 9 Notizen",
    subtitle: "수업 노트 읽기 — Basen · Indikatoren · Neutralisation",
    description:
      "9학년 화학 수업 노트(독·한). 염기 정의·해리, 제조법, 지시약, 중화 반응식. 챕터별 스크롤 읽기, DE / KO / 양쪽 전환.",
    coverColor: "book-cover-d",
    relatedFlashcardBookId: CHEMIE_K9_FLASHCARDS_BOOK_ID,
    owner: "hangyeol",
    grade: 9,
    subjectKey: "chemie",
    subjectLabel: "화학",
  },
  {
    id: CHEMIE_K9_FLASHCARDS_BOOK_ID,
    templateType: "flashcard",
    title: "Chemie · Klasse 9 Karteikarten",
    subtitle: "Begriff / Frage → Erklärung — Basen · Neutralisation",
    description:
      "9학년 화학 플래시카드 41장. 염기·제조법·지시약·중화. 앞면 질문, 뒷면 독·한 설명. 섹션별로 접어 공부하세요.",
    coverColor: "book-cover-e",
    cardIds: CHEMIE_K9_FLASHCARD_IDS,
    relatedNotesBookId: CHEMIE_K9_FLASHCARDS_RELATED_NOTES_ID,
    owner: "hangyeol",
    grade: 9,
    subjectKey: "chemie",
    subjectLabel: "화학",
  },
  {
    id: MATH_QUIZ_BOOK_ID,
    templateType: "quiz-workbook",
    title: "Mathe · Aufgaben",
    subtitle: "8학년 수학 — 문제 · 풀이 · 테스트",
    description:
      "8학년 수학 워크시트. 한 페이지에 여러 문제(괄호 풀기, 항 연결, 빈칸 채우기)를 함께 풀 수 있습니다.",
    coverColor: "book-cover-b",
    questionIds: MATH_QUIZ_QUESTION_IDS,
    worksheetPageIds: MATH_WORKSHEET_PAGE_IDS,
    owner: "amin",
    grade: 8,
    subjectKey: "mathe",
    subjectLabel: "수학",
  },
  {
    id: PHYSIK_MAG_ELEK_K8_BOOK_ID,
    templateType: "flashcard",
    title: "Physik · Magnetismus / Elektrostatik",
    subtitle: "Karteikarten — Klasse 8 · LEK 1",
    description:
      "8학년 물리 LEK 1: 자기·정전기 핵심 23장. 자극·기본자석·자기장·마찰전기·러더퍼드·유도. 앞면 질문, 뒷면 독·한 설명. 섹션별로 접어 암기하세요.",
    coverColor: "book-cover-c",
    cardIds: PHYSIK_MAG_ELEK_K8_CARD_IDS,
    owner: "amin",
    grade: 8,
    subjectKey: "physik",
    subjectLabel: "물리",
  },
];
