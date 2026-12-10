/**
 * day-vocab 템플릿 책 레지스트리
 * bookId → listDaysForMode / findDayByDate / STUDY_MODES
 */

import {
  DAY_VOCAB_BOOK_ID,
  STUDY_MODES,
  getStudyMode,
  listDaysForMode as listMainDaysForMode,
  findDayByDate as findMainDayByDate,
} from "./dayVocabSample.js";
import {
  POKSAK_VOCAB_BOOK_ID,
  listPoksakDaysForMode,
  findPoksakDayByDate,
} from "./poksakTangerinesVocab.js";

const books = {
  [DAY_VOCAB_BOOK_ID]: {
    id: DAY_VOCAB_BOOK_ID,
    listDaysForMode: listMainDaysForMode,
    findDayByDate: findMainDayByDate,
  },
  [POKSAK_VOCAB_BOOK_ID]: {
    id: POKSAK_VOCAB_BOOK_ID,
    listDaysForMode: listPoksakDaysForMode,
    findDayByDate: findPoksakDayByDate,
  },
};

export { STUDY_MODES, getStudyMode, DAY_VOCAB_BOOK_ID, POKSAK_VOCAB_BOOK_ID };

export function getDayVocabBook(bookId) {
  return books[bookId] || books[DAY_VOCAB_BOOK_ID];
}

export function listDayVocabBookIds() {
  return Object.keys(books);
}
