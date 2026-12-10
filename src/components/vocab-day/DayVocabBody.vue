<template>
  <section class="day-vocab">
    <header class="day-vocab__header">
      <div class="day-vocab__title-row">
        <h1 class="day-vocab__title">
          <span class="day-vocab__day-label">DAY</span>
          <span class="day-vocab__day-num">{{ paddedDay }}</span>
        </h1>
        <time
          v-if="showDate"
          class="day-vocab__date"
          :datetime="date"
          >{{ date }}</time
        >
      </div>
      <p class="day-vocab__meta">{{ metaLine }}</p>
      <p v-if="topic" class="day-vocab__topic">{{ topic }}</p>
      <p v-if="subtitle" class="day-vocab__subtitle">{{ subtitle }}</p>
    </header>

    <p v-if="!words.length" class="day-vocab__empty">
      {{ emptyMessage }}
    </p>

    <div v-else class="day-vocab__list">
      <DayVocabEntry
        v-for="word in words"
        :key="word.id"
        :word="word"
        :study-mode="studyMode"
        @check-change="onCheckChange"
        @review-change="onReviewChange"
        @hide-change="onHideChange"
      />
    </div>
  </section>
</template>

<script>
import DayVocabEntry from "@/components/vocab-day/DayVocabEntry.vue";
import { getStudyMode } from "@/data/dayVocabSample.js";

export default {
  name: "DayVocabBody",
  components: { DayVocabEntry },
  props: {
    day: {
      type: Number,
      required: true,
    },
    /** 등록일 YYYY-MM-DD */
    date: {
      type: String,
      default: "",
    },
    topic: {
      type: String,
      default: "",
    },
    words: {
      type: Array,
      default: () => [],
    },
    /** 필터 전 전체 개수 (복습만 보기 시 표시용) */
    totalCount: {
      type: Number,
      default: null,
    },
    /** all | review | hidden */
    listFilter: {
      type: String,
      default: "all",
    },
    subtitle: {
      type: String,
      default: "",
    },
    /** de-ko | en-de */
    studyMode: {
      type: String,
      default: "de-ko",
    },
  },
  computed: {
    paddedDay() {
      return String(this.day).padStart(2, "0");
    },
    /** 달력 날짜(YYYY-MM-DD…)만 표시 — day-01 같은 내부 키는 숨김 */
    showDate() {
      return /^\d{4}-\d{2}-\d{2}/.test(String(this.date || ""));
    },
    pairLabel() {
      return getStudyMode(this.studyMode).pairLabel;
    },
    emptyMessage() {
      if (this.listFilter === "review") {
        return "다시 볼 단어가 없습니다. 단어 옆 「다시」를 켜 주세요.";
      }
      if (this.listFilter === "hidden") {
        return "숨긴 단어가 없습니다.";
      }
      return "이 DAY에 단어가 없습니다. (숨긴 항목은 「숨김」 필터에서 볼 수 있어요)";
    },
    metaLine() {
      const total =
        typeof this.totalCount === "number" ? this.totalCount : this.words.length;
      if (this.listFilter === "review") {
        return `${this.pairLabel} · 다시 보기 ${this.words.length}/${total}단어`;
      }
      if (this.listFilter === "hidden") {
        return `${this.pairLabel} · 숨김 ${this.words.length}/${total}단어`;
      }
      return `${this.pairLabel} · ${this.words.length}/${total}단어`;
    },
  },
  methods: {
    onCheckChange(payload) {
      this.$emit("check-change", payload);
    },
    onReviewChange(payload) {
      this.$emit("review-change", payload);
    },
    onHideChange(payload) {
      this.$emit("hide-change", payload);
    },
  },
};
</script>

<style scoped>
.day-vocab {
  --vd-gold: #e0b13a;
  --vd-blue: #1e3a6e;

  max-width: 720px;
  margin: 0 auto;
  padding: 28px 22px 48px;
  background: var(--c-surface);
}

.day-vocab__header {
  margin-bottom: 6px;
  padding-bottom: 4px;
}

.day-vocab__title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 10px 14px;
}

.day-vocab__title {
  margin: 0;
  display: inline-flex;
  align-items: baseline;
  gap: 12px;
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1;
}

.day-vocab__date {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--c-text-muted);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
}

.day-vocab__day-label {
  color: var(--vd-blue);
}

.day-vocab__day-num {
  color: var(--vd-gold);
  font-size: 2.35rem;
  font-variant-numeric: tabular-nums;
  border-bottom: 3px solid var(--vd-gold);
  padding-bottom: 2px;
  line-height: 1;
}

.day-vocab__meta {
  margin: 10px 0 0;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--c-text-muted);
  letter-spacing: 0.02em;
}

.day-vocab__topic {
  margin: 6px 0 0;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--c-text-primary);
  line-height: 1.35;
}

.day-vocab__subtitle {
  margin: 4px 0 0;
  font-size: 0.85rem;
  color: var(--c-text-secondary);
}

.day-vocab__empty {
  margin: 28px 0 0;
  padding: 18px 14px;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--c-text-muted);
  background: var(--c-border-subtle);
  border-radius: 8px;
}

.day-vocab__list {
  margin-top: 8px;
  border-top: 1px solid #e5e1d8;
}
</style>
