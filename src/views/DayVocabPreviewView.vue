<template>
  <div class="day-shell">
    <aside class="day-shell__aside">
      <DayVocabNav
        :days="navDays"
        :active-date="activeDate"
        @select-date="onSelectDate"
      />
    </aside>

    <div class="day-shell__main">
      <header class="day-shell__toolbar">
        <div class="day-shell__lang" role="group" aria-label="공부할 언어">
          <button
            v-for="mode in studyModes"
            :key="mode.id"
            type="button"
            class="day-shell__lang-btn"
            :class="{ 'day-shell__lang-btn--active': studyMode === mode.id }"
            @click="onSelectMode(mode.id)"
          >
            {{ mode.label }}
          </button>
        </div>
        <div class="day-shell__tabs" role="tablist" aria-label="보기 전환">
          <button
            type="button"
            role="tab"
            class="day-shell__tab"
            :class="{ 'day-shell__tab--active': viewMode === 'study' }"
            :aria-selected="viewMode === 'study'"
            @click="viewMode = 'study'"
          >
            단어장
          </button>
          <button
            type="button"
            role="tab"
            class="day-shell__tab"
            :class="{ 'day-shell__tab--active': viewMode === 'practice' }"
            :aria-selected="viewMode === 'practice'"
            @click="viewMode = 'practice'"
          >
            연습
          </button>
        </div>
        <div class="day-shell__filter" role="group" aria-label="목록 필터">
          <button
            type="button"
            class="day-shell__filter-btn"
            :class="{ 'day-shell__filter-btn--active': listFilter === 'all' }"
            @click="listFilter = 'all'"
          >
            전체
          </button>
          <button
            type="button"
            class="day-shell__filter-btn"
            :class="{ 'day-shell__filter-btn--active': listFilter === 'review' }"
            @click="listFilter = 'review'"
          >
            다시 보기
            <span class="day-shell__filter-count">{{ reviewCountInDay }}</span>
          </button>
          <button
            type="button"
            class="day-shell__filter-btn day-shell__filter-btn--muted"
            :class="{ 'day-shell__filter-btn--active': listFilter === 'hidden' }"
            @click="listFilter = 'hidden'"
          >
            숨김
            <span class="day-shell__filter-count day-shell__filter-count--muted">{{
              hiddenCountInDay
            }}</span>
          </button>
        </div>
        <p class="day-shell__pair">{{ currentPairLabel }}</p>
      </header>

      <template v-if="dayData">
        <DayVocabBody
          v-if="viewMode === 'study'"
          :day="dayData.day"
          :date="dayData.date"
          :topic="dayData.topic"
          :words="displayWords"
          :total-count="dayData.words.length"
          :list-filter="listFilter"
          :study-mode="studyMode"
          @check-change="onCheckChange"
          @review-change="onReviewChange"
          @hide-change="onHideChange"
        />
        <DayVocabPractice
          v-else
          :words="displayWords"
          :study-mode="studyMode"
          :filter-checked-only="listFilter === 'review'"
          :storage-key="storage.practice"
        />
      </template>
      <p v-else class="day-shell__empty">이 언어에 등록된 DAY가 없습니다.</p>
    </div>
  </div>
</template>

<script>
import DayVocabBody from "@/components/vocab-day/DayVocabBody.vue";
import DayVocabNav from "@/components/vocab-day/DayVocabNav.vue";
import DayVocabPractice from "@/components/vocab-day/DayVocabPractice.vue";
import {
  STUDY_MODES,
  getStudyMode,
  DAY_VOCAB_BOOK_ID,
  getDayVocabBook,
} from "@/data/dayVocabRegistry.js";

function storageKeys(bookId) {
  const id = bookId || DAY_VOCAB_BOOK_ID;
  const legacy = id === DAY_VOCAB_BOOK_ID;
  return {
    mode: legacy ? "day-vocab-study-mode" : `day-vocab:${id}:study-mode`,
    date: legacy ? "day-vocab-active-date" : `day-vocab:${id}:active-date`,
    view: legacy ? "day-vocab-view-mode" : `day-vocab:${id}:view-mode`,
    filter: legacy ? "day-vocab-list-filter" : `day-vocab:${id}:list-filter`,
    checks: legacy ? "day-vocab-checks" : `day-vocab:${id}:checks`,
    review: legacy ? "day-vocab-review" : `day-vocab:${id}:review`,
    hidden: legacy ? "day-vocab-hidden" : `day-vocab:${id}:hidden`,
    practice: legacy ? "day-vocab-practice" : `day-vocab:${id}:practice`,
  };
}

function cloneDay(day) {
  return day ? JSON.parse(JSON.stringify(day)) : null;
}

function loadJsonObject(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function applySavedFlags(day, checksMap, reviewMap, hiddenMap) {
  if (!day?.words) return day;
  day.words.forEach((word) => {
    const saved = checksMap[word.id];
    if (Array.isArray(saved) && saved.length >= 2) {
      word.checks = [!!saved[0], !!saved[1]];
    }
    if (Object.prototype.hasOwnProperty.call(reviewMap, word.id)) {
      word.review = !!reviewMap[word.id];
    } else if (typeof word.review !== "boolean") {
      word.review = false;
    }
    if (Object.prototype.hasOwnProperty.call(hiddenMap, word.id)) {
      word.hidden = !!hiddenMap[word.id];
    } else if (typeof word.hidden !== "boolean") {
      word.hidden = false;
    }
  });
  return day;
}

function isMarkedForReview(word) {
  return !!word?.review;
}

function isHidden(word) {
  return !!word?.hidden;
}

export default {
  name: "DayVocabPreviewView",
  components: { DayVocabBody, DayVocabNav, DayVocabPractice },
  props: {
    bookId: {
      type: String,
      default: DAY_VOCAB_BOOK_ID,
    },
  },
  data() {
    const keys = storageKeys(this.bookId);
    const book = getDayVocabBook(this.bookId);
    const savedMode = localStorage.getItem(keys.mode);
    const studyMode =
      STUDY_MODES.some((m) => m.id === savedMode) ? savedMode : "de-ko";
    const days = book.listDaysForMode(studyMode);
    const savedDate = localStorage.getItem(keys.date);
    const activeDate =
      (savedDate && days.some((d) => d.date === savedDate) && savedDate) ||
      days[0]?.date ||
      "";
    const savedView = localStorage.getItem(keys.view);
    const viewMode = savedView === "practice" ? "practice" : "study";
    const savedFilter = localStorage.getItem(keys.filter);
    const listFilter =
      savedFilter === "review" || savedFilter === "checked"
        ? "review"
        : savedFilter === "hidden"
          ? "hidden"
          : "all";

    return {
      studyModes: STUDY_MODES,
      studyMode,
      activeDate,
      viewMode,
      listFilter,
      /** mode → date → mutable day clone */
      dayCache: {},
      checksMap: loadJsonObject(keys.checks),
      reviewMap: loadJsonObject(keys.review),
      hiddenMap: loadJsonObject(keys.hidden),
    };
  },
  computed: {
    storage() {
      return storageKeys(this.bookId);
    },
    vocabBook() {
      return getDayVocabBook(this.bookId);
    },
    navDays() {
      return this.vocabBook.listDaysForMode(this.studyMode).map((d) => {
        const words = this.getCachedDay(d.date)?.words || d.words;
        return {
          day: d.day,
          date: d.date,
          topic: d.topic || "",
          words,
          reviewCount: (words || []).filter(
            (w) => isMarkedForReview(w) && !isHidden(w)
          ).length,
        };
      });
    },
    dayData() {
      if (!this.activeDate) return null;
      return this.getCachedDay(this.activeDate);
    },
    reviewCountInDay() {
      return (this.dayData?.words || []).filter(
        (w) => isMarkedForReview(w) && !isHidden(w)
      ).length;
    },
    hiddenCountInDay() {
      return (this.dayData?.words || []).filter(isHidden).length;
    },
    displayWords() {
      const words = this.dayData?.words || [];
      if (this.listFilter === "review") {
        return words.filter((w) => isMarkedForReview(w) && !isHidden(w));
      }
      if (this.listFilter === "hidden") {
        return words.filter(isHidden);
      }
      return words.filter((w) => !isHidden(w));
    },
    currentPairLabel() {
      return getStudyMode(this.studyMode).pairLabel;
    },
  },
  watch: {
    studyMode(mode) {
      localStorage.setItem(this.storage.mode, mode);
    },
    activeDate(date) {
      if (date) localStorage.setItem(this.storage.date, date);
    },
    viewMode(mode) {
      localStorage.setItem(this.storage.view, mode);
    },
    listFilter(mode) {
      localStorage.setItem(this.storage.filter, mode);
    },
  },
  methods: {
    cacheKey(mode, date) {
      return `${this.bookId}::${mode}::${date}`;
    },
    persistChecks() {
      try {
        localStorage.setItem(
          this.storage.checks,
          JSON.stringify(this.checksMap)
        );
      } catch {
        /* quota / private mode */
      }
    },
    persistReview() {
      try {
        localStorage.setItem(
          this.storage.review,
          JSON.stringify(this.reviewMap)
        );
      } catch {
        /* quota / private mode */
      }
    },
    persistHidden() {
      try {
        localStorage.setItem(
          this.storage.hidden,
          JSON.stringify(this.hiddenMap)
        );
      } catch {
        /* quota / private mode */
      }
    },
    getCachedDay(date) {
      const key = this.cacheKey(this.studyMode, date);
      if (!this.dayCache[key]) {
        const raw = this.vocabBook.findDayByDate(this.studyMode, date);
        const cloned = applySavedFlags(
          cloneDay(raw),
          this.checksMap,
          this.reviewMap,
          this.hiddenMap
        );
        this.$set(this.dayCache, key, cloned);
      }
      return this.dayCache[key];
    },
    onSelectMode(modeId) {
      if (modeId === this.studyMode) return;
      this.studyMode = modeId;
      const days = this.vocabBook.listDaysForMode(modeId);
      this.activeDate = days[0]?.date || "";
    },
    onSelectDate(date) {
      this.activeDate = date;
    },
    onCheckChange({ wordId, checkIndex, checked }) {
      const day = this.dayData;
      if (!day) return;
      const word = day.words.find((w) => w.id === wordId);
      if (!word || !Array.isArray(word.checks)) return;
      this.$set(word.checks, checkIndex, checked);
      const next = Array.isArray(this.checksMap[wordId])
        ? [...this.checksMap[wordId]]
        : [false, false];
      next[checkIndex] = checked;
      this.$set(this.checksMap, wordId, next);
      this.persistChecks();
    },
    onReviewChange({ wordId, reviewed }) {
      const day = this.dayData;
      if (!day) return;
      const word = day.words.find((w) => w.id === wordId);
      if (!word) return;
      this.$set(word, "review", !!reviewed);
      if (reviewed) {
        this.$set(this.reviewMap, wordId, true);
      } else {
        this.$delete(this.reviewMap, wordId);
      }
      this.persistReview();
    },
    onHideChange({ wordId, hidden }) {
      const day = this.dayData;
      if (!day) return;
      const word = day.words.find((w) => w.id === wordId);
      if (!word) return;
      this.$set(word, "hidden", !!hidden);
      if (hidden) {
        this.$set(this.hiddenMap, wordId, true);
      } else {
        this.$delete(this.hiddenMap, wordId);
      }
      this.persistHidden();
    },
  },
};
</script>

<style scoped>
.day-shell {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  min-height: calc(100vh - 56px);
  background: var(--c-bg);
}

.day-shell__aside {
  border-right: 1px solid var(--c-border);
  background: var(--c-surface);
  position: sticky;
  top: 0;
  align-self: start;
  max-height: calc(100vh - 56px);
  overflow-y: auto;
}

.day-shell__main {
  min-width: 0;
  padding-bottom: 48px;
}

.day-shell__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  padding: 14px 22px 0;
  max-width: 720px;
  margin: 0 auto;
}

.day-shell__lang {
  display: inline-flex;
  padding: 3px;
  background: var(--c-border-subtle);
  border-radius: var(--c-radius-pill);
  border: 1px solid var(--c-border);
}

.day-shell__lang-btn {
  appearance: none;
  border: none;
  background: transparent;
  padding: 6px 14px;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--c-text-secondary);
  border-radius: var(--c-radius-pill);
  cursor: pointer;
  line-height: 1.2;
}

.day-shell__lang-btn--active {
  background: var(--c-surface);
  color: var(--c-blue);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.day-shell__tabs {
  display: inline-flex;
  gap: 4px;
}

.day-shell__tab {
  appearance: none;
  border: 1px solid var(--c-border);
  background: transparent;
  padding: 6px 12px;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--c-text-secondary);
  border-radius: var(--c-radius-sm);
  cursor: pointer;
}

.day-shell__tab--active {
  border-color: var(--c-blue-mid);
  background: var(--c-blue-light);
  color: var(--c-blue);
}

.day-shell__filter {
  display: inline-flex;
  gap: 4px;
  padding: 3px;
  background: var(--c-border-subtle);
  border-radius: var(--c-radius-pill);
  border: 1px solid var(--c-border);
}

.day-shell__filter-btn {
  appearance: none;
  border: none;
  background: transparent;
  padding: 5px 11px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--c-text-secondary);
  border-radius: var(--c-radius-pill);
  cursor: pointer;
  line-height: 1.2;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.day-shell__filter-btn--active {
  background: var(--c-surface);
  color: #b84858;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.day-shell__filter-btn--muted.day-shell__filter-btn--active {
  color: #5a554e;
}

.day-shell__filter-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.1rem;
  padding: 0 4px;
  font-size: 0.68rem;
  font-weight: 800;
  color: #fff;
  background: #d45a6a;
  border-radius: 999px;
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
}

.day-shell__filter-count--muted {
  background: #6b6560;
}

.day-shell__pair {
  margin: 0;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--c-text-muted);
  margin-left: auto;
}

.day-shell__empty {
  max-width: 720px;
  margin: 40px auto;
  padding: 0 22px;
  color: var(--c-text-muted);
}

@media (max-width: 720px) {
  .day-shell {
    grid-template-columns: 1fr;
  }

  .day-shell__aside {
    position: static;
    max-height: none;
    border-right: none;
    border-bottom: 1px solid var(--c-border);
  }
}
</style>
