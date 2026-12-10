#!/usr/bin/env node
/**
 * *_Deutsch_B2.md → src/data/dayVocab/deutschB2Days.generated.js
 *
 * 사용: node scripts/import-deutsch-b2-days.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { koForExample } from "./exampleKoMap.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC_DIR = path.resolve(
  ROOT,
  "../studium/Semester5/Betriebsystem/material/2026"
);
const OUT_FILE = path.join(ROOT, "src/data/dayVocab/deutschB2Days.generated.js");

function looksLikeGermanExample(s) {
  const t = cleanCell(s);
  if (!t || t.length < 3) return false;
  // 맥락/비고/한국어 메모는 예문이 아님
  if (/^(강한 구어|비속|욕설|강의|캐주얼|사이트|Merksatz|Scheduler|UDP|Linux|write|Assembler|Zombie|PIO|DB|Defrag|Tulpe|비하|맥락|비유)/i.test(t))
    return false;
  if (/[가-힣]/.test(t) && !/[.!?…]/.test(t) && t.split(/\s+/).length <= 6) return false;
  return /[A-Za-zÄÖÜäöüß]/.test(t);
}

/** Index 순서 (Untitled 제외). Day 9는 수동 day09Pairs 유지 → 여기서는 첫 파일 스킵 */
const CATALOG = [
  {
    file: "20260820_Deutsch_B2.md",
    date: "2026-08-20",
    topic: "System Call, Dateisystem, Treiber",
    skip: true, // Day 9 수동
  },
  {
    file: "20260820_3_Deutsch_B2.md",
    date: "2026-08-20b",
    topic: "strace/ftrace, Round Robin, Page Tables",
  },
  {
    file: "20260824_1_Deutsch_B2.md",
    date: "2026-08-24",
    topic: "pthread, Race, Mutex, Scheduling",
  },
  {
    file: "20260827_1_Deutsch_B2.md",
    date: "2026-08-27",
    topic: "Unix-Philosophie, Pipe, STDOUT/STDERR",
  },
  {
    file: "20260827_2_Deutsch_B2.md",
    date: "2026-08-27b",
    topic: "User/Kernel Mode, Syscall, Kernel-Architekturen",
  },
  {
    file: "20260831_2_Deutsch_B2.md",
    date: "2026-08-31",
    topic: "Interrupts, PIC/IRQ, IDT, Exceptions",
  },
  {
    file: "20260903_1_Deutsch_B2.md",
    date: "2026-09-03",
    topic: "ASLR, Buffer Overflow, Fork/COW/exec",
  },
  {
    file: "20260903_2_Deutsch_B2.md",
    date: "2026-09-03b",
    topic: "Prozessbaum, IPC, Sockets 입문",
  },
  {
    file: "20260910_Deutsch_B2.md",
    date: "2026-09-10",
    topic: "Threads, OSI, www.google.de-Lab",
  },
  {
    file: "20260910_1_Deutsch_B2.md",
    date: "2026-09-10b",
    topic: "OSI-Schichten, Kapselung, Routing",
  },
  {
    file: "20260910_2_Deutsch_B2.md",
    date: "2026-09-10c",
    topic: "IP/TCP-Header, UDP vs. TCP",
  },
  {
    file: "20260910_3_Deutsch_B2.md",
    date: "2026-09-10d",
    topic: "Papierlabor DNS→NAT→HTTP",
  },
  {
    file: "20260913_Deutsch_B2.md",
    date: "2026-09-13",
    topic: "Threads/Stack/Race, OSI·DNS-Lab",
  },
  {
    file: "20260914_1_Deutsch_B2.md",
    date: "2026-09-14",
    topic: "IPC, Sockets/FDs, nsswitch, FHS",
  },
  {
    file: "20260914_skript2_Deutsch_B2.md",
    date: "2026-09-14b",
    topic: "Zombie, Burst, präemptives Scheduling",
  },
  {
    file: "20260915_Deutsch_B2.md",
    date: "2026-09-15",
    topic: "RT-Extension, Dispatcher, Context Switch",
  },
  {
    file: "20260921_Deutsch_B2.md",
    date: "2026-09-21",
    topic: "DMA/DVMA, IO-MMU",
  },
  {
    file: "20260921_2_Deutsch_B2.md",
    date: "2026-09-21b",
    topic: "PIO vs. DMA, DVMA-Aufgabe",
  },
  {
    file: "20260922_Deutsch_B2.md",
    date: "2026-09-22",
    topic: "I/O-Subsystem, TTY/PTY, SSH",
  },
  {
    file: "20260924_Deutsch_B2.md",
    date: "2026-09-24",
    topic: "Fork/Exec, Sockets, PCI",
  },
  {
    file: "20261109_1_Deutsch_B2.md",
    date: "2026-11-09a",
    topic: "Fit-Strategien, Paging/MMU",
  },
  {
    file: "20261109_2_Deutsch_B2.md",
    date: "2026-11-09b",
    topic: "mmap, malloc/brk, Allocator",
  },
  {
    file: "00_Deutsch_B2_Idiome.md",
    date: "2026-11-10",
    topic: "구어·관용 통합 (말해도 됨 / 듣기용)",
    idiome: true,
  },
];

function esc(s) {
  return String(s ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${");
}

function cleanCell(s) {
  return String(s ?? "")
    .replace(/\*\*/g, "")
    .replace(/\*(?!\*)/g, "")
    .replace(/`+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function shortenHeadword(de, max = 72) {
  const s = cleanCell(de);
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const sp = cut.lastIndexOf(" ");
  return (sp > 40 ? cut.slice(0, sp) : cut).trim() + "…";
}

function guessPos(headword, sectionHint) {
  if (sectionHint === "noun") return "명";
  if (sectionHint === "verb") return "동";
  if (sectionHint === "logic") return "구";
  if (sectionHint === "seminar") return "구";
  if (sectionHint === "idiom") return "구";
  if (sectionHint === "sentence") return "구";
  const h = headword.toLowerCase();
  if (/^(der|die|das)\s/.test(h)) return "명";
  if (/\ben\b|\(.*\)|…/.test(h) && h.split(" ").length <= 4) return "동";
  return "구";
}

/** Parse markdown tables: returns rows as string[][] */
function parseTables(md) {
  const lines = md.split(/\r?\n/);
  const tables = [];
  let i = 0;
  while (i < lines.length) {
    if (
      lines[i].includes("|") &&
      i + 1 < lines.length &&
      /^\|?\s*-+/.test(lines[i + 1].replace(/\|/g, "|"))
    ) {
      const rows = [];
      while (i < lines.length && lines[i].includes("|")) {
        const line = lines[i].trim();
        if (/^\|?\s*-+/.test(line.replace(/[|\s]/g, (c) => (c === "-" ? "-" : "")))) {
          i++;
          continue;
        }
        if (/^[-|:\s]+$/.test(line)) {
          i++;
          continue;
        }
        const cells = line
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());
        if (cells.length >= 2) rows.push(cells);
        i++;
      }
      if (rows.length) tables.push(rows);
      continue;
    }
    i++;
  }
  return tables;
}

function sectionOf(md, headingIncludes) {
  const lines = String(md).split(/\n/);
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^#{2,3}\s+/.test(lines[i]) && lines[i].includes(headingIncludes)) {
      start = i + 1;
      break;
    }
  }
  if (start < 0) return "";
  const out = [];
  for (let i = start; i < lines.length; i++) {
    if (/^#{2,3}\s+/.test(lines[i])) break;
    out.push(lines[i]);
  }
  return out.join("\n");
}

function parseLongSentences(md) {
  const sec = sectionOf(md, "긴 설명") || sectionOf(md, "통째로");
  if (!sec) return [];
  const out = [];
  const re = /\d+\.\s+\*\*[^*]+\*\*\s*\n\s*\*([^*]+)\*/g;
  let m;
  while ((m = re.exec(sec))) {
    out.push(cleanCell(m[1]));
  }
  // alternate: numbered italic only
  if (!out.length) {
    const re2 = /\d+\.\s+\*([^*]+)\*/g;
    while ((m = re2.exec(sec))) out.push(cleanCell(m[1]));
  }
  return out;
}

function parseSpeichern(md) {
  const sec = sectionOf(md, "Speichern") || sectionOf(md, "최소 세트");
  if (!sec) return [];
  const out = [];
  const re = /\d+\.\s+\*([^*]+)\*/g;
  let m;
  while ((m = re.exec(sec))) out.push(cleanCell(m[1]));
  return out;
}

function makePairLiteral({ day, slot, pos, headword, meaningKo, examples }) {
  const hw = shortenHeadword(headword);
  const ex = (examples || []).filter((e) => e && e.de).slice(0, 4);
  if (!ex.length && hw) {
    ex.push({ de: cleanCell(headword), ko: meaningKo });
  }
  const exDe = ex
    .map(
      (e) =>
        `        {\n          de: \`${esc(e.de)}\`,\n          ko: \`${esc(e.ko || meaningKo)}\`,\n        }`
    )
    .join(",\n");
  const exEn = ex
    .map(
      (e) =>
        `        {\n          en: \`${esc(e.ko || meaningKo)}\`,\n          de: \`${esc(e.de)}\`,\n        }`
    )
    .join(",\n");

  // makePair()와 동일 형태 — dayVocabSample에서 순환 import 없이 사용
  return `  {
    day: ${day},
    slot: ${slot},
    pos: ${JSON.stringify(pos)},
    de: {
      headword: \`${esc(hw)}\`,
      meaning: \`${esc(meaningKo)}\`,
      examples: [
${exDe}
      ],
    },
    en: {
      headword: \`${esc(hw)}\`,
      meaning: [\`${esc(hw)}\`],
      examples: [
${exEn}
      ],
    },
  }`;
}

function pairsFromSeminarLogic(tableRows, day, startSlot, sectionHint) {
  const pairs = [];
  let slot = startSlot;
  // skip header
  for (let r = 1; r < tableRows.length; r++) {
    const row = tableRows[r];
    const de = cleanCell(row[0]);
    const meaning = cleanCell(row[1]);
    const myEx = cleanCell(row[3] || "");
    if (!de || de === "독일어" || de === "Deutsch") continue;
    // 표제어 문장 ↔ 의미(한국어) — 이미 대응됨
    const examples = [{ de, ko: meaning }];
    // 내 예문: 맵에 있으면 그 번역, 없으면 표제어 뜻을 힌트로 유지 (누락 방지)
    if (myEx && myEx !== de && looksLikeGermanExample(myEx)) {
      const ko = koForExample(myEx, `내 예문 · ${meaning}`);
      examples.push({ de: myEx, ko });
    }
    pairs.push(
      makePairLiteral({
        day,
        slot,
        pos: guessPos(de, sectionHint),
        headword: de,
        meaningKo: meaning,
        examples,
      })
    );
    slot++;
  }
  return { pairs, nextSlot: slot };
}

function pairsFromNouns(tableRows, day, startSlot) {
  const pairs = [];
  let slot = startSlot;
  for (let r = 1; r < tableRows.length; r++) {
    const row = tableRows[r];
    const de = cleanCell(row[0]);
    const meaning = cleanCell(row[1]);
    const hint = cleanCell(row[2] || "");
    if (!de || de === "Deutsch") continue;
    const meaningKo = hint ? `${meaning} (${hint})` : meaning;
    pairs.push(
      makePairLiteral({
        day,
        slot,
        pos: "명",
        headword: de,
        meaningKo,
        // 명사는 용어 ↔ 뜻 (문장 번역이 아님)
        examples: [{ de, ko: meaning }],
      })
    );
    slot++;
  }
  return { pairs, nextSlot: slot };
}

function pairsFromVerbs(tableRows, day, startSlot) {
  const pairs = [];
  let slot = startSlot;
  for (let r = 1; r < tableRows.length; r++) {
    const row = tableRows[r];
    const de = cleanCell(row[0]);
    const meaning = cleanCell(row[1]);
    const ex = cleanCell(row[2] || "");
    if (!de || de === "독일어") continue;
    const examples = [];
    if (ex && looksLikeGermanExample(ex)) {
      const ko = koForExample(ex, "");
      if (ko) examples.push({ de: ex, ko });
      else examples.push({ de: ex, ko: `예: ${meaning}` });
    }
    // 표제어 자체도 뜻과 함께
    examples.push({ de, ko: meaning });
    pairs.push(
      makePairLiteral({
        day,
        slot,
        pos: "동",
        headword: de,
        meaningKo: meaning,
        examples,
      })
    );
    slot++;
  }
  return { pairs, nextSlot: slot };
}

function pairsFromIdiome(tableRows, day, startSlot) {
  const pairs = [];
  let slot = startSlot;
  const header = (tableRows[0] || []).map((c) => cleanCell(c).toLowerCase());
  const col4IsExample = header[3] === "예문";
  for (let r = 1; r < tableRows.length; r++) {
    const row = tableRows[r];
    const de = cleanCell(row[0]);
    const meaning = cleanCell(row[1]);
    const usage = cleanCell(row[2] || "");
    const col4 = cleanCell(row[3] || "");
    if (!de || de === "독일어") continue;
    const meaningKo = usage ? `${meaning} (${usage})` : meaning;
    const examples = [];
    if (col4IsExample && looksLikeGermanExample(col4)) {
      const ko = koForExample(col4, `예: ${meaning}`);
      examples.push({ de: col4, ko });
    } else if (
      !col4IsExample &&
      looksLikeGermanExample(col4) &&
      (/\s/.test(col4) || /^Über\b/i.test(col4)) &&
      !/^(Linux|UDP|Scheduler|Merksatz|write|Assembler|Zombie|PIO|DB|Defrag|Tulpe|netstat)/i.test(
        col4
      )
    ) {
      // 비고란에 실제 독일어 절이 있는 경우 (예: Über systemd lästern)
      const cleanedEx = col4.replace(/^\*/, "").replace(/\*$/, "");
      const ko = koForExample(cleanedEx, meaning);
      examples.push({ de: cleanedEx, ko });
    }
    // 항상 표제어 ↔ 의미
    examples.push({ de, ko: meaning });
    // 맥락/비고는 파생 메모로
    const derivatives = [];
    if (!col4IsExample && col4) {
      derivatives.push({ word: col4, pos: "메모", meaning: "맥락·비고" });
    }
    const lit = makePairLiteral({
      day,
      slot,
      pos: "구",
      headword: de,
      meaningKo,
      examples,
    });
    // derivatives 주입
    const withDeriv =
      derivatives.length > 0
        ? lit.replace(
            /de: \{/,
            `de: {\n      derivatives: ${JSON.stringify(derivatives)},`
          )
        : lit;
    pairs.push(withDeriv);
    slot++;
  }
  return { pairs, nextSlot: slot };
}

function pairsFromSentences(list, day, startSlot, label) {
  const pairs = [];
  let slot = startSlot;
  list.forEach((s) => {
    if (!s) return;
    const ko = koForExample(s, "");
    if (!ko) {
      // 대역 없으면 카드로 넣지 않음 (잘못된 Speichern N 방지)
      return;
    }
    pairs.push(
      makePairLiteral({
        day,
        slot,
        pos: "구",
        headword: s,
        meaningKo: ko,
        examples: [{ de: s, ko }],
      })
    );
    slot++;
  });
  return { pairs, nextSlot: slot };
}

function classifyTable(headerRow) {
  const h = headerRow.map((c) => cleanCell(c).toLowerCase()).join("|");
  if (h.includes("사용") && (h.includes("예문") || h.includes("맥락") || h.includes("비고")))
    return "idiome";
  if (h.includes("deutsch") && h.includes("bedeutung")) return "noun";
  if (h.includes("독일어") && h.includes("의미") && h.includes("예문") && !h.includes("뉘앙스"))
    return "verb";
  if (h.includes("톤")) return "colloquial";
  if (h.includes("뉘앙스") || h.includes("왜 b2")) return "phrase";
  return "other";
}

function buildDayFromMd(entry, dayNum) {
  const filePath = path.join(SRC_DIR, entry.file);
  if (!fs.existsSync(filePath)) {
    console.warn("missing", entry.file);
    return null;
  }
  const md = fs.readFileSync(filePath, "utf8");
  const tables = parseTables(md);
  let slot = 0;
  const allPairs = [];

  if (entry.idiome) {
    for (const t of tables) {
      const kind = classifyTable(t[0]);
      if (kind !== "idiome" && kind !== "colloquial") continue;
      const r = pairsFromIdiome(t, dayNum, slot);
      allPairs.push(...r.pairs);
      slot = r.nextSlot;
    }
  } else {
    let phraseCount = 0;
    let nounDone = false;
    let verbDone = false;
    for (const t of tables) {
      const kind = classifyTable(t[0]);
      if (kind === "phrase") {
        const hint = phraseCount === 0 ? "seminar" : "logic";
        phraseCount++;
        const r = pairsFromSeminarLogic(t, dayNum, slot, hint);
        allPairs.push(...r.pairs);
        slot = r.nextSlot;
      } else if (kind === "noun" && !nounDone) {
        nounDone = true;
        const r = pairsFromNouns(t, dayNum, slot);
        allPairs.push(...r.pairs);
        slot = r.nextSlot;
      } else if (kind === "verb" && !verbDone) {
        verbDone = true;
        const r = pairsFromVerbs(t, dayNum, slot);
        allPairs.push(...r.pairs);
        slot = r.nextSlot;
      } else if (kind === "colloquial") {
        // 구어는 Idiome day로 통합 — 여기선 Speichern/긴문장만 추가 위해 skip
        continue;
      }
    }

    // Speichern 최소 세트만 추가 (긴 설명은 중복·대역 부담 → 생략)
    const mem = parseSpeichern(md);
    if (mem.length) {
      const existing = new Set(
        allPairs.map((p) => {
          const m = p.match(/headword: `([^`]*)`/);
          return m ? m[1] : "";
        })
      );
      const unique = mem.filter(
        (s) => !existing.has(shortenHeadword(s)) && !existing.has(s)
      );
      const r = pairsFromSentences(unique, dayNum, slot, "Speichern");
      allPairs.push(...r.pairs);
      slot = r.nextSlot;
    }
  }

  return {
    day: dayNum,
    date: entry.date,
    topic: entry.topic,
    source: entry.file,
    pairLiterals: allPairs,
    count: allPairs.length,
  };
}

function main() {
  const startDay = 10; // Day 9 = 수동 20260820
  let dayNum = startDay;
  const days = [];

  for (const entry of CATALOG) {
    if (entry.skip) continue;
    const built = buildDayFromMd(entry, dayNum);
    if (!built || !built.count) {
      console.warn("empty/skip", entry.file);
      continue;
    }
    days.push(built);
    console.log(`DAY ${dayNum}  ${entry.date}  ${built.count} words  ← ${entry.file}`);
    dayNum++;
  }

  const body = days
    .map((d) => {
      return `
/** DAY ${String(d.day).padStart(2, "0")} — ${esc(d.topic)}
 * 출처: ${esc(d.source)}
 */
const DAY${d.day} = ${d.day};
const DATE${d.day} = ${JSON.stringify(d.date)};
const TOPIC${d.day} = ${JSON.stringify(d.topic)};
const day${String(d.day).padStart(2, "0")}Pairs = [
${d.pairLiterals.join(",\n")}
];
`;
    })
    .join("\n");

  const sources = days
    .map(
      (d) =>
        `  { day: DAY${d.day}, date: DATE${d.day}, topic: TOPIC${d.day}, pairs: day${String(d.day).padStart(2, "0")}Pairs }`
    )
    .join(",\n");

  const out = `/**
 * AUTO-GENERATED — node scripts/import-deutsch-b2-days.mjs
 * 출처: studium/.../2026/*_Deutsch_B2.md (+ Idiome)
 * 재생성: node scripts/import-deutsch-b2-days.mjs
 */

${body}

export const deutschB2DaySources = [
${sources}
];
`;

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, out, "utf8");
  console.log(`\nWrote ${OUT_FILE}`);
  console.log(`Days: ${days.length}, total pairs: ${days.reduce((a, d) => a + d.count, 0)}`);
}

main();
