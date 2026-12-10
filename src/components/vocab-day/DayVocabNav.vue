<template>
  <nav class="day-nav" aria-label="날짜별 단어장">
    <p class="day-nav__label">목차</p>

    <div v-if="monthGroups.length" class="day-nav__groups">
      <section
        v-for="group in monthGroups"
        :key="group.monthKey"
        class="day-nav__month"
      >
        <button
          type="button"
          class="day-nav__month-btn"
          :class="{ 'day-nav__month-btn--open': isOpen(group.monthKey) }"
          :aria-expanded="isOpen(group.monthKey) ? 'true' : 'false'"
          @click="toggleMonth(group.monthKey)"
        >
          <span class="day-nav__chevron" aria-hidden="true">{{
            isOpen(group.monthKey) ? "▾" : "▸"
          }}</span>
          <span class="day-nav__month-title">{{ group.label }}</span>
          <span class="day-nav__month-meta"
            >{{ group.days.length }}일 · {{ group.wordCount }}단어</span
          >
        </button>

        <ul v-show="isOpen(group.monthKey)" class="day-nav__list">
          <li v-for="item in group.days" :key="item.date">
            <button
              type="button"
              class="day-nav__item"
              :class="{ 'day-nav__item--active': item.date === activeDate }"
              :title="item.topic || undefined"
              @click="$emit('select-date', item.date)"
            >
              <span class="day-nav__day">{{ pad(item.day) }}</span>
              <time
                v-if="hasCalendarDate(item.date)"
                class="day-nav__date"
                :datetime="displayDate(item.date)"
                >{{ shortDate(item.date) }}</time
              >
              <span class="day-nav__count">{{ item.words.length }}</span>
              <span v-if="item.reviewCount" class="day-nav__review"
                >다시 {{ item.reviewCount }}</span
              >
              <span class="day-nav__topic">{{
                item.topic || "DAY " + pad(item.day)
              }}</span>
            </button>
          </li>
        </ul>
      </section>
    </div>

    <p v-else class="day-nav__empty">등록된 DAY가 없습니다.</p>
  </nav>
</template>

<script>
const STORAGE_OPEN = "day-vocab-nav-open-months";
const MONTH_KO = [
  "",
  "1월",
  "2월",
  "3월",
  "4월",
  "5월",
  "6월",
  "7월",
  "8월",
  "9월",
  "10월",
  "11월",
  "12월",
];

function isCalendarDate(date) {
  return /^\d{4}-\d{2}-\d{2}/.test(String(date || ""));
}

function monthKeyFromDate(date) {
  if (!isCalendarDate(date)) return "days";
  const base = String(date || "").replace(/[a-z]+$/i, "");
  const m = base.match(/^(\d{4})-(\d{2})/);
  return m ? `${m[1]}-${m[2]}` : "days";
}

function monthLabel(monthKey) {
  if (monthKey === "days" || monthKey === "기타") return "DAY";
  const m = String(monthKey).match(/^(\d{4})-(\d{2})$/);
  if (!m) return monthKey;
  const monthNum = Number(m[2]);
  return `${m[1]}년 ${MONTH_KO[monthNum] || m[2]}`;
}

function loadOpenMonths() {
  try {
    const raw = localStorage.getItem(STORAGE_OPEN);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export default {
  name: "DayVocabNav",
  props: {
    days: {
      type: Array,
      default: () => [],
    },
    activeDate: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      openMonths: loadOpenMonths() || [],
      openInitialized: false,
    };
  },
  computed: {
    monthGroups() {
      const map = new Map();
      const sorted = [...(this.days || [])].sort((a, b) => {
        const calA = isCalendarDate(a.date);
        const calB = isCalendarDate(b.date);
        if (calA && calB) {
          const da = String(a.date || "");
          const db = String(b.date || "");
          if (da !== db) return da.localeCompare(db);
        }
        return (a.day || 0) - (b.day || 0);
      });

      sorted.forEach((item) => {
        const key = monthKeyFromDate(item.date);
        if (!map.has(key)) {
          map.set(key, {
            monthKey: key,
            label: monthLabel(key),
            days: [],
            wordCount: 0,
          });
        }
        const g = map.get(key);
        g.days.push(item);
        g.wordCount += item.words?.length || 0;
      });

      // 강의·공부 시간순 (오래된 달 → 최근 달); DAY-only 그룹은 앞
      return [...map.values()].sort((a, b) => {
        if (a.monthKey === "days") return -1;
        if (b.monthKey === "days") return 1;
        return a.monthKey.localeCompare(b.monthKey);
      });
    },
  },
  watch: {
    activeDate: {
      immediate: true,
      handler(date) {
        if (!date) return;
        const key = monthKeyFromDate(date);
        this.ensureMonthOpen(key);
        if (!this.openInitialized) {
          // 첫 로드: active 달만 열어 두기 (저장값 없으면)
          if (!loadOpenMonths()) {
            this.openMonths = [key];
          }
          this.openInitialized = true;
        }
      },
    },
    openMonths: {
      deep: true,
      handler(list) {
        try {
          localStorage.setItem(STORAGE_OPEN, JSON.stringify(list));
        } catch {
          /* ignore */
        }
      },
    },
  },
  methods: {
    pad(n) {
      return String(n).padStart(2, "0");
    },
    hasCalendarDate(date) {
      return isCalendarDate(date);
    },
    displayDate(date) {
      return String(date || "").replace(/[a-z]+$/i, "");
    },
    shortDate(date) {
      if (!isCalendarDate(date)) return "";
      const base = this.displayDate(date);
      const m = base.match(/^\d{4}-(\d{2})-(\d{2})$/);
      return m ? `${m[1]}-${m[2]}` : "";
    },
    isOpen(monthKey) {
      return this.openMonths.includes(monthKey);
    },
    ensureMonthOpen(monthKey) {
      if (!monthKey || this.openMonths.includes(monthKey)) return;
      this.openMonths = [...this.openMonths, monthKey];
    },
    toggleMonth(monthKey) {
      if (this.isOpen(monthKey)) {
        this.openMonths = this.openMonths.filter((k) => k !== monthKey);
      } else {
        this.openMonths = [...this.openMonths, monthKey];
      }
    },
  },
};
</script>

<style scoped>
.day-nav {
  padding: 14px 10px 20px;
  height: 100%;
}

.day-nav__label {
  margin: 0 8px 12px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--c-text-muted);
}

.day-nav__groups {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.day-nav__month-btn {
  width: 100%;
  display: grid;
  grid-template-columns: 1rem 1fr auto;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  border: 1px solid var(--c-border);
  border-radius: var(--c-radius-md);
  background: var(--c-bg);
  color: var(--c-text-primary);
  cursor: pointer;
  text-align: left;
}

.day-nav__month-btn--open {
  border-color: var(--c-blue-mid);
  background: var(--c-blue-light);
}

.day-nav__chevron {
  font-size: 0.7rem;
  color: var(--c-text-muted);
  line-height: 1;
}

.day-nav__month-title {
  font-size: 0.82rem;
  font-weight: 800;
  color: var(--c-blue);
}

.day-nav__month-meta {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--c-text-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.day-nav__list {
  list-style: none;
  margin: 4px 0 8px;
  padding: 0 0 0 4px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.day-nav__item {
  width: 100%;
  display: grid;
  grid-template-columns: 1.6rem 2.6rem auto 1fr;
  grid-template-rows: auto auto;
  column-gap: 6px;
  row-gap: 1px;
  align-items: baseline;
  padding: 7px 8px;
  text-align: left;
  border: 1px solid transparent;
  border-radius: var(--c-radius-sm);
  background: transparent;
  color: var(--c-text-primary);
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.day-nav__item:hover {
  background: var(--c-blue-light);
}

.day-nav__item--active {
  background: var(--c-blue-light);
  border-color: var(--c-blue-mid);
}

.day-nav__day {
  grid-column: 1;
  grid-row: 1;
  font-size: 0.78rem;
  font-weight: 800;
  color: var(--c-blue);
  font-variant-numeric: tabular-nums;
}

.day-nav__date {
  grid-column: 2;
  grid-row: 1;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--c-text-secondary);
  font-variant-numeric: tabular-nums;
}

.day-nav__count {
  grid-column: 3;
  grid-row: 1;
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--c-text-muted);
  font-variant-numeric: tabular-nums;
}

.day-nav__review {
  grid-column: 4;
  grid-row: 1;
  justify-self: end;
  font-size: 0.65rem;
  font-weight: 800;
  color: #b84858;
}

.day-nav__topic {
  grid-column: 1 / -1;
  grid-row: 2;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--c-text-secondary);
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.day-nav__empty {
  margin: 8px;
  font-size: 0.85rem;
  color: var(--c-text-muted);
}
</style>
