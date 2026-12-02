import {
  WAERME_KARTEIKARTEN_BOOK_ID,
  waermeKarteikarten,
  getWaermeCardById,
} from "./waermeKarteikartenContent.js";
import {
  LIVE_ACADEMY_TODDLER_BOOK_ID,
  LIVE_ACADEMY_TODDLER_CARD_IDS,
  liveAcademyToddlerSections,
  orderedLiveAcademyToddlerCards,
  getLiveAcademyToddlerCardById,
} from "./liveAcademyToddlerContent.js";
import {
  ALLTAG_KO_DE_BOOK_ID,
  alltagKoDeSections,
  orderedAlltagKoDeCards,
  getAlltagKoDeCardById,
} from "./alltagKoDeContent.js";
import {
  PM_SOFTWARE_AGILE_BOOK_ID,
  pmSoftwareAgileSections,
  orderedPmSoftwareAgileCards,
  getPmSoftwareAgileCardById,
} from "./pmSoftwareAgileContent.js";
import {
  BB84_PROTOCOL_BOOK_ID,
  BB84ProtocolCards,
  getBb84ProtocolCardById,
} from "./bb84ProtocolContent.js";
import {
  LATIN_VOCAB_BOOK_ID,
  latinVocabCards,
  getLatinVocabCardById,
} from "./latinVocabContent.js";
import {
  LATIN_VOCAB_L14_BOOK_ID,
  latinVocabL14Sections,
  orderedLatinVocabL14Cards,
  getLatinVocabL14CardById,
} from "./latinVocabL14Content.js";
import {
  LATIN_VOCAB_L15_BOOK_ID,
  latinVocabL15Sections,
  orderedLatinVocabL15Cards,
  getLatinVocabL15CardById,
} from "./latinVocabL15Content.js";
import {
  LATIN_VOCAB_L16_BOOK_ID,
  latinVocabL16Sections,
  orderedLatinVocabL16Cards,
  getLatinVocabL16CardById,
} from "./latinVocabL16Content.js";
import {
  LATIN_VOCAB_KA2_BOOK_ID,
  latinVocabKa2Sections,
  orderedLatinVocabKa2Cards,
  getLatinVocabKa2CardById,
} from "./latinVocabKa2Content.js";
import {
  ABSOLUTISMUS_BOOK_ID,
  absolutismusSections,
  orderedAbsolutismusCards,
  getAbsolutismusCardById,
} from "./absolutismusContent.js";
import {
  SPANISH_LLUVIAS_BOOK_ID,
  spanishLluviasSections,
  orderedSpanishLluviasCards,
  getSpanishLluviasCardById,
} from "./spanishLluviasContent.js";
import {
  PHYSIK_MAGNETISMUS_BOOK_ID,
  physikMagnetismusSections,
  orderedPhysikMagnetismusCards,
  getPhysikMagnetismusCardById,
} from "./physikMagnetismusContent.js";
import {
  PHYSIK_PROBE_FRAGEN_BOOK_ID,
  physikProbeFragenSections,
  orderedPhysikProbeFragenCards,
  getPhysikProbeFragenCardById,
} from "./physikProbeFragenContent.js";
import {
  CHEMIE_K9_FLASHCARDS_BOOK_ID,
  chemieKlasse9FlashcardSections,
  orderedChemieKlasse9Flashcards,
  getChemieKlasse9FlashcardById,
} from "./chemieKlasse9FlashcardsContent.js";
import {
  PHYSIK_MAG_ELEK_K8_BOOK_ID,
  physikMagElekK8Sections,
  orderedPhysikMagElekK8Cards,
  getPhysikMagElekK8CardById,
} from "./physikMagnetismusElektrostatikK8Content.js";

/** @type {Record<string, { cards: object[], getCardById: (id: string) => object|null, labels: { front: string, back: string }, hint: string, showKoOnBack?: boolean }>} */
export const flashcardBooks = {
  [WAERME_KARTEIKARTEN_BOOK_ID]: {
    cards: waermeKarteikarten,
    getCardById: getWaermeCardById,
    labels: { front: "Begriff", back: "Erklärung" },
    hint: "카드를 눌러 앞면(용어)과 뒷면(설명)을 뒤집으며 외우세요.",
    showKoOnBack: true,
  },
  [ALLTAG_KO_DE_BOOK_ID]: {
    cards: orderedAlltagKoDeCards,
    sections: alltagKoDeSections,
    getCardById: getAlltagKoDeCardById,
    targetLanguages: ["de", "en"],
    labelsForLang: (lang) =>
      lang === "en"
        ? { front: "한국어", back: "English" }
        : { front: "한국어", back: "Deutsch" },
    hintForLang: (lang) =>
      lang === "en"
        ? "한국어를 보고 영어를 떠올린 뒤, 카드를 뒤집어 확인하세요."
        : "한국어를 보고 독일어를 떠올린 뒤, 카드를 뒤집어 확인하세요.",
    labels: { front: "한국어", back: "Deutsch" },
    hint: "한국어를 보고 독일어 또는 영어를 떠올린 뒤, 카드를 뒤집어 확인하세요. Anki 복습은 언어별(Deutsch/English)로 따로 진행·저장됩니다.",
    showKoOnBack: false,
  },
  [PM_SOFTWARE_AGILE_BOOK_ID]: {
    cards: orderedPmSoftwareAgileCards,
    sections: pmSoftwareAgileSections,
    getCardById: getPmSoftwareAgileCardById,
    labels: { front: "Frage", back: "Antwort" },
    hint: "질문을 보고 답을 떠올린 뒤, 카드를 뒤집어 확인하세요. 섹션(우선순위)별로 접어 공부할 수 있습니다.",
    showKoOnBack: true,
    sourceLinks: [
      { url: "https://youtu.be/Svq1Q7J_r_Y", label: "Vortrag · YouTube 1" },
      { url: "https://youtu.be/VNoUtGz3Ais", label: "Vortrag · YouTube 2" },
    ],
  },
  [LIVE_ACADEMY_TODDLER_BOOK_ID]: {
    cards: orderedLiveAcademyToddlerCards,
    sections: liveAcademyToddlerSections,
    getCardById: getLiveAcademyToddlerCardById,
    targetLanguages: ["de", "en"],
    labelsForLang: (lang) =>
      lang === "en"
        ? { front: "한국어", back: "English" }
        : { front: "한국어", back: "Deutsch" },
    hintForLang: (lang) =>
      lang === "en"
        ? "한국어를 보고 영어를 떠올린 뒤, 카드를 뒤집어 확인하세요."
        : "한국어를 보고 독일어를 떠올린 뒤, 카드를 뒤집어 확인하세요.",
    labels: { front: "한국어", back: "Deutsch" },
    hint: "여행 기본질문 — 한국어를 보고 독일어 또는 영어를 떠올린 뒤 확인하세요.",
    showKoOnBack: false,
  },
  [BB84_PROTOCOL_BOOK_ID]: {
    cards: BB84ProtocolCards,
    getCardById: getBb84ProtocolCardById,
    labels: { front: "한국어", back: "English" },
    hint: "한국어(상황·원문)를 보고 영어 대사·발표 스크립트를 떠올린 뒤 확인하세요. 워크샵 카드(ws-d1, ws-d2)는 팀 대화 연습용입니다.",
    showKoOnBack: true,
  },
  [LATIN_VOCAB_BOOK_ID]: {
    cards: latinVocabCards,
    getCardById: getLatinVocabCardById,
    labels: { front: "Latein", back: "Form · Deutsch" },
    hint: "라틴어 단어를 보고 변형(활용·품사)과 독일어 뜻을 떠올린 뒤, 카드를 뒤집어 확인하세요.",
    showKoOnBack: false,
  },
  [LATIN_VOCAB_L14_BOOK_ID]: {
    cards: orderedLatinVocabL14Cards,
    sections: latinVocabL14Sections,
    getCardById: getLatinVocabL14CardById,
    labels: { front: "Latein", back: "Form · Deutsch" },
    hint: "라틴어 단어를 보고 변형(활용·품사)과 독일어 뜻을 떠올린 뒤, 카드를 뒤집어 확인하세요.",
    showKoOnBack: false,
  },
  [LATIN_VOCAB_L15_BOOK_ID]: {
    cards: orderedLatinVocabL15Cards,
    sections: latinVocabL15Sections,
    getCardById: getLatinVocabL15CardById,
    labels: { front: "Latein", back: "Form · Deutsch" },
    hint: "라틴어 단어를 보고 변형(활용·품사)과 독일어 뜻을 떠올린 뒤, 카드를 뒤집어 확인하세요.",
    showKoOnBack: false,
  },
  [LATIN_VOCAB_L16_BOOK_ID]: {
    cards: orderedLatinVocabL16Cards,
    sections: latinVocabL16Sections,
    getCardById: getLatinVocabL16CardById,
    labels: { front: "Latein", back: "Form · Deutsch" },
    hint: "라틴어 단어를 보고 변형(활용·품사)과 독일어 뜻을 떠올린 뒤, 카드를 뒤집어 확인하세요.",
    showKoOnBack: false,
  },
  [LATIN_VOCAB_KA2_BOOK_ID]: {
    cards: orderedLatinVocabKa2Cards,
    sections: latinVocabKa2Sections,
    getCardById: getLatinVocabKa2CardById,
    labels: { front: "Latein", back: "Form · Deutsch" },
    hint: "라틴어 단어를 보고 변형(활용·품사)과 독일어 뜻을 떠올린 뒤, 카드를 뒤집어 확인하세요.",
    showKoOnBack: false,
  },
  [ABSOLUTISMUS_BOOK_ID]: {
    cards: orderedAbsolutismusCards,
    sections: absolutismusSections,
    getCardById: getAbsolutismusCardById,
    labels: { front: "Begriff", back: "Erklärung" },
    hint: "Karikatur M1–M3: Bild ansehen, Frage beantworten, dann Lösung (Deutsch + 한국어) prüfen.",
    showKoOnBack: true,
  },
  [SPANISH_LLUVIAS_BOOK_ID]: {
    cards: orderedSpanishLluviasCards,
    sections: spanishLluviasSections,
    getCardById: getSpanishLluviasCardById,
    targetLanguages: ["de", "es"],
    langToggleOptions: [
      { value: "de", label: "Deutsch" },
      { value: "es", label: "Español" },
    ],
    langToggleAriaLabel: "앞면 언어",
    labelsForLang: (lang) =>
      lang === "es"
        ? { front: "Español", back: "Deutsch" }
        : { front: "Deutsch", back: "Español" },
    hintForLang: (lang) =>
      lang === "es"
        ? "스페인어를 보고 독일어를 떠올린 뒤, 카드를 뒤집어 확인하세요."
        : "독일어를 보고 스페인어를 떠올린 뒤, 카드를 뒤집어 확인하세요.",
    labels: { front: "Deutsch", back: "Español" },
    hint: "헤더에서 앞면 언어(Deutsch / Español)를 선택한 뒤 카드를 뒤집으며 외우세요.",
    showKoOnBack: false,
  },
  [PHYSIK_MAGNETISMUS_BOOK_ID]: {
    cards: orderedPhysikMagnetismusCards,
    sections: physikMagnetismusSections,
    getCardById: getPhysikMagnetismusCardById,
    labels: { front: "Deutsch", back: "한국어" },
    hint: "독일어 문단을 읽고 뜻을 떠올린 뒤, 카드를 뒤집어 한국어를 확인하세요. 그림이 있으면 눌러 확대해 보세요.",
    showKoOnBack: false,
  },
  [PHYSIK_PROBE_FRAGEN_BOOK_ID]: {
    cards: orderedPhysikProbeFragenCards,
    sections: physikProbeFragenSections,
    getCardById: getPhysikProbeFragenCardById,
    targetLanguages: ["de", "deko"],
    langToggleOptions: [
      { value: "de", label: "DE" },
      { value: "deko", label: "DE+KO" },
    ],
    langToggleAriaLabel: "앞면 표시",
    labelsForLang: () => ({ front: "Frage", back: "Meine Antwort" }),
    hintForLang: (lang) =>
      lang === "deko"
        ? "앞면(독+한 질문)을 보고 아래에 답을 입력하세요. 자동 저장되며, 목록에서 JSON으로 제출할 수 있습니다."
        : "앞면(독일어 질문)을 보고 아래에 답을 입력하세요. 자동 저장되며, 목록에서 JSON으로 제출할 수 있습니다.",
    labels: { front: "Frage", back: "Meine Antwort" },
    hint: "질문을 보고 아래에 답을 입력하세요. 뒤집으면 모범답·피드백을 볼 수 있습니다. 목록에서 JSON 불러오기/내보내기 가능.",
    showKoOnBack: false,
    probeAnswers: true,
  },
  [CHEMIE_K9_FLASHCARDS_BOOK_ID]: {
    cards: orderedChemieKlasse9Flashcards,
    sections: chemieKlasse9FlashcardSections,
    getCardById: getChemieKlasse9FlashcardById,
    labels: { front: "Begriff / Frage", back: "Erklärung" },
    hint: "질문을 보고 답을 떠올린 뒤, 카드를 뒤집어 독일어·한국어 설명을 확인하세요. 섹션별로 접어 공부할 수 있습니다.",
    showKoOnBack: true,
  },
  [PHYSIK_MAG_ELEK_K8_BOOK_ID]: {
    cards: orderedPhysikMagElekK8Cards,
    sections: physikMagElekK8Sections,
    getCardById: getPhysikMagElekK8CardById,
    labels: { front: "Begriff / Frage", back: "Erklärung" },
    hint: "질문을 보고 답을 떠올린 뒤, 카드를 뒤집어 독일어·한국어 설명을 확인하세요. LEK 1 Magnetismus / Elektrostatik — 섹션별로 접어 공부할 수 있습니다.",
    showKoOnBack: true,
  },
};

export function getFlashcardBook(bookId) {
  return flashcardBooks[bookId] || null;
}

export function getCardsForBook(bookId) {
  return getFlashcardBook(bookId)?.cards || [];
}

export function getCardById(bookId, cardId) {
  const book = getFlashcardBook(bookId);
  return book ? book.getCardById(cardId) : null;
}
