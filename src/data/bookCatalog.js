import { LATIN_VOCAB_BOOK_ID } from "./latinVocabContent.js";
import { LATIN_VOCAB_L14_BOOK_ID } from "./latinVocabL14Content.js";
import { LATIN_VOCAB_L15_BOOK_ID } from "./latinVocabL15Content.js";
import { LATIN_VOCAB_L16_BOOK_ID } from "./latinVocabL16Content.js";
import { LATIN_VOCAB_KA2_BOOK_ID } from "./latinVocabKa2Content.js";
import { ABSOLUTISMUS_BOOK_ID } from "./absolutismusContent.js";
import { SPANISH_LLUVIAS_BOOK_ID } from "./spanishLluviasContent.js";
import { PHYSIK_MAGNETISMUS_BOOK_ID } from "./physikMagnetismusContent.js";
import { PHYSIK_K9_NOTES_BOOK_ID } from "./physikKlasse9NotesContent.js";
import { PHYSIK_PROBE_FRAGEN_BOOK_ID } from "./physikProbeFragenContent.js";
import { CHEMIE_K9_NOTES_BOOK_ID } from "./chemieKlasse9NotesContent.js";
import { CHEMIE_K9_FLASHCARDS_BOOK_ID } from "./chemieKlasse9FlashcardsContent.js";
import { PHYSIK_MAG_ELEK_K8_BOOK_ID } from "./physikMagnetismusElektrostatikK8Content.js";

/** @typedef {'hyejin'|'hangyeol'|'amin'} BookOwnerId */

export const BOOK_OWNERS = {
  HYEJIN: "hyejin",
  HANGYEOL: "hangyeol",
  AMIN: "amin",
};

export const LEARNER_PROFILES = [
  { id: BOOK_OWNERS.HYEJIN, label: "혜진" },
  { id: BOOK_OWNERS.HANGYEOL, label: "한결" },
  { id: BOOK_OWNERS.AMIN, label: "아민" },
];

const DASHBOARD_LEARNER_KEY = "dashboard-learner";

/** 책 id → 소유자·학년·과목 (books.public/extra에 없을 때 fallback) */
export const BOOK_CATALOG_META = {
  [LATIN_VOCAB_BOOK_ID]: {
    owner: BOOK_OWNERS.AMIN,
    grade: 7,
    subjectKey: "latein",
    subjectLabel: "라틴어",
  },
  [LATIN_VOCAB_L14_BOOK_ID]: {
    owner: BOOK_OWNERS.AMIN,
    grade: 8,
    subjectKey: "latein",
    subjectLabel: "라틴어",
  },
  [LATIN_VOCAB_L15_BOOK_ID]: {
    owner: BOOK_OWNERS.AMIN,
    grade: 8,
    subjectKey: "latein",
    subjectLabel: "라틴어",
  },
  [LATIN_VOCAB_L16_BOOK_ID]: {
    owner: BOOK_OWNERS.AMIN,
    grade: 8,
    subjectKey: "latein",
    subjectLabel: "라틴어",
  },
  [LATIN_VOCAB_KA2_BOOK_ID]: {
    owner: BOOK_OWNERS.AMIN,
    grade: 8,
    subjectKey: "latein",
    subjectLabel: "라틴어",
  },
  [ABSOLUTISMUS_BOOK_ID]: {
    owner: BOOK_OWNERS.HANGYEOL,
    grade: 8,
    subjectKey: "geschichte",
    subjectLabel: "역사",
  },
  [SPANISH_LLUVIAS_BOOK_ID]: {
    owner: BOOK_OWNERS.HANGYEOL,
    grade: 9,
    subjectKey: "spanisch",
    subjectLabel: "스페인어",
  },
  [PHYSIK_MAGNETISMUS_BOOK_ID]: {
    owner: BOOK_OWNERS.HANGYEOL,
    grade: 9,
    subjectKey: "physik",
    subjectLabel: "물리",
  },
  [PHYSIK_K9_NOTES_BOOK_ID]: {
    owner: BOOK_OWNERS.HANGYEOL,
    grade: 9,
    subjectKey: "physik",
    subjectLabel: "물리",
  },
  [PHYSIK_PROBE_FRAGEN_BOOK_ID]: {
    owner: BOOK_OWNERS.HANGYEOL,
    grade: 9,
    subjectKey: "physik",
    subjectLabel: "물리",
  },
  [CHEMIE_K9_NOTES_BOOK_ID]: {
    owner: BOOK_OWNERS.HANGYEOL,
    grade: 9,
    subjectKey: "chemie",
    subjectLabel: "화학",
  },
  [CHEMIE_K9_FLASHCARDS_BOOK_ID]: {
    owner: BOOK_OWNERS.HANGYEOL,
    grade: 9,
    subjectKey: "chemie",
    subjectLabel: "화학",
  },
  [PHYSIK_MAG_ELEK_K8_BOOK_ID]: {
    owner: BOOK_OWNERS.AMIN,
    grade: 8,
    subjectKey: "physik",
    subjectLabel: "물리",
  },
};

/** @param {object} book */
export function enrichBookCatalog(book) {
  const extra = BOOK_CATALOG_META[book.id] || {};
  return {
    ...book,
    owner: book.owner || extra.owner || BOOK_OWNERS.HYEJIN,
    grade: book.grade ?? extra.grade,
    subjectKey: book.subjectKey || extra.subjectKey,
    subjectLabel: book.subjectLabel || extra.subjectLabel,
  };
}

/** @param {object[]} bookList @param {BookOwnerId} ownerId */
export function filterBooksByOwner(bookList, ownerId) {
  return bookList
    .map(enrichBookCatalog)
    .filter((book) => book.owner === ownerId);
}

/** 같은 학년 안에서 과목 표시 순서 (작을수록 위). 없으면 가나다순. */
const SUBJECT_SORT_ORDER = {
  chemie: 10,
  physik: 20,
};

function compareSubjects(a, b) {
  const orderA = SUBJECT_SORT_ORDER[a.subjectKey] ?? 1000;
  const orderB = SUBJECT_SORT_ORDER[b.subjectKey] ?? 1000;
  if (orderA !== orderB) return orderA - orderB;
  return a.subjectLabel.localeCompare(b.subjectLabel, "ko");
}

/** @param {object[]} bookList */
export function groupBooksByGradeSubject(bookList) {
  const enriched = bookList.map(enrichBookCatalog);
  /** @type {Map<number, Map<string, { subjectKey: string, subjectLabel: string, books: object[] }>>} */
  const byGrade = new Map();

  for (const book of enriched) {
    const grade = book.grade ?? 0;
    if (!byGrade.has(grade)) byGrade.set(grade, new Map());
    const bySubject = byGrade.get(grade);
    const subjectKey = book.subjectKey || "other";
    if (!bySubject.has(subjectKey)) {
      bySubject.set(subjectKey, {
        subjectKey,
        subjectLabel: book.subjectLabel || subjectKey,
        books: [],
      });
    }
    bySubject.get(subjectKey).books.push(book);
  }

  return [...byGrade.entries()]
    .sort(([a], [b]) => b - a)
    .map(([grade, subjectMap]) => ({
      grade,
      gradeLabel: `${grade}학년`,
      subjects: [...subjectMap.values()].sort(compareSubjects),
    }));
}

/** @returns {BookOwnerId} */
export function getStoredDashboardLearner() {
  if (typeof localStorage === "undefined") return BOOK_OWNERS.HYEJIN;
  const saved = localStorage.getItem(DASHBOARD_LEARNER_KEY);
  return LEARNER_PROFILES.some((p) => p.id === saved) ? saved : BOOK_OWNERS.HYEJIN;
}

/** @param {BookOwnerId} learnerId */
export function setStoredDashboardLearner(learnerId) {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(DASHBOARD_LEARNER_KEY, learnerId);
}

/** @param {object} book @param {BookOwnerId} learnerId */
export function canLearnerAccessBook(book, learnerId) {
  return enrichBookCatalog(book).owner === learnerId;
}

export function getLearnerLabel(learnerId) {
  return LEARNER_PROFILES.find((p) => p.id === learnerId)?.label || learnerId;
}

/** @param {string} slug — hyejin | hangyeol | amin */
export function routeSlugToLearnerId(slug) {
  return isValidLearnerId(slug) ? slug : null;
}

/** @param {BookOwnerId} learnerId */
export function learnerIdToRouteSlug(learnerId) {
  return learnerId;
}

/** @param {string} learnerId */
export function isValidLearnerId(learnerId) {
  return LEARNER_PROFILES.some((p) => p.id === learnerId);
}

/** @param {string} [learnerId] */
export function getDashboardLocation(learnerId) {
  const id =
    learnerId && isValidLearnerId(learnerId)
      ? learnerId
      : getStoredDashboardLearner();
  return {
    name: "dashboard",
    params: { learner: learnerIdToRouteSlug(id) },
  };
}
