/**
 * DAY 단어장 (한 파일 · 한 번 등록 → 독일어/영어 둘 다)
 *
 * 추가 방법:
 *  1) makePair({ day, slot, pos, de: {...}, en: {...} }) 한 번만 작성
 *  2) 그날 공부한 만큼 pairs[] 에 push (개수 제한 없음, 예문 쪽당 1~4)
 *  3) 새 날짜면 dayVocabDaySources 에 { day, date, pairs } 추가
 *     → 번호(0001…)는 전체 단어장에서 이어서 자동 부여 (ID처럼 사용)
 *  4) BS Deutsch B2 녹취록 Day 10+ :
 *     node scripts/import-deutsch-b2-days.mjs
 *
 * de: headword + meaning(ko) + examples[{ de, ko }]
 * en: headword + meaning(de) + examples[{ en, de }]
 */

import { deutschB2DaySources } from "./dayVocab/deutschB2Days.generated.js";

export const DAY_VOCAB_BOOK_ID = "book-day-vocab";

/** @typedef {'de-ko'|'en-de'} StudyModeId */

export const STUDY_MODES = [
  {
    id: "de-ko",
    label: "독일어",
    pairLabel: "독일어 · 한글",
    targetLang: "de",
    glossLang: "ko",
  },
  {
    id: "en-de",
    label: "영어",
    pairLabel: "영어 · 독일어",
    targetLang: "en",
    glossLang: "de",
  },
];

export function getStudyMode(modeId) {
  return STUDY_MODES.find((m) => m.id === modeId) || STUDY_MODES[0];
}

/** 전역 단어 번호 → 0001, 0002, … */
export function formatWordIndex(wordNo) {
  return String(wordNo).padStart(4, "0");
}

/**
 * UI용 단어 객체 (모드별)
 * @param {object} opts
 * @param {number} opts.wordNo 1부터 이어지는 전역 번호
 * @param {StudyModeId} [opts.mode]
 */
export function makeWord({
  wordNo,
  day,
  slot,
  headword,
  pos = "",
  meaning,
  examples = [],
  synonyms = [],
  antonyms = [],
  derivatives = [],
  mode = "de-ko",
}) {
  const index = formatWordIndex(wordNo);
  const meanings = (Array.isArray(meaning) ? meaning : [meaning]).map(
    (text, i) => ({ text, primary: i === 0, pos: i === 0 ? pos : undefined })
  );
  return {
    id: `${mode}-w${index}`,
    index,
    wordNo,
    day,
    slot,
    headword,
    pos,
    meanings,
    synonyms,
    antonyms,
    examples: examples.slice(0, 4),
    derivatives: derivatives.map((d) =>
      typeof d === "string" ? { word: d } : d
    ),
    /** 공부했을 때 체크 (암기 진행) */
    checks: [false, false],
    /** 다시 보고 싶은 단어 표시 */
    review: false,
    /** 공부 완료로 목록에서 숨김 */
    hidden: false,
  };
}

/**
 * 독·영 한 세트 (소스에 한 번만 적기)
 * @param {object} opts
 * @param {object} opts.de { headword, meaning, examples?, synonyms?, antonyms?, derivatives? }
 * @param {object} opts.en { headword, meaning, examples?, synonyms?, antonyms?, derivatives? }
 */
export function makePair({ day, slot, pos = "", de, en }) {
  return { day, slot, pos, de, en };
}

function projectPair(pair, mode, wordNo) {
  const side = mode === "en-de" ? pair.en : pair.de;
  return makeWord({
    wordNo,
    day: pair.day,
    slot: pair.slot,
    pos: pair.pos,
    headword: side.headword,
    meaning: side.meaning,
    examples: side.examples || [],
    synonyms: side.synonyms || [],
    antonyms: side.antonyms || [],
    derivatives: side.derivatives || [],
    mode,
  });
}

/**
 * @param {object} opts
 * @param {number} [opts.indexStart] 이 DAY 첫 단어의 전역 번호 (1-based)
 * @param {string} [opts.topic] 강의 주제 (네비 표시용)
 */
export function buildDayFromPairs({ day, date, pairs, indexStart = 1, topic = "" }) {
  return {
    day,
    date,
    topic,
    pairs,
    indexStart,
    forMode(mode) {
      return {
        day,
        date,
        topic,
        lang: mode === "en-de" ? "en" : "de",
        meaningLang: mode === "en-de" ? "de" : "ko",
        words: pairs.map((p, i) => projectPair(p, mode, indexStart + i)),
      };
    },
  };
}

/** 여러 DAY를 이어 번호가 끊기지 않게 조립 */
export function buildChainedDays(sources) {
  let nextNo = 1;
  return sources.map(({ day, date, pairs, topic }) => {
    const built = buildDayFromPairs({
      day,
      date,
      pairs,
      topic: topic || "",
      indexStart: nextNo,
    });
    nextNo += pairs.length;
    return built;
  });
}

const DAY = 1;
const DATE = "2026-10-23";

/** DAY 01 pairs — 여기만 수정하면 독·영 둘 다 반영 */
const day01Pairs = [
  makePair({
    day: DAY,
    slot: 0,
    pos: "동",
    de: {
      headword: "schmiegen",
      meaning: [
        "sich an jdn./etw. ~: 누군가·무언가에 몸을 바짝 붙이다",
        "꼭 달라붙다, 밀착하다",
      ],
      synonyms: ["sich anschmiegen", "sich kuscheln"],
      examples: [
        {
          de: "Das Kind schmiegt sich an seine Mutter.",
          ko: "아이가 엄마에게 꼭 달라붙는다.",
        },
        {
          de: "Die Katze schmiegt sich an mein Bein.",
          ko: "고양이가 내 다리에 몸을 바짝 붙인다.",
        },
      ],
      derivatives: [
        { word: "schmiegsam", pos: "형", meaning: "유연한, 잘 밀착하는" },
        { word: "sich anschmiegen", pos: "동", meaning: "바짝 달라붙다" },
      ],
    },
    en: {
      headword: "nestle / cuddle up (against)",
      meaning: [
        "sich an jdn./etw. schmiegen: sich eng anschmiegen",
        "kuscheln, eng anlehnen",
      ],
      synonyms: ["snuggle", "cuddle"],
      examples: [
        {
          en: "The child nestles against his mother.",
          de: "Das Kind schmiegt sich an seine Mutter.",
        },
        {
          en: "The cat cuddles up against my leg.",
          de: "Die Katze schmiegt sich an mein Bein.",
        },
      ],
      derivatives: [
        { word: "snuggle", pos: "동", meaning: "sich kuscheln, anschmiegen" },
        { word: "cuddle", pos: "동", meaning: "kuscheln" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 1,
    pos: "동",
    de: {
      headword: "schmieren",
      meaning: ["연고·기름 등을 바르다", "(기계에) 윤활유를 치다"],
      synonyms: ["einreiben", "ölen"],
      examples: [
        {
          de: "Er schmiert Salbe auf die Wunde.",
          ko: "그는 상처에 연고를 바른다.",
        },
        {
          de: "Kannst du bitte Butter aufs Brot schmieren?",
          ko: "빵에 버터 좀 발라 줄래?",
        },
      ],
      derivatives: [
        { word: "die Schmiere", pos: "명", meaning: "그리스, (비격식) 뇌물" },
      ],
    },
    en: {
      headword: "smear / grease",
      meaning: ["schmieren: Salbe/Öl auftragen", "(Maschine) ölen, schmieren"],
      synonyms: ["spread", "lubricate"],
      examples: [
        {
          en: "He smears ointment on the wound.",
          de: "Er schmiert Salbe auf die Wunde.",
        },
        {
          en: "Can you please spread butter on the bread?",
          de: "Kannst du bitte Butter aufs Brot schmieren?",
        },
      ],
      derivatives: [
        { word: "grease", pos: "명", meaning: "die Schmiere, das Fett" },
        { word: "ointment", pos: "명", meaning: "die Salbe" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 2,
    pos: "형",
    de: {
      headword: "unterirdisch",
      meaning: ["지하의, 지하에 있는", "부사적으로: 지하에"],
      examples: [
        {
          de: "Tausende Londoner suchten damals Schutz in den unterirdischen Stationen.",
          ko: "당시 수천 명의 런던 시민들이 지하 역사에서 피난처를 찾았다.",
        },
        {
          de: "Die Station liegt unterirdisch.",
          ko: "그 역은 지하에 있다.",
        },
      ],
      derivatives: [
        { word: "unterirdische Stationen", pos: "구", meaning: "지하 역사들" },
        { word: "ein unterirdischer Tunnel", pos: "구", meaning: "지하 터널" },
      ],
    },
    en: {
      headword: "underground",
      meaning: ["unterirdisch", "unter der Erde gelegen"],
      synonyms: ["subterranean", "below ground"],
      examples: [
        {
          en: "Thousands of Londoners sought shelter in the underground stations.",
          de: "Tausende Londoner suchten Schutz in den unterirdischen Stationen.",
        },
        {
          en: "The station is underground.",
          de: "Die Station liegt unterirdisch.",
        },
      ],
      derivatives: [
        { word: "underground station", pos: "구", meaning: "die unterirdische Station" },
        { word: "tunnel", pos: "명", meaning: "der Tunnel" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 3,
    pos: "구",
    de: {
      headword: "dicht gedrängt",
      meaning: "빽빽하게 모인, 서로 바짝 붙어 있는",
      synonyms: ["eng zusammen", "knapp beieinander"],
      examples: [
        {
          de: "Die Menschen stehen dicht gedrängt.",
          ko: "사람들이 빽빽하게 서 있다.",
        },
        {
          de: "Die Fahrgäste sitzen dicht gedrängt in der U-Bahn.",
          ko: "승객들이 지하철 안에 다닥다닥 붙어 앉아 있다.",
        },
      ],
      derivatives: [
        { word: "dicht", pos: "부", meaning: "빽빽하게, 촘촘하게" },
        { word: "drängen", pos: "동", meaning: "밀어붙이다, 밀집시키다" },
        { word: "gedrängt", pos: "형", meaning: "밀집된, 빽빽하게 모인" },
      ],
    },
    en: {
      headword: "closely packed / packed tightly",
      meaning: ["dicht gedrängt", "eng zusammenstehend"],
      synonyms: ["crammed", "jam-packed"],
      examples: [
        {
          en: "The people are standing closely packed.",
          de: "Die Menschen stehen dicht gedrängt.",
        },
        {
          en: "The passengers sit packed tightly in the subway.",
          de: "Die Fahrgäste sitzen dicht gedrängt in der U-Bahn.",
        },
      ],
      derivatives: [
        { word: "packed", pos: "형", meaning: "gedrängt, voll" },
        { word: "crowd together", pos: "동", meaning: "sich drängen" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 4,
    pos: "동",
    de: {
      headword: "ausharren",
      meaning: [
        "버티다, 견디며 머무르다 (힘든 상황에서 오래)",
        "warten보다 어려운 상황을 견딘다는 뉘앙스",
      ],
      synonyms: ["durchhalten", "aushalten"],
      examples: [
        {
          de: "Wir müssen noch zwei Stunden ausharren.",
          ko: "우리는 두 시간 더 버텨야 한다.",
        },
        {
          de: "Die Menschen harrten die ganze Nacht im Keller aus.",
          ko: "사람들은 지하실에서 밤새 버텼다.",
        },
      ],
      derivatives: [
        { word: "harrte aus", pos: "동", meaning: "버텼다 (과거)" },
        { word: "hat ausgeharrt", pos: "동", meaning: "버텼다 (현재완료)" },
      ],
    },
    en: {
      headword: "hold out / endure (in a place)",
      meaning: [
        "ausharren: in einer schwierigen Lage aushalten und bleiben",
        "stärker als bloßes warten",
      ],
      synonyms: ["endure", "stick it out"],
      examples: [
        {
          en: "We have to hold out for two more hours.",
          de: "Wir müssen noch zwei Stunden ausharren.",
        },
        {
          en: "The people held out in the cellar all night.",
          de: "Die Menschen harrten die ganze Nacht im Keller aus.",
        },
      ],
      derivatives: [
        { word: "endure", pos: "동", meaning: "aushalten, ertragen" },
        { word: "hold out", pos: "동", meaning: "durchhalten, ausharren" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 5,
    pos: "명",
    de: {
      headword: "die Anspannung",
      meaning: [
        "긴장, 긴장감, 심리적 압박",
        "Angst(두려움)와 달리 압박·긴장에 초점",
      ],
      antonyms: ["die Entspannung"],
      examples: [
        {
          de: "Die Anspannung steigt.",
          ko: "긴장감이 높아진다.",
        },
        {
          de: "Man spürt die Anspannung im Raum.",
          ko: "방 안에 감도는 긴장감이 느껴진다.",
        },
      ],
      derivatives: [
        { word: "angespannt", pos: "형", meaning: "긴장한, 팽팽한" },
        { word: "sich anspannen", pos: "동", meaning: "긴장하다, 힘을 주다" },
        { word: "die Spannung", pos: "명", meaning: "긴장, 전압, 팽팽함" },
      ],
    },
    en: {
      headword: "tension / strain",
      meaning: [
        "die Anspannung: innere Anspannung, psychischer Druck",
        "anders als Angst: Fokus auf Druck/Spannung",
      ],
      synonyms: ["stress", "pressure"],
      antonyms: ["relaxation"],
      examples: [
        {
          en: "The tension is rising.",
          de: "Die Anspannung steigt.",
        },
        {
          en: "You can feel the tension in the room.",
          de: "Man spürt die Anspannung im Raum.",
        },
      ],
      derivatives: [
        { word: "tense", pos: "형", meaning: "angespannt" },
        { word: "strain", pos: "명", meaning: "die Anspannung, die Belastung" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 6,
    pos: "구",
    de: {
      headword: "ein Zelt aufschlagen",
      meaning: "텐트를 치다, 텐트를 설치하다 (분리동사 aufschlagen)",
      examples: [
        {
          de: "Einige schlagen Zelte auf, um sich einen kleinen Rückzugsraum zu sichern.",
          ko: "일부 사람들은 작은 피신 공간을 확보하기 위해 텐트를 친다.",
        },
        {
          de: "Sie schlugen ihre Zelte auf.",
          ko: "그들은 텐트를 쳤다.",
        },
      ],
      derivatives: [{ word: "das Zelt", pos: "명", meaning: "텐트" }],
    },
    en: {
      headword: "pitch a tent",
      meaning: ["ein Zelt aufschlagen", "ein Zelt aufstellen"],
      examples: [
        {
          en: "Some pitch tents to secure a small retreat space.",
          de: "Einige schlagen Zelte auf, um sich einen kleinen Rückzugsraum zu sichern.",
        },
        {
          en: "They pitched their tents.",
          de: "Sie schlugen ihre Zelte auf.",
        },
      ],
      derivatives: [
        { word: "tent", pos: "명", meaning: "das Zelt" },
        { word: "pitch", pos: "동", meaning: "aufschlagen, aufstellen" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 7,
    pos: "동",
    de: {
      headword: "aufschlagen",
      meaning: [
        "펴다, 펼치다 (책·신문)",
        "(가격을) 올리다; (넘어져) 세게 부딪히다; (달걀을) 깨다",
      ],
      examples: [
        {
          de: "Sie schlägt das Buch auf Seite 20 auf.",
          ko: "그녀는 책을 20쪽으로 펼친다.",
        },
        {
          de: "Er ist gestürzt und mit dem Kopf aufgeschlagen.",
          ko: "그는 넘어져 머리를 세게 부딪혔다.",
        },
      ],
      derivatives: [
        { word: "den Preis aufschlagen", pos: "구", meaning: "가격을 올리다" },
        { word: "Eier aufschlagen", pos: "구", meaning: "달걀을 깨다" },
      ],
    },
    en: {
      headword: "open (a book) / hit / crack (eggs) / mark up (price)",
      meaning: [
        "aufschlagen: Buch aufschlagen; hinfallen und aufschlagen",
        "Preis aufschlagen; Eier aufschlagen",
      ],
      examples: [
        {
          en: "She opens the book to page 20.",
          de: "Sie schlägt das Buch auf Seite 20 auf.",
        },
        {
          en: "He fell and hit his head.",
          de: "Er ist gestürzt und mit dem Kopf aufgeschlagen.",
        },
      ],
      derivatives: [
        { word: "mark up the price", pos: "구", meaning: "den Preis aufschlagen" },
        { word: "crack an egg", pos: "구", meaning: "ein Ei aufschlagen" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 8,
    pos: "구",
    de: {
      headword: "auf eine Idee kommen",
      meaning: "어떤 생각이 떠오르다, 아이디어를 생각해 내다",
      examples: [
        {
          de: "Wie kommst du auf diese Idee?",
          ko: "너는 어떻게 그런 생각을 하게 됐어?",
        },
        {
          de: "Wer ist auf diese Idee gekommen?",
          ko: "누가 이런 생각을 해낸 거야?",
        },
      ],
      derivatives: [{ word: "die Idee", pos: "명", meaning: "생각, 아이디어" }],
    },
    en: {
      headword: "come up with an idea / get the idea",
      meaning: ["auf eine Idee kommen", "sich etwas einfallen lassen"],
      examples: [
        {
          en: "How did you come up with this idea?",
          de: "Wie kommst du auf diese Idee?",
        },
        {
          en: "Who came up with this idea?",
          de: "Wer ist auf diese Idee gekommen?",
        },
      ],
      derivatives: [
        { word: "idea", pos: "명", meaning: "die Idee" },
        { word: "come up with", pos: "동", meaning: "sich ausdenken, auf etwas kommen" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 9,
    pos: "형",
    de: {
      headword: "beklemmend",
      meaning: "마음이 답답하고 무거운; 섬뜩하고 숨 막히는",
      examples: [
        {
          de: "Das ist beklemmend.",
          ko: "그건 마음이 답답하고 무거워.",
        },
        {
          de: "Ist das nicht ein bisschen beklemmend?",
          ko: "그거 조금 섬뜩하고 답답하지 않아?",
        },
      ],
      derivatives: [
        { word: "die Beklemmung", pos: "명", meaning: "압박감, 답답함" },
      ],
    },
    en: {
      headword: "oppressive / unsettling",
      meaning: ["beklemmend", "bedrückend, unheimlich"],
      synonyms: ["stifling", "eerie"],
      examples: [
        {
          en: "That is oppressive.",
          de: "Das ist beklemmend.",
        },
        {
          en: "Isn't that a bit unsettling?",
          de: "Ist das nicht ein bisschen beklemmend?",
        },
      ],
      derivatives: [
        { word: "oppression", pos: "명", meaning: "die Beklemmung, der Druck" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 10,
    pos: "구",
    de: {
      headword: "ohne viel Pomp",
      meaning: "많은 격식이나 화려함 없이, 거창하지 않게",
      synonyms: ["schlicht", "ohne viel Aufhebens"],
      examples: [
        {
          de: "Ich möchte auch eine Seebestattung haben, ohne viel Pomp.",
          ko: "나도 너무 거창하지 않게 해상 장례를 치르고 싶어.",
        },
      ],
      derivatives: [
        { word: "der Pomp", pos: "명", meaning: "화려함, 격식, 장식" },
      ],
    },
    en: {
      headword: "without much pomp / without fuss",
      meaning: ["ohne viel Pomp", "schlicht, ohne großes Aufheben"],
      synonyms: ["simply", "quietly"],
      examples: [
        {
          en: "I would also like a sea burial, without much pomp.",
          de: "Ich möchte auch eine Seebestattung haben, ohne viel Pomp.",
        },
      ],
      derivatives: [
        { word: "pomp", pos: "명", meaning: "der Pomp" },
        { word: "fuss", pos: "명", meaning: "das Aufheben" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 11,
    pos: "명",
    de: {
      headword: "die Seebestattung",
      meaning: "해상 장례, 바다에 유골을 뿌리는 장례",
      examples: [
        {
          de: "Weil ich ohne viel Pomp auch Seebestattung haben möchte.",
          ko: "왜냐하면 나도 거창하지 않게 해상 장례를 치르고 싶기 때문이다.",
        },
        {
          de: "Ich möchte auch eine schlichte Seebestattung.",
          ko: "나도 소박한 해상 장례를 원해.",
        },
      ],
      derivatives: [
        { word: "schlicht", pos: "형", meaning: "소박한, 검소한" },
        { word: "die Bestattung", pos: "명", meaning: "장례, 매장" },
      ],
    },
    en: {
      headword: "sea burial / burial at sea",
      meaning: ["die Seebestattung", "Bestattung auf See"],
      examples: [
        {
          en: "Because I would also like a sea burial without much pomp.",
          de: "Weil ich ohne viel Pomp auch Seebestattung haben möchte.",
        },
        {
          en: "I would also like a simple sea burial.",
          de: "Ich möchte auch eine schlichte Seebestattung.",
        },
      ],
      derivatives: [
        { word: "burial", pos: "명", meaning: "die Bestattung" },
        { word: "simple / plain", pos: "형", meaning: "schlicht" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 12,
    pos: "구",
    de: {
      headword: "wenn es so weit ist",
      meaning: "그때가 되면, 때가 되면",
      examples: [
        {
          de: "Wenn es so weit ist, sage ich dir Bescheid.",
          ko: "때가 되면 너에게 알려줄게.",
        },
      ],
      derivatives: [
        { word: "Bescheid sagen", pos: "구", meaning: "알려 주다, 통보하다" },
      ],
    },
    en: {
      headword: "when the time comes",
      meaning: ["wenn es so weit ist", "wenn der Zeitpunkt da ist"],
      examples: [
        {
          en: "When the time comes, I'll let you know.",
          de: "Wenn es so weit ist, sage ich dir Bescheid.",
        },
      ],
      derivatives: [
        { word: "let someone know", pos: "구", meaning: "Bescheid sagen" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 13,
    pos: "구",
    de: {
      headword: "jemandem zur Seite stehen",
      meaning: "누군가의 곁에서 도와주다, 지지해 주다",
      synonyms: ["unterstützen", "helfen"],
      examples: [
        {
          de: "Ich stehe dir zur Seite.",
          ko: "내가 네 곁에서 도와줄게.",
        },
        {
          de: "Sie steht ihrer Mutter zur Seite.",
          ko: "그녀는 어머니를 곁에서 돕는다.",
        },
      ],
    },
    en: {
      headword: "stand by someone / be there for someone",
      meaning: ["jemandem zur Seite stehen", "jdn. unterstützen"],
      synonyms: ["support", "help"],
      examples: [
        {
          en: "I'll stand by you.",
          de: "Ich stehe dir zur Seite.",
        },
        {
          en: "She stands by her mother.",
          de: "Sie steht ihrer Mutter zur Seite.",
        },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 14,
    pos: "구",
    de: {
      headword: "sich auf etwas einlassen",
      meaning:
        "어떤 제안·상황을 받아들이다, 한번 해 보기로 하다, 관여하기로 하다",
      examples: [
        {
          de: "Wenn du dich darauf einlässt, kann es gut werden.",
          ko: "네가 한번 받아들이고 해 본다면 잘될 수도 있어.",
        },
        {
          de: "Ich lasse mich darauf nicht ein.",
          ko: "나는 그것에 응하지 않을 거야.",
        },
      ],
      derivatives: [
        {
          word: "sich einlassen auf",
          pos: "동",
          meaning: "…에 응하다, 관여하다",
        },
      ],
    },
    en: {
      headword: "go along with something / get involved in",
      meaning: [
        "sich auf etwas einlassen",
        "sich auf einen Vorschlag/eine Situation einlassen",
      ],
      examples: [
        {
          en: "If you go along with it, it might turn out well.",
          de: "Wenn du dich darauf einlässt, kann es gut werden.",
        },
        {
          en: "I won't get involved in that.",
          de: "Ich lasse mich darauf nicht ein.",
        },
      ],
      derivatives: [
        { word: "get involved", pos: "동", meaning: "sich einlassen" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 15,
    pos: "명",
    de: {
      headword: "die Urne",
      meaning: "유골함, 납골함",
      examples: [
        {
          de: "Die Urne wird beigesetzt.",
          ko: "유골함이 안치된다.",
        },
        {
          de: "Die Asche kommt in eine Urne.",
          ko: "유골이 유골함에 담긴다.",
        },
      ],
      derivatives: [
        { word: "die Asche", pos: "명", meaning: "재, 유골" },
        { word: "beisetzen", pos: "동", meaning: "안치하다, 매장하다" },
      ],
    },
    en: {
      headword: "urn",
      meaning: ["die Urne", "Behälter für die Asche"],
      examples: [
        {
          en: "The urn is interred.",
          de: "Die Urne wird beigesetzt.",
        },
        {
          en: "The ashes go into an urn.",
          de: "Die Asche kommt in eine Urne.",
        },
      ],
      derivatives: [
        { word: "ashes", pos: "명", meaning: "die Asche" },
        { word: "inter / bury", pos: "동", meaning: "beisetzen" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 16,
    pos: "구",
    de: {
      headword: "sich von etwas unterscheiden",
      meaning: "sich unterscheiden von + 3격: ~와 다르다",
      examples: [
        {
          de: "Das unterscheidet sich von meinem Leben.",
          ko: "그것은 내 삶과 다르다.",
        },
        {
          de: "Die beiden Städte unterscheiden sich voneinander.",
          ko: "두 도시는 서로 다르다.",
        },
      ],
      derivatives: [
        { word: "unterscheiden", pos: "동", meaning: "구별하다, 다르다" },
        { word: "unterschied", pos: "동", meaning: "달랐다 (과거형)" },
        { word: "der Unterschied", pos: "명", meaning: "차이, 차이점" },
      ],
    },
    en: {
      headword: "differ from / be different from",
      meaning: ["sich von etwas unterscheiden", "sich unterscheiden von + Dat."],
      examples: [
        {
          en: "That differs from my life.",
          de: "Das unterscheidet sich von meinem Leben.",
        },
        {
          en: "The two cities differ from each other.",
          de: "Die beiden Städte unterscheiden sich voneinander.",
        },
      ],
      derivatives: [
        { word: "difference", pos: "명", meaning: "der Unterschied" },
        { word: "distinguish", pos: "동", meaning: "unterscheiden" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 17,
    pos: "형",
    de: {
      headword: "anhaltend",
      meaning: [
        "계속되는, 지속되는 (한 번이 아니라 이어지는)",
        "정관사 뒤: die anhaltenden Angriffe (-en 어미)",
      ],
      examples: [
        {
          de: "die anhaltenden Angriffe Russlands",
          ko: "러시아의 계속되는 공격들",
        },
        {
          de: "Es gibt anhaltenden Regen und anhaltende Probleme.",
          ko: "계속되는 비와 지속되는 문제들이 있다.",
        },
      ],
      derivatives: [
        { word: "anhaltende Angriffe", pos: "구", meaning: "계속되는 공격들" },
        { word: "anhaltende Schmerzen", pos: "구", meaning: "지속되는 통증" },
        { word: "anhalten", pos: "동", meaning: "계속되다, 멈추다" },
      ],
    },
    en: {
      headword: "ongoing / persistent / continuous",
      meaning: ["anhaltend", "dauernd, fortgesetzt"],
      synonyms: ["lasting", "continued"],
      examples: [
        {
          en: "Russia's ongoing attacks",
          de: "die anhaltenden Angriffe Russlands",
        },
        {
          en: "There is continuous rain and ongoing problems.",
          de: "Es gibt anhaltenden Regen und anhaltende Probleme.",
        },
      ],
      derivatives: [
        { word: "persistent pain", pos: "구", meaning: "anhaltende Schmerzen" },
        { word: "persist", pos: "동", meaning: "anhalten, fortbestehen" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 18,
    pos: "구",
    de: {
      headword: "Der Gaumen juckt.",
      meaning: "입천장이 가렵다 (알레르기·과민 반응 등)",
      examples: [
        {
          de: "Der Gaumen juckt.",
          ko: "입천장이 가렵다.",
        },
        {
          de: "Nach dem Essen juckt mir der Gaumen.",
          ko: "먹고 나서 입천장이 가렵다.",
        },
      ],
      derivatives: [
        { word: "der Gaumen", pos: "명", meaning: "입천장" },
        { word: "jucken", pos: "동", meaning: "가렵다" },
      ],
    },
    en: {
      headword: "My palate is itchy. / The palate itches.",
      meaning: ["Der Gaumen juckt.", "Jucken am Gaumen (z. B. Allergie)"],
      examples: [
        {
          en: "My palate is itchy.",
          de: "Der Gaumen juckt.",
        },
        {
          en: "After eating, my palate itches.",
          de: "Nach dem Essen juckt mir der Gaumen.",
        },
      ],
      derivatives: [
        { word: "palate", pos: "명", meaning: "der Gaumen" },
        { word: "itch", pos: "동", meaning: "jucken" },
      ],
    },
  }),
  makePair({
    day: DAY,
    slot: 19,
    pos: "구",
    de: {
      headword: "Der Hals schwillt an.",
      meaning: "목이 붓다 (분리동사 anschwellen)",
      examples: [
        {
          de: "Der Hals schwillt an.",
          ko: "목이 붓는다.",
        },
        {
          de: "Mir ist der Hals angeschwollen.",
          ko: "목이 부었다.",
        },
      ],
      derivatives: [
        { word: "der Hals", pos: "명", meaning: "목" },
        { word: "anschwellen", pos: "동", meaning: "붓다, 부어오르다" },
      ],
    },
    en: {
      headword: "My throat is swelling. / The throat swells.",
      meaning: ["Der Hals schwillt an.", "anschwellen (trennbar)"],
      examples: [
        {
          en: "My throat is swelling.",
          de: "Der Hals schwillt an.",
        },
        {
          en: "My throat is swollen.",
          de: "Mir ist der Hals angeschwollen.",
        },
      ],
      derivatives: [
        { word: "throat", pos: "명", meaning: "der Hals" },
        { word: "swell / swell up", pos: "동", meaning: "anschwellen" },
      ],
    },
  }),
];

const DAY2 = 2;
const DATE2 = "2026-10-24";

/** DAY 02 pairs */
const day02Pairs = [
  makePair({
    day: DAY2,
    slot: 0,
    pos: "동",
    de: {
      headword: "verleugnen",
      meaning: [
        "부인하다, 부정하다; (사람·관계를) 모른 척하다, 배신하다",
      ],
      synonyms: ["leugnen", "abweisen"],
      examples: [
        {
          de: "Ich wurde verleugnet.",
          ko: "나는 부인당했다. / 모른 척당했다.",
        },
        {
          de: "Er hat mich vor seinen Freunden verleugnet.",
          ko: "그는 친구들 앞에서 나를 모른 척했다.",
        },
      ],
      derivatives: [
        { word: "die Verleugnung", pos: "명", meaning: "부인, 부정, 배신" },
        { word: "leugnen", pos: "동", meaning: "부인하다, 부정하다" },
      ],
    },
    en: {
      headword: "deny / disown / renounce",
      meaning: [
        "verleugnen: abstreiten; jdn. verleugnen = sich von jdm. distanzieren",
      ],
      synonyms: ["disown", "repudiate"],
      examples: [
        {
          en: "I was denied. / I was disowned.",
          de: "Ich wurde verleugnet.",
        },
        {
          en: "He disowned me in front of his friends.",
          de: "Er hat mich vor seinen Freunden verleugnet.",
        },
      ],
      derivatives: [
        { word: "denial", pos: "명", meaning: "die Verleugnung, das Leugnen" },
        { word: "disown", pos: "동", meaning: "verleugnen, sich lossagen von" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 1,
    pos: "구",
    de: {
      headword: "im Weg stehen",
      meaning: [
        "가로막다, 방해가 되다",
        "jemandem / etwas im Weg stehen: …을 가로막다",
      ],
      synonyms: ["hindern", "im Wege sein"],
      examples: [
        {
          de: "Nichts steht uns mehr im Weg.",
          ko: "이제 우리를 가로막는 것은 없다.",
        },
        {
          de: "Die Angst steht ihm im Weg.",
          ko: "두려움이 그를 가로막고 있다.",
        },
      ],
      derivatives: [
        { word: "der Weg", pos: "명", meaning: "길, 길목" },
        { word: "aus dem Weg gehen", pos: "구", meaning: "피하다, 비키다" },
      ],
    },
    en: {
      headword: "stand in the way (of)",
      meaning: [
        "im Weg stehen",
        "jemandem / etwas im Weg stehen = im Wege sein",
      ],
      synonyms: ["block", "hinder"],
      examples: [
        {
          en: "Nothing stands in our way anymore.",
          de: "Nichts steht uns mehr im Weg.",
        },
        {
          en: "Fear is standing in his way.",
          de: "Die Angst steht ihm im Weg.",
        },
      ],
      derivatives: [
        { word: "way", pos: "명", meaning: "der Weg" },
        { word: "get out of the way", pos: "구", meaning: "aus dem Weg gehen" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 2,
    pos: "동",
    de: {
      headword: "anheuern",
      meaning: ["(사람·선원 등을) 고용하다, 채용하다"],
      synonyms: ["engagieren", "einstellen"],
      examples: [
        {
          de: "Sie haben mich angeheuert / engagiert.",
          ko: "나를 고용·기용했다.",
        },
        {
          de: "Die Firma hat neue Leute angeheuert.",
          ko: "그 회사가 새 사람들을 채용했다.",
        },
      ],
      derivatives: [
        { word: "angeheuert", pos: "동", meaning: "고용했다 (Partizip II)" },
        {
          word: "sich engagieren",
          pos: "동",
          meaning: "사회·정치 등에 적극 참여하다 (anheuern과 다른 뜻)",
        },
      ],
    },
    en: {
      headword: "hire / take on",
      meaning: ["anheuern: jdn. einstellen"],
      synonyms: ["employ", "engage"],
      examples: [
        {
          en: "They hired / engaged me.",
          de: "Sie haben mich angeheuert / engagiert.",
        },
        {
          en: "The company hired new people.",
          de: "Die Firma hat neue Leute angeheuert.",
        },
      ],
      derivatives: [
        { word: "hire", pos: "동", meaning: "anheuern, einstellen" },
        {
          word: "get involved / commit oneself",
          pos: "동",
          meaning: "sich engagieren (sozial/politisch — anderer Sinn)",
        },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 3,
    pos: "부",
    de: {
      headword: "ausgerechnet",
      meaning: [
        "하필, 하필이면, 공교롭게도 (부사 · 일상에서 가장 흔함)",
        "참고: ausrechnen의 과거분사 — 계산된, 계산했다",
      ],
      synonyms: ["gerade", "ironischerweise"],
      examples: [
        {
          de: "Der Schlüssel zur Weltherrschaft ist ausgerechnet ein Schlüssel.",
          ko: "세계 지배의 열쇠가 하필 열쇠이다.",
        },
        {
          de: "Ausgerechnet heute habe ich meinen Ausweis vergessen.",
          ko: "하필 오늘 신분증을 잊어버렸다.",
        },
      ],
      derivatives: [
        {
          word: "ausrechnen",
          pos: "동",
          meaning: "계산하다 (예: Die Kosten sind ausgerechnet.)",
        },
      ],
    },
    en: {
      headword: "of all things / of all people / wouldn't you know",
      meaning: [
        "ausgerechnet (Adv.): of all things — betont das Unerwartete",
        "auch zu ausrechnen: calculated",
      ],
      synonyms: ["ironically", "of all places"],
      examples: [
        {
          en: "The key to world domination is, of all things, a key.",
          de: "Der Schlüssel zur Weltherrschaft ist ausgerechnet ein Schlüssel.",
        },
        {
          en: "Of all days, I forgot my ID today.",
          de: "Ausgerechnet heute habe ich meinen Ausweis vergessen.",
        },
      ],
      derivatives: [
        { word: "calculate", pos: "동", meaning: "ausrechnen" },
        { word: "of all things", pos: "구", meaning: "ausgerechnet (Adv.)" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 4,
    pos: "구",
    de: {
      headword: "zur Sache kommen",
      meaning: "본론으로 들어가다, 요점으로 넘어가다",
      synonyms: ["zum Punkt kommen"],
      examples: [
        {
          de: "Kommen wir zur Sache, wenn’s recht ist.",
          ko: "괜찮으시다면, 본론으로 들어가죠.",
        },
      ],
      derivatives: [
        { word: "die Sache", pos: "명", meaning: "일, 문제, 주제" },
        { word: "zur Sache", pos: "구", meaning: "본론으로, 주제에" },
      ],
    },
    en: {
      headword: "get down to business / come to the point",
      meaning: ["zur Sache kommen", "zum Punkt kommen"],
      synonyms: ["cut to the chase"],
      examples: [
        {
          en: "Let's get down to business, if that's all right.",
          de: "Kommen wir zur Sache, wenn’s recht ist.",
        },
      ],
      derivatives: [
        { word: "matter / business", pos: "명", meaning: "die Sache" },
        { word: "to the point", pos: "구", meaning: "zur Sache" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 5,
    pos: "구",
    de: {
      headword: "wenn’s recht ist",
      meaning: [
        "괜찮으시다면, 실례가 안 된다면",
        "wenn es recht ist 의 구어 축약 — 상대 동의를 구하는 완충 표현",
      ],
      synonyms: ["wenn es Ihnen recht ist", "falls Sie nichts dagegen haben"],
      examples: [
        {
          de: "Ich gehe schon mal vor, wenn’s recht ist.",
          ko: "괜찮으시다면, 저 먼저 가 볼게요.",
        },
      ],
      derivatives: [
        { word: "wenn es recht ist", pos: "구", meaning: "정식 표기 (축약 전)" },
        { word: "recht sein", pos: "동", meaning: "괜찮다, 마음에 들다" },
      ],
    },
    en: {
      headword: "if that's all right / if you don't mind",
      meaning: [
        "wenn’s recht ist (= wenn es recht ist)",
        "höfliche Absicherung",
      ],
      synonyms: ["if that's okay with you"],
      examples: [
        {
          en: "I'll go ahead, if you don't mind.",
          de: "Ich gehe schon mal vor, wenn’s recht ist.",
        },
      ],
      derivatives: [
        { word: "if that's all right", pos: "구", meaning: "wenn’s recht ist" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 6,
    pos: "구",
    de: {
      headword: "einen Vertrag aufsetzen",
      meaning: "계약서를 작성하다, 계약서 초안을 만들다",
      synonyms: ["einen Vertrag erstellen", "einen Vertrag ausarbeiten"],
      examples: [
        {
          de: "Können Sie den Vertrag aufsetzen?",
          ko: "계약서 작성해 주시겠어요?",
        },
        {
          de: "Der Anwalt setzt den Vertrag auf.",
          ko: "변호사가 계약서를 작성한다.",
        },
      ],
      derivatives: [
        { word: "der Vertrag", pos: "명", meaning: "계약, 계약서" },
        { word: "aufsetzen", pos: "동", meaning: "(문서 등을) 작성하다" },
      ],
    },
    en: {
      headword: "draw up a contract",
      meaning: ["einen Vertrag aufsetzen", "einen Vertragsentwurf erstellen"],
      synonyms: ["draft a contract"],
      examples: [
        {
          en: "Can you draw up the contract?",
          de: "Können Sie den Vertrag aufsetzen?",
        },
        {
          en: "The lawyer is drawing up the contract.",
          de: "Der Anwalt setzt den Vertrag auf.",
        },
      ],
      derivatives: [
        { word: "contract", pos: "명", meaning: "der Vertrag" },
        { word: "draw up / draft", pos: "동", meaning: "aufsetzen" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 7,
    pos: "부",
    de: {
      headword: "offenbar",
      meaning: [
        "아무래도 ~인 것 같다, 보아하니 (추측)",
        "분명히, 명백히",
      ],
      synonyms: ["anscheinend", "offensichtlich"],
      examples: [
        {
          de: "Er ist offenbar krank.",
          ko: "아무래도 아픈 것 같다.",
        },
        {
          de: "Das ist offenbar falsch.",
          ko: "그건 분명히 틀렸다.",
        },
      ],
      derivatives: [
        { word: "offensichtlich", pos: "형", meaning: "명백한, 분명한" },
      ],
    },
    en: {
      headword: "apparently / evidently / clearly",
      meaning: [
        "offenbar: anscheinend / offensichtlich",
        "vermutend oder klar feststellend",
      ],
      synonyms: ["seemingly", "obviously"],
      examples: [
        {
          en: "He's apparently ill.",
          de: "Er ist offenbar krank.",
        },
        {
          en: "That's clearly wrong.",
          de: "Das ist offenbar falsch.",
        },
      ],
      derivatives: [
        { word: "obvious", pos: "형", meaning: "offensichtlich" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 8,
    pos: "동",
    de: {
      headword: "stiften",
      meaning: [
        "기부하다; (재단·상 등을) 설립하다",
        "(상태·분위기 등을) 일으키다, 만들다 — Unruhe/Frieden stiften",
      ],
      synonyms: ["spenden", "gründen"],
      examples: [
        {
          de: "Wenn man annimmt, dass 30 Prozent gar nicht stiften …",
          ko: "30%는 아예 기부하지 않는다고 가정하면 …",
        },
        {
          de: "Er hat eine Stiftung gestiftet.",
          ko: "그는 재단을 설립했다.",
        },
      ],
      derivatives: [
        { word: "die Stiftung", pos: "명", meaning: "재단, 기부" },
        { word: "Unruhe stiften", pos: "구", meaning: "소란을 일으키다" },
      ],
    },
    en: {
      headword: "donate / endow / found; cause (trouble)",
      meaning: [
        "stiften: spenden, eine Stiftung gründen",
        "auch: Unruhe/Frieden stiften",
      ],
      synonyms: ["donate", "establish"],
      examples: [
        {
          en: "If one assumes that 30 percent don't donate at all …",
          de: "Wenn man annimmt, dass 30 Prozent gar nicht stiften …",
        },
        {
          en: "He endowed / founded a foundation.",
          de: "Er hat eine Stiftung gestiftet.",
        },
      ],
      derivatives: [
        { word: "foundation", pos: "명", meaning: "die Stiftung" },
        { word: "cause unrest", pos: "구", meaning: "Unruhe stiften" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 9,
    pos: "부",
    de: {
      headword: "weitaus",
      meaning: "훨씬, 단연히 (비교급 앞에서 정도를 강하게 함)",
      synonyms: ["viel", "bei Weitem"],
      examples: [
        {
          de: "… und die meisten weitaus weniger geben, als sie vorher ansagen,",
          ko: "… 그리고 대부분은 미리 말한 것보다 훨씬 적게 낸다,",
        },
        {
          de: "Das ist weitaus besser als erwartet.",
          ko: "그건 예상보다 훨씬 낫다.",
        },
      ],
      derivatives: [
        {
          word: "ansagen",
          pos: "동",
          meaning: "미리 말하다, 공언하다, 예고하다",
        },
        { word: "weitaus mehr / weniger", pos: "구", meaning: "훨씬 더 / 훨씬 덜" },
      ],
    },
    en: {
      headword: "by far / far (more/less)",
      meaning: [
        "weitaus: verstärkt einen Komparativ",
        "weitaus weniger = far less",
      ],
      synonyms: ["far", "much"],
      examples: [
        {
          en: "… and most give far less than they previously announce,",
          de: "… und die meisten weitaus weniger geben, als sie vorher ansagen,",
        },
        {
          en: "That's far better than expected.",
          de: "Das ist weitaus besser als erwartet.",
        },
      ],
      derivatives: [
        {
          word: "announce / declare beforehand",
          pos: "동",
          meaning: "ansagen",
        },
        { word: "far less / far more", pos: "구", meaning: "weitaus weniger / mehr" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 10,
    pos: "구",
    de: {
      headword: "die Zeit anhalten",
      meaning: "시간을 멈추다",
      examples: [
        {
          de: "Dumm, dass man die Zeit nicht anhalten kann.",
          ko: "시간을 멈출 수 없다니, 바보 같지.",
        },
        {
          de: "Ich wünschte, ich könnte die Zeit anhalten.",
          ko: "시간을 멈출 수 있으면 좋겠어.",
        },
      ],
      derivatives: [
        {
          word: "anhalten",
          pos: "동",
          meaning: "멈추다; 세우다; 계속되다 (단독 뜻은 다양)",
        },
      ],
    },
    en: {
      headword: "stop time / freeze time",
      meaning: ["die Zeit anhalten"],
      examples: [
        {
          en: "It's dumb that you can't stop time.",
          de: "Dumm, dass man die Zeit nicht anhalten kann.",
        },
        {
          en: "I wish I could stop time.",
          de: "Ich wünschte, ich könnte die Zeit anhalten.",
        },
      ],
      derivatives: [
        { word: "stop / halt", pos: "동", meaning: "anhalten" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 11,
    pos: "구",
    de: {
      headword: "Ein Jammer ist das.",
      meaning: [
        "정말 안타까워. / 참 유감이야.",
        "일상에서는 Schade. 가 더 흔함 — 한탄·문장형 표현",
      ],
      synonyms: ["Es ist ein Jammer.", "Das ist schade."],
      examples: [
        {
          de: "Ein Jammer ist das.",
          ko: "정말 안타까워. / 참 유감이야.",
        },
        {
          de: "Es ist ein Jammer, dass er nicht kommen kann.",
          ko: "그가 올 수 없다니 참 안타깝다.",
        },
      ],
      derivatives: [
        { word: "der Jammer", pos: "명", meaning: "안타까움, 한탄" },
        { word: "schade", pos: "형", meaning: "안타까운 (일상 표현: Schade.)" },
      ],
    },
    en: {
      headword: "What a pity. / That's a shame.",
      meaning: [
        "Ein Jammer ist das. / Es ist ein Jammer.",
        "im Alltag oft: Schade.",
      ],
      synonyms: ["What a shame.", "Too bad."],
      examples: [
        {
          en: "What a pity. / That's a shame.",
          de: "Ein Jammer ist das.",
        },
        {
          en: "It's a pity that he can't come.",
          de: "Es ist ein Jammer, dass er nicht kommen kann.",
        },
      ],
      derivatives: [
        { word: "pity / shame", pos: "명", meaning: "der Jammer" },
        { word: "too bad / pity", pos: "구", meaning: "schade" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 12,
    pos: "동",
    de: {
      headword: "jemanden versetzen",
      meaning: [
        "(약속을) 바람맞히다, 나타나 주지 않다",
        "다른 뜻: 전근시키다, 옮기다 — 여기선 약속 맥락",
      ],
      synonyms: ["jemanden stehen lassen", "nicht erscheinen"],
      examples: [
        {
          de: "Nein. Man hat mich versetzt.",
          ko: "아니. 나를 바람맞혔어.",
        },
        {
          de: "Sie hat mich gestern Abend versetzt.",
          ko: "그녀가 어제 저녁 나를 바람맞혔다.",
        },
      ],
      derivatives: [
        { word: "die Versetzung", pos: "명", meaning: "전근; (학교) 진급" },
      ],
    },
    en: {
      headword: "stand someone up",
      meaning: [
        "jemanden versetzen (Termin)",
        "auch: versetzen = transfer (Job)",
      ],
      synonyms: ["blow someone off"],
      examples: [
        {
          en: "No. They stood me up.",
          de: "Nein. Man hat mich versetzt.",
        },
        {
          en: "She stood me up last night.",
          de: "Sie hat mich gestern Abend versetzt.",
        },
      ],
      derivatives: [
        { word: "transfer / relocation", pos: "명", meaning: "die Versetzung" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 13,
    pos: "구",
    de: {
      headword: "den Philanthropen spielen",
      meaning: "자선가 행세하다, 자선가인 척하다",
      examples: [
        {
          de: "Reiche spielen gern den Philanthropen.",
          ko: "부자들은 자선가 행세하기를 좋아한다.",
        },
        {
          de: "Aber wenn’s um den Scheck geht, sind sie nicht mehr da.",
          ko: "그런데 수표(돈) 얘기가 되면, 그들은 더 이상 없다.",
        },
      ],
      derivatives: [
        { word: "der Philanthrop", pos: "명", meaning: "자선가, 박애주의자" },
        {
          word: "wenn es um etwas geht",
          pos: "구",
          meaning: "…가 문제/핵심일 때",
        },
      ],
    },
    en: {
      headword: "play the philanthropist",
      meaning: ["den Philanthropen spielen", "sich als Wohltäter geben"],
      examples: [
        {
          en: "Rich people like to play the philanthropist.",
          de: "Reiche spielen gern den Philanthropen.",
        },
        {
          en: "But when it comes to the check, they're gone.",
          de: "Aber wenn’s um den Scheck geht, sind sie nicht mehr da.",
        },
      ],
      derivatives: [
        { word: "philanthropist", pos: "명", meaning: "der Philanthrop" },
        {
          word: "when it comes to …",
          pos: "구",
          meaning: "wenn es um … geht",
        },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 14,
    pos: "구",
    de: {
      headword: "wenn es um etwas geht",
      meaning: "…가 문제일 때, …에 관한 일이면, …가 핵심이면",
      synonyms: ["wenn’s um etwas geht"],
      examples: [
        {
          de: "Aber wenn’s um den Scheck geht, sind sie nicht mehr da.",
          ko: "그런데 수표(돈) 얘기가 되면, 그들은 더 이상 없다.",
        },
        {
          de: "Wenn es um Geld geht, wird er ernst.",
          ko: "돈 얘기가 되면 그는 진지해진다.",
        },
      ],
      derivatives: [
        { word: "der Scheck", pos: "명", meaning: "수표 (여기선 실제 돈·기부금)" },
      ],
    },
    en: {
      headword: "when it comes to something",
      meaning: ["wenn es um etwas geht", "wenn’s um etwas geht"],
      examples: [
        {
          en: "But when it comes to the check, they're gone.",
          de: "Aber wenn’s um den Scheck geht, sind sie nicht mehr da.",
        },
        {
          en: "When it comes to money, he gets serious.",
          de: "Wenn es um Geld geht, wird er ernst.",
        },
      ],
      derivatives: [
        { word: "check / cheque", pos: "명", meaning: "der Scheck" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 15,
    pos: "동",
    de: {
      headword: "improvisieren",
      meaning: "즉흥으로 하다, 즉석에서 해내다",
      examples: [
        {
          de: "Das kann man nicht improvisieren.",
          ko: "그건 즉흥으로 할 수 없다.",
        },
        {
          de: "Wir müssen improvisieren.",
          ko: "우리는 즉흥으로 해야 한다.",
        },
      ],
      derivatives: [
        { word: "die Improvisation", pos: "명", meaning: "즉흥, 즉흥 연주/연기" },
      ],
    },
    en: {
      headword: "improvise",
      meaning: ["improvisieren"],
      examples: [
        {
          en: "You can't improvise that.",
          de: "Das kann man nicht improvisieren.",
        },
        {
          en: "We'll have to improvise.",
          de: "Wir müssen improvisieren.",
        },
      ],
      derivatives: [
        { word: "improvisation", pos: "명", meaning: "die Improvisation" },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 16,
    pos: "명",
    de: {
      headword: "die Provision",
      meaning: "(판매·중개) 수수료, 커미션",
      synonyms: ["die Kommission"],
      examples: [
        {
          de: "Er bekommt eine Provision für jeden Verkauf.",
          ko: "그는 판매마다 수수료를 받는다.",
        },
        {
          de: "Die Provision beträgt zehn Prozent.",
          ko: "수수료는 10%이다.",
        },
      ],
      derivatives: [
        {
          word: "provisorisch",
          pos: "형",
          meaning: "임시의 (뜻은 다름 — 헷갈리지 말 것)",
        },
      ],
    },
    en: {
      headword: "commission",
      meaning: ["die Provision", "Vermittlungsgebühr"],
      synonyms: ["fee", "cut"],
      examples: [
        {
          en: "He gets a commission on every sale.",
          de: "Er bekommt eine Provision für jeden Verkauf.",
        },
        {
          en: "The commission is ten percent.",
          de: "Die Provision beträgt zehn Prozent.",
        },
      ],
      derivatives: [
        {
          word: "provisional",
          pos: "형",
          meaning: "provisorisch (anderer Sinn)",
        },
      ],
    },
  }),
];

const DAY3 = 3;
const DATE3 = "2026-10-25";

/** DAY 03 — Agile/실무 독일어 */
const day03Pairs = [
  makePair({
    day: DAY3,
    slot: 0,
    pos: "구",
    de: {
      headword: "sich auf etwas erstrecken",
      meaning: "~에까지 미치다, ~까지 확장되다, ~에 걸쳐 있다 / 적용되다",
      examples: [
        {
          de: "Diese Praktiken erstrecken sich auch auf verschiedene Aspekte ihrer Geschäftstätigkeit.",
          ko: "이러한 실천 방법들은 기업 활동의 다양한 측면에도 적용된다.",
        },
        {
          de: "Das Projekt erstreckt sich über drei Jahre.",
          ko: "그 프로젝트는 3년에 걸쳐 있다.",
        },
      ],
      derivatives: [
        { word: "sich erstrecken", pos: "동", meaning: "뻗다, 미치다, 걸치다" },
      ],
    },
    en: {
      headword: "extend to / cover / span",
      meaning: ["sich auf etwas erstrecken"],
      examples: [
        {
          en: "These practices also extend to various aspects of their business.",
          de: "Diese Praktiken erstrecken sich auch auf verschiedene Aspekte ihrer Geschäftstätigkeit.",
        },
        {
          en: "The project spans three years.",
          de: "Das Projekt erstreckt sich über drei Jahre.",
        },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 1,
    pos: "동",
    de: {
      headword: "aufgliedern",
      meaning: "나누다, 세분화하다 (aufgegliedert werden = 세분화되다)",
      synonyms: ["unterteilen", "aufteilen"],
      examples: [
        {
          de: "Komplexe Projekte werden in kleinere Teilabschnitte aufgegliedert.",
          ko: "복잡한 프로젝트가 더 작은 단계들로 세분화된다.",
        },
        {
          de: "Wir gliedern das Thema in drei Teile auf.",
          ko: "우리는 주제를 세 부분으로 나눈다.",
        },
      ],
      derivatives: [
        { word: "die Aufgliederung", pos: "명", meaning: "세분화, 구분" },
      ],
    },
    en: {
      headword: "break down / subdivide",
      meaning: ["aufgliedern", "aufgegliedert werden"],
      examples: [
        {
          en: "Complex projects are broken down into smaller sections.",
          de: "Komplexe Projekte werden in kleinere Teilabschnitte aufgegliedert.",
        },
        {
          en: "We break the topic down into three parts.",
          de: "Wir gliedern das Thema in drei Teile auf.",
        },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 2,
    pos: "동",
    de: {
      headword: "vorankommen",
      meaning: [
        "진전되다, 앞으로 나아가다, 발전하다",
        "Wie kommst du voran? / mit etwas vorankommen",
      ],
      synonyms: ["Fortschritte machen"],
      examples: [
        {
          de: "Agile bedeutet, schnell voranzukommen.",
          ko: "Agile은 빠르게 진전하는 것을 의미한다.",
        },
        {
          de: "Wie kommst du mit dem Projekt voran? — Ich komme gut voran.",
          ko: "프로젝트는 어떻게 돼 가? — 잘 진행되고 있어.",
        },
      ],
      derivatives: [
        { word: "mit etwas vorankommen", pos: "구", meaning: "…이 잘 진행되다" },
        { word: "Fortschritte machen", pos: "구", meaning: "진전을 이루다" },
      ],
    },
    en: {
      headword: "make progress / get ahead",
      meaning: ["vorankommen", "Wie kommst du voran?"],
      synonyms: ["make progress"],
      examples: [
        {
          en: "Agile means making progress quickly.",
          de: "Agile bedeutet, schnell voranzukommen.",
        },
        {
          en: "How are you getting on with the project? — I'm making good progress.",
          de: "Wie kommst du mit dem Projekt voran? — Ich komme gut voran.",
        },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 3,
    pos: "명",
    de: {
      headword: "der Leitfaden",
      meaning: "가이드, 안내서, 지침서",
      synonyms: ["der Guide", "die Anleitung"],
      examples: [
        {
          de: "Dieser Leitfaden stellt die neun besten Optionen vor.",
          ko: "이 가이드는 9가지 최고의 선택지를 소개한다.",
        },
        {
          de: "Im Leitfaden finden Sie alle wichtigen Schritte.",
          ko: "안내서에서 모든 중요한 단계를 찾을 수 있다.",
        },
      ],
    },
    en: {
      headword: "guide / guidebook / guideline",
      meaning: ["der Leitfaden"],
      examples: [
        {
          en: "This guide presents the nine best options.",
          de: "Dieser Leitfaden stellt die neun besten Optionen vor.",
        },
        {
          en: "You'll find all the key steps in the guide.",
          de: "Im Leitfaden finden Sie alle wichtigen Schritte.",
        },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 4,
    pos: "구",
    de: {
      headword: "fundierte Entscheidung",
      meaning: "충분한 근거에 바탕을 둔 결정, 신중하고 합리적인 결정",
      examples: [
        {
          de: "die nötigen Informationen für eine fundierte Entscheidung",
          ko: "합리적인 결정을 내리기 위한 필요한 정보",
        },
        {
          de: "Wir brauchen mehr Daten für eine fundierte Entscheidung.",
          ko: "근거 있는 결정을 위해 데이터가 더 필요하다.",
        },
      ],
      derivatives: [
        { word: "fundiert", pos: "형", meaning: "근거가 충분한, 탄탄한" },
        { word: "die Entscheidung", pos: "명", meaning: "결정" },
      ],
    },
    en: {
      headword: "informed / well-founded decision",
      meaning: ["fundierte Entscheidung"],
      examples: [
        {
          en: "the information needed for an informed decision",
          de: "die nötigen Informationen für eine fundierte Entscheidung",
        },
        {
          en: "We need more data for a well-founded decision.",
          de: "Wir brauchen mehr Daten für eine fundierte Entscheidung.",
        },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 5,
    pos: "구",
    de: {
      headword: "den Wert von etwas erkennen",
      meaning: "~의 가치를 알아보다, ~의 중요성을 인식하다",
      examples: [
        {
          de: "Viele Unternehmen haben den Wert von Agile-Projektmanagementpraktiken erkannt.",
          ko: "많은 기업들이 애자일 프로젝트 관리 방법의 가치를 인식했다.",
        },
        {
          de: "Sie hat den Wert guter Bildung erkannt.",
          ko: "그녀는 좋은 교육의 가치를 깨달았다.",
        },
      ],
      derivatives: [
        { word: "der Wert", pos: "명", meaning: "가치" },
        { word: "erkennen", pos: "동", meaning: "인식하다, 알아보다" },
      ],
    },
    en: {
      headword: "recognize the value of something",
      meaning: ["den Wert von etwas erkennen"],
      examples: [
        {
          en: "Many companies have recognized the value of agile project management practices.",
          de: "Viele Unternehmen haben den Wert von Agile-Projektmanagementpraktiken erkannt.",
        },
        {
          en: "She recognized the value of a good education.",
          de: "Sie hat den Wert guter Bildung erkannt.",
        },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 6,
    pos: "동",
    de: {
      headword: "evaluieren",
      meaning: "평가하다, 검토하다, 분석하다",
      synonyms: ["bewerten", "prüfen"],
      examples: [
        {
          de: "Wir müssen die Ergebnisse evaluieren.",
          ko: "우리는 결과를 평가해야 한다.",
        },
        {
          de: "Das Unternehmen evaluiert verschiedene Softwarelösungen.",
          ko: "그 회사는 다양한 소프트웨어 솔루션을 평가하고 있다.",
        },
      ],
      derivatives: [
        { word: "die Evaluierung", pos: "명", meaning: "평가" },
      ],
    },
    en: {
      headword: "evaluate",
      meaning: ["evaluieren", "bewerten"],
      examples: [
        {
          en: "We have to evaluate the results.",
          de: "Wir müssen die Ergebnisse evaluieren.",
        },
        {
          en: "The company is evaluating various software solutions.",
          de: "Das Unternehmen evaluiert verschiedene Softwarelösungen.",
        },
      ],
      derivatives: [
        { word: "evaluation", pos: "명", meaning: "die Evaluierung" },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 7,
    pos: "구",
    de: {
      headword: "einer Anforderung gerecht werden",
      meaning: "요구사항을 충족하다, 요구에 부응하다",
      synonyms: ["eine Anforderung erfüllen"],
      examples: [
        {
          de: "Die Software wird den Anforderungen der Kunden gerecht.",
          ko: "그 소프트웨어는 고객의 요구사항을 충족한다.",
        },
        {
          de: "Das Produkt wird den Erwartungen der Nutzer gerecht.",
          ko: "이 제품은 사용자들의 기대에 부응한다.",
        },
      ],
      derivatives: [
        { word: "die Anforderung", pos: "명", meaning: "요구사항, 요구조건" },
        {
          word: "den Erwartungen gerecht werden",
          pos: "구",
          meaning: "기대에 부응하다",
        },
        {
          word: "den Bedürfnissen gerecht werden",
          pos: "구",
          meaning: "필요를 충족하다",
        },
      ],
    },
    en: {
      headword: "meet a requirement / live up to",
      meaning: [
        "einer Anforderung gerecht werden",
        "den Erwartungen gerecht werden",
      ],
      examples: [
        {
          en: "The software meets the customers' requirements.",
          de: "Die Software wird den Anforderungen der Kunden gerecht.",
        },
        {
          en: "The product lives up to users' expectations.",
          de: "Das Produkt wird den Erwartungen der Nutzer gerecht.",
        },
      ],
      derivatives: [
        { word: "requirement", pos: "명", meaning: "die Anforderung" },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 8,
    pos: "구",
    de: {
      headword: "im großen Maßstab",
      meaning: "대규모로, 조직 전체 규모에서",
      antonyms: ["im kleinen Maßstab"],
      examples: [
        {
          de: "Vorlagen für agile Zusammenarbeit im großen Maßstab erstellen",
          ko: "대규모 애자일 협업을 위한 템플릿을 만들다",
        },
        {
          de: "Das System wird bereits im großen Maßstab eingesetzt.",
          ko: "그 시스템은 이미 대규모로 사용되고 있다.",
        },
      ],
      derivatives: [
        { word: "der Maßstab", pos: "명", meaning: "척도, 기준; 규모, 축척" },
        { word: "im kleinen Maßstab", pos: "구", meaning: "소규모로" },
      ],
    },
    en: {
      headword: "on a large scale",
      meaning: ["im großen Maßstab", "im kleinen Maßstab = on a small scale"],
      examples: [
        {
          en: "create templates for agile collaboration on a large scale",
          de: "Vorlagen für agile Zusammenarbeit im großen Maßstab erstellen",
        },
        {
          en: "The system is already being used on a large scale.",
          de: "Das System wird bereits im großen Maßstab eingesetzt.",
        },
      ],
      derivatives: [
        { word: "scale / standard", pos: "명", meaning: "der Maßstab" },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 9,
    pos: "동",
    de: {
      headword: "sich überschneiden",
      meaning: "서로 겹치다, 교차하다, (범위·기능이) 중복되다",
      synonyms: ["sich überlappen"],
      examples: [
        {
          de: "Viele Funktionen überschneiden sich, und die Produkte entwickeln sich ständig weiter.",
          ko: "많은 기능들이 서로 겹치고, 제품들은 끊임없이 발전한다.",
        },
        {
          de: "Die Grenzen zwischen den Gruppen sind allerdings nicht immer eindeutig.",
          ko: "다만 그룹 간의 경계가 항상 분명한 것은 아니다.",
        },
      ],
      derivatives: [
        { word: "die Überschneidung", pos: "명", meaning: "겹침, 중복" },
      ],
    },
    en: {
      headword: "overlap / intersect",
      meaning: ["sich überschneiden", "sich überlappen"],
      synonyms: ["overlap"],
      examples: [
        {
          en: "Many features overlap, and the products keep evolving.",
          de: "Viele Funktionen überschneiden sich, und die Produkte entwickeln sich ständig weiter.",
        },
        {
          en: "The boundaries between the groups aren't always clear, though.",
          de: "Die Grenzen zwischen den Gruppen sind allerdings nicht immer eindeutig.",
        },
      ],
      derivatives: [
        { word: "overlap (n.)", pos: "명", meaning: "die Überschneidung" },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 10,
    pos: "동",
    de: {
      headword: "sich überlappen",
      meaning: "서로 겹치다, 오버랩되다 (sich überschneiden과 비슷한 뜻)",
      synonyms: ["sich überschneiden"],
      examples: [
        {
          de: "Die Gruppen überlappen sich, und die Produkte entwickeln sich weiter.",
          ko: "그룹들이 서로 겹치고, 제품들은 계속 발전한다.",
        },
        {
          de: "GitHub Projects war früher nur eine Liste und ist heute ein richtiges Board.",
          ko: "GitHub Projects는 예전엔 단순한 목록이었고, 지금은 제대로 된 보드다.",
        },
      ],
      derivatives: [
        { word: "die Überlappung", pos: "명", meaning: "겹침, 오버랩" },
      ],
    },
    en: {
      headword: "overlap",
      meaning: ["sich überlappen", "sich überschneiden"],
      synonyms: ["intersect"],
      examples: [
        {
          en: "The groups overlap, and the products keep developing.",
          de: "Die Gruppen überlappen sich, und die Produkte entwickeln sich weiter.",
        },
        {
          en: "GitHub Projects used to be just a list and is now a real board.",
          de: "GitHub Projects war früher nur eine Liste und ist heute ein richtiges Board.",
        },
      ],
      derivatives: [
        { word: "overlap (n.)", pos: "명", meaning: "die Überlappung" },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 11,
    pos: "동",
    de: {
      headword: "etwas vertreiben",
      meaning: [
        "여기서: 무엇이 사라지도록 하다, 쫓아내다, 없애다",
        "다른 뜻: (상품을) 판매·유통하다",
      ],
      synonyms: ["wegschaffen", "beseitigen"],
      examples: [
        {
          de: "Wir müssen die Fehler so schnell wie möglich vertreiben.",
          ko: "우리는 오류를 최대한 빨리 없애야 한다.",
        },
        {
          de: "Die Sonne vertreibt die Wolken.",
          ko: "태양이 구름을 몰아낸다.",
        },
      ],
      derivatives: [
        { word: "der Vertrieb", pos: "명", meaning: "판매, 유통 (다른 맥락)" },
      ],
    },
    en: {
      headword: "drive away / get rid of",
      meaning: [
        "etwas vertreiben: dafür sorgen, dass etwas weggeht",
        "auch: distribute / sell (Waren)",
      ],
      synonyms: ["dispel", "chase away"],
      examples: [
        {
          en: "We have to get rid of the errors as quickly as possible.",
          de: "Wir müssen die Fehler so schnell wie möglich vertreiben.",
        },
        {
          en: "The sun drives the clouds away.",
          de: "Die Sonne vertreibt die Wolken.",
        },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 12,
    pos: "동",
    de: {
      headword: "etwas deponieren",
      meaning: "보관하다, 맡기다; (짐을) 내려놓다, 적재하다",
      synonyms: ["lagern", "abladen", "hinterlegen"],
      examples: [
        {
          de: "Die Unterlagen werden im Archiv deponiert.",
          ko: "서류는 아카이브에 보관된다.",
        },
        {
          de: "Die Waren wurden am Lagerplatz deponiert.",
          ko: "상품이 창고 장소에 내려져 보관되었다.",
        },
      ],
      derivatives: [
        { word: "das Depot", pos: "명", meaning: "보관소, 창고" },
        { word: "die Deponie", pos: "명", meaning: "쓰레기 매립지 (관련 어휘)" },
      ],
    },
    en: {
      headword: "deposit / store / drop off",
      meaning: ["etwas deponieren: lagern; abladen"],
      synonyms: ["store", "unload"],
      examples: [
        {
          en: "The documents are deposited in the archive.",
          de: "Die Unterlagen werden im Archiv deponiert.",
        },
        {
          en: "The goods were dropped off at the storage site.",
          de: "Die Waren wurden am Lagerplatz deponiert.",
        },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 13,
    pos: "동",
    de: {
      headword: "etwas verbauen",
      meaning: [
        "여기서: 무엇을 어디에 장착하다, 넣어 설치하다 (einbauen)",
        "다른 뜻: (공간을) 가리다/막아버리다; (재료를) 다 써버리다",
      ],
      synonyms: ["einbauen", "installieren"],
      examples: [
        {
          de: "Die neue Funktion wird in die App verbaut.",
          ko: "새 기능이 앱에 넣어 설치된다.",
        },
        {
          de: "Der Motor ist fest im Gehäuse verbaut.",
          ko: "모터가 하우징에 단단히 장착되어 있다.",
        },
      ],
      derivatives: [
        { word: "einbauen", pos: "동", meaning: "장착하다, 내장하다" },
      ],
    },
    en: {
      headword: "install / build in / integrate",
      meaning: [
        "etwas verbauen: hier etwas in etwas einbauen",
        "auch: block (space); use up (materials)",
      ],
      synonyms: ["build in", "install"],
      examples: [
        {
          en: "The new feature is built into the app.",
          de: "Die neue Funktion wird in die App verbaut.",
        },
        {
          en: "The motor is firmly installed in the housing.",
          de: "Der Motor ist fest im Gehäuse verbaut.",
        },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 14,
    pos: "명",
    de: {
      headword: "der Konsens",
      meaning: "합의, 의견 일치",
      synonyms: ["die Einigung", "die Übereinstimmung"],
      examples: [
        {
          de: "Den Konsens im Team findet aber nur das Gespräch.",
          ko: "팀의 합의는 결국 대화로만 이루어진다.",
        },
        {
          de: "Wir brauchen einen Konsens über das Vorgehen.",
          ko: "우리는 진행 방식에 대한 합의가 필요하다.",
        },
      ],
      derivatives: [
        { word: "konsensfähig", pos: "형", meaning: "합의 가능한" },
      ],
    },
    en: {
      headword: "consensus",
      meaning: ["der Konsens", "agreement"],
      synonyms: ["agreement"],
      examples: [
        {
          en: "But only conversation finds consensus in the team.",
          de: "Den Konsens im Team findet aber nur das Gespräch.",
        },
        {
          en: "We need a consensus on how to proceed.",
          de: "Wir brauchen einen Konsens über das Vorgehen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 15,
    pos: "명",
    de: {
      headword: "die Sepsis",
      meaning: "패혈증 (전신 염증 반응을 동반한 중증 감염)",
      examples: [
        {
          de: "Der Patient wurde wegen einer Sepsis behandelt.",
          ko: "환자는 패혈증으로 치료를 받았다.",
        },
        {
          de: "Eine unbehandelte Infektion kann zu einer Sepsis führen.",
          ko: "치료하지 않은 감염은 패혈증으로 이어질 수 있다.",
        },
      ],
      derivatives: [
        { word: "septisch", pos: "형", meaning: "패혈성의, 감염성의" },
      ],
    },
    en: {
      headword: "sepsis",
      meaning: ["die Sepsis", "blood poisoning / systemic infection"],
      examples: [
        {
          en: "The patient was treated for sepsis.",
          de: "Der Patient wurde wegen einer Sepsis behandelt.",
        },
        {
          en: "An untreated infection can lead to sepsis.",
          de: "Eine unbehandelte Infektion kann zu einer Sepsis führen.",
        },
      ],
      derivatives: [
        { word: "septic", pos: "형", meaning: "septisch" },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 16,
    pos: "명",
    de: {
      headword: "das Verhör",
      meaning: "심문, 취조",
      synonyms: ["die Befragung", "die Vernehmung"],
      examples: [
        {
          de: "Das Verhör dauerte mehrere Stunden.",
          ko: "심문은 몇 시간 동안 이어졌다.",
        },
        {
          de: "Er wurde zum Verhör vorgeladen.",
          ko: "그는 심문을 위해 소환되었다.",
        },
      ],
      derivatives: [
        { word: "verhören", pos: "동", meaning: "심문하다, 취조하다" },
      ],
    },
    en: {
      headword: "interrogation",
      meaning: ["das Verhör", "questioning"],
      synonyms: ["questioning", "cross-examination"],
      examples: [
        {
          en: "The interrogation lasted several hours.",
          de: "Das Verhör dauerte mehrere Stunden.",
        },
        {
          en: "He was summoned for questioning.",
          de: "Er wurde zum Verhör vorgeladen.",
        },
      ],
      derivatives: [
        { word: "interrogate", pos: "동", meaning: "verhören" },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 17,
    pos: "명",
    de: {
      headword: "der Leichnam",
      meaning: "시신, 시체 (격식·공식 표현)",
      synonyms: ["die Leiche"],
      examples: [
        {
          de: "Der Leichnam wurde zur Untersuchung gebracht.",
          ko: "시신은 조사를 위해 옮겨졌다.",
        },
        {
          de: "Die Polizei fand den Leichnam im Wald.",
          ko: "경찰이 숲에서 시신을 발견했다.",
        },
      ],
      derivatives: [
        { word: "die Leiche", pos: "명", meaning: "시체 (더 일상·구어적)" },
      ],
    },
    en: {
      headword: "corpse / dead body",
      meaning: ["der Leichnam", "die Leiche"],
      synonyms: ["body", "cadaver"],
      examples: [
        {
          en: "The body was taken for examination.",
          de: "Der Leichnam wurde zur Untersuchung gebracht.",
        },
        {
          en: "The police found the body in the forest.",
          de: "Die Polizei fand den Leichnam im Wald.",
        },
      ],
    },
  }),
];

const DAY4 = 4;
const DATE4 = "2026-10-27";

/** DAY 04 — 회의·HMI 실무 표현 */
const day04Pairs = [
  makePair({
    day: DAY4,
    slot: 0,
    pos: "형",
    de: {
      headword: "funktionsübergreifend",
      meaning: "기능·부서를 아우르는, 크로스펑셔널한",
      synonyms: ["abteilungsübergreifend", "interdisziplinär"],
      examples: [
        {
          de: "Am besten für die Abstimmung in funktionsübergreifenden Teams geeignet.",
          ko: "기능 간 팀의 조율에 가장 적합하다.",
        },
        {
          de: "Wir arbeiten in einem funktionsübergreifenden Team.",
          ko: "우리는 기능 간 팀에서 일한다.",
        },
      ],
      derivatives: [
        { word: "die Funktion", pos: "명", meaning: "기능, 부서/역할" },
        { word: "übergreifend", pos: "형", meaning: "아우르는, 횡단하는" },
      ],
    },
    en: {
      headword: "cross-functional",
      meaning: ["funktionsübergreifend"],
      synonyms: ["cross-departmental", "interdisciplinary"],
      examples: [
        {
          en: "Best suited for coordination in cross-functional teams.",
          de: "Am besten für die Abstimmung in funktionsübergreifenden Teams geeignet.",
        },
        {
          en: "We work in a cross-functional team.",
          de: "Wir arbeiten in einem funktionsübergreifenden Team.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 1,
    pos: "부",
    de: {
      headword: "preisleistungsmäßig",
      meaning: "가성비 면에서, 가격 대비 성능으로 보면 (구어)",
      examples: [
        {
          de: "Wir wählen dabei einen preisleistungsmäßig günstigen Ansatz.",
          ko: "그래서 우리는 가성비가 좋은 접근을 선택한다.",
        },
        {
          de: "Preisleistungsmäßig ist diese Lösung die beste Option.",
          ko: "가성비로 보면 이 솔루션이 최선의 선택이다.",
        },
      ],
      derivatives: [
        {
          word: "das Preis-Leistungs-Verhältnis",
          pos: "명",
          meaning: "가격 대비 성능, 가성비",
        },
      ],
    },
    en: {
      headword: "in terms of value for money / price-performance",
      meaning: ["preisleistungsmäßig"],
      examples: [
        {
          en: "We choose a cost-effective approach in terms of price-performance.",
          de: "Wir wählen dabei einen preisleistungsmäßig günstigen Ansatz.",
        },
        {
          en: "In terms of value for money, this solution is the best option.",
          de: "Preisleistungsmäßig ist diese Lösung die beste Option.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 2,
    pos: "동",
    de: {
      headword: "umschwenken",
      meaning: "(방침·기술 등을) 바꾸다, ~로 전환하다, 선회하다",
      synonyms: ["umsteigen", "wechseln", "umstellen"],
      examples: [
        {
          de: "Wir wollen auf das neue Framework umschwenken.",
          ko: "우리는 새 프레임워크로 전환하려고 한다.",
        },
        {
          de: "Nach dem Feedback schwenkte das Team auf einen anderen Plan um.",
          ko: "피드백 이후 팀은 다른 계획으로 선회했다.",
        },
      ],
    },
    en: {
      headword: "switch (over) / pivot / change course",
      meaning: ["umschwenken"],
      synonyms: ["switch to", "migrate to"],
      examples: [
        {
          en: "We want to switch over to the new framework.",
          de: "Wir wollen auf das neue Framework umschwenken.",
        },
        {
          en: "After the feedback, the team pivoted to a different plan.",
          de: "Nach dem Feedback schwenkte das Team auf einen anderen Plan um.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 3,
    pos: "명",
    de: {
      headword: "der Einwand",
      meaning: "이의, 반대 의견, 반론",
      synonyms: ["der Widerspruch", "die Kritik"],
      examples: [
        {
          de: "Falls ihr irgendwelche Einwände habt, sagt bitte Bescheid.",
          ko: "혹시 이의가 있으면 말씀해 주세요.",
        },
        {
          de: "Gegen diesen Vorschlag gab es keine Einwände.",
          ko: "이 제안에 대한 이의는 없었다.",
        },
      ],
      derivatives: [
        { word: "einwenden", pos: "동", meaning: "이의를 제기하다" },
      ],
    },
    en: {
      headword: "objection / reservation",
      meaning: ["der Einwand", "die Einwände"],
      synonyms: ["concern", "protest"],
      examples: [
        {
          en: "If you have any objections, please say so.",
          de: "Falls ihr irgendwelche Einwände habt, sagt bitte Bescheid.",
        },
        {
          en: "There were no objections to this proposal.",
          de: "Gegen diesen Vorschlag gab es keine Einwände.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 4,
    pos: "동",
    de: {
      headword: "reinquatschen",
      meaning: "(대화·회의에) 끼어들다, 말참견하다 (구어)",
      synonyms: ["sich einmischen", "dazwischenreden", "unterbrechen"],
      examples: [
        {
          de: "Falls ihr Fragen oder Einwände habt, dann einfach reinquatschen.",
          ko: "질문이나 이의가 있으면 그냥 끼어들어도 됩니다.",
        },
        {
          de: "Entschuldigung, dass ich kurz reinquatsche — eine kurze Nachfrage.",
          ko: "잠깐 끼어들어 죄송해요 — 짧은 질문이 있어요.",
        },
      ],
      derivatives: [
        {
          word: "hineinquatschen",
          pos: "동",
          meaning: "reinquatschen의 표준형에 가까운 표기",
        },
      ],
    },
    en: {
      headword: "jump in / chime in / barge in",
      meaning: ["reinquatschen"],
      synonyms: ["interrupt", "cut in"],
      examples: [
        {
          en: "If you have questions or objections, just jump in.",
          de: "Falls ihr Fragen oder Einwände habt, dann einfach reinquatschen.",
        },
        {
          en: "Sorry to jump in — just a quick question.",
          de: "Entschuldigung, dass ich kurz reinquatsche — eine kurze Nachfrage.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 5,
    pos: "구",
    de: {
      headword: "den Eindruck erwecken",
      meaning: "~한 인상을 주다, ~처럼 보이게 하다",
      examples: [
        {
          de: "In der Vergangenheit erweckte es ab und zu den Eindruck, dass die Modultests eher stiefmütterlich behandelt wurden.",
          ko: "과거에는 모듈 테스트가 다소 소홀히 다뤄진다는 인상을 가끔 주었다.",
        },
        {
          de: "Seine Antwort erweckte den Eindruck, dass er unsicher war.",
          ko: "그의 답변은 그가 확신이 없다는 인상을 주었다.",
        },
      ],
      derivatives: [
        { word: "erwecken", pos: "동", meaning: "(감정·인상 등을) 불러일으키다" },
        { word: "der Eindruck", pos: "명", meaning: "인상" },
        {
          word: "stiefmütterlich behandeln",
          pos: "구",
          meaning: "소홀히 다루다, 홀대하다",
        },
      ],
    },
    en: {
      headword: "give the impression / create the impression",
      meaning: ["den Eindruck erwecken"],
      examples: [
        {
          en: "In the past it occasionally gave the impression that the module tests were rather neglected.",
          de: "In der Vergangenheit erweckte es ab und zu den Eindruck, dass die Modultests eher stiefmütterlich behandelt wurden.",
        },
        {
          en: "His answer gave the impression that he was unsure.",
          de: "Seine Antwort erweckte den Eindruck, dass er unsicher war.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 6,
    pos: "동",
    de: {
      headword: "anregen",
      meaning: "제안하다, 권하다, 자극하다 (angeregt = 제안했다)",
      synonyms: ["vorschlagen", "anregen zu"],
      examples: [
        {
          de: "Wir hatten schon einmal angeregt, dass man das entsprechend umbaut.",
          ko: "우리는 그에 맞게 개편하자고 이미 한 번 제안한 적이 있다.",
        },
        {
          de: "Sie hat angeregt, die Tests früher zu starten.",
          ko: "그녀는 테스트를 더 일찍 시작하자고 제안했다.",
        },
      ],
      derivatives: [
        { word: "die Anregung", pos: "명", meaning: "제안, 자극" },
      ],
    },
    en: {
      headword: "suggest / propose / put forward",
      meaning: ["anregen", "angeregt"],
      synonyms: ["recommend", "float the idea"],
      examples: [
        {
          en: "We had already suggested once that it be rebuilt accordingly.",
          de: "Wir hatten schon einmal angeregt, dass man das entsprechend umbaut.",
        },
        {
          en: "She suggested starting the tests earlier.",
          de: "Sie hat angeregt, die Tests früher zu starten.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 7,
    pos: "동",
    de: {
      headword: "zusenden",
      meaning: "(누구에게) 보내다, 송부하다",
      synonyms: ["schicken", "übersenden", "zukommen lassen"],
      examples: [
        {
          de: "Wenn das nicht möglich ist, dann sollten uns die Leute die Tests zumindest zusenden.",
          ko: "그게 불가능하다면, 적어도 사람들이 우리에게 테스트라도 보내 줘야 한다.",
        },
        {
          de: "Bitte senden Sie uns die Unterlagen zu.",
          ko: "자료를 저희에게 보내 주세요.",
        },
      ],
      derivatives: [
        { word: "die Zusendung", pos: "명", meaning: "송부, 발송" },
      ],
    },
    en: {
      headword: "send (to) / forward",
      meaning: ["zusenden"],
      synonyms: ["send over", "dispatch"],
      examples: [
        {
          en: "If that isn't possible, then at least people should send us the tests.",
          de: "Wenn das nicht möglich ist, dann sollten uns die Leute die Tests zumindest zusenden.",
        },
        {
          en: "Please send us the documents.",
          de: "Bitte senden Sie uns die Unterlagen zu.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 8,
    pos: "동",
    de: {
      headword: "auftreten",
      meaning: "(안건·항목 등이) 나타나다, 뜨다, 올라오다",
      synonyms: ["vorkommen", "erscheinen"],
      examples: [
        {
          de: "Wenn das Thema in der E-Mail auftritt, kümmere ich mich darum.",
          ko: "그 주제가 메일에 뜨면 내가 처리할게.",
        },
        {
          de: "Solche Probleme treten immer wieder auf.",
          ko: "그런 문제는 자꾸 발생한다.",
        },
      ],
      derivatives: [
        { word: "das Auftreten", pos: "명", meaning: "발생, 출현" },
      ],
    },
    en: {
      headword: "appear / show up / occur",
      meaning: ["auftreten"],
      synonyms: ["come up", "crop up"],
      examples: [
        {
          en: "If the topic shows up in the email, I'll take care of it.",
          de: "Wenn das Thema in der E-Mail auftritt, kümmere ich mich darum.",
        },
        {
          en: "Such problems keep occurring.",
          de: "Solche Probleme treten immer wieder auf.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 9,
    pos: "명",
    de: {
      headword: "die Devise",
      meaning: "방침, 모토, 기본 원칙",
      synonyms: ["das Motto", "der Grundsatz"],
      examples: [
        {
          de: "Die Devise ist: Wir gucken bitte immer rein.",
          ko: "방침은 이렇다: 항상 한번 들여다봐 주세요.",
        },
        {
          de: "Unsere Devise lautet: Qualität vor Tempo.",
          ko: "우리의 모토는 속도보다 품질이다.",
        },
      ],
    },
    en: {
      headword: "motto / guiding principle / rule of thumb",
      meaning: ["die Devise"],
      synonyms: ["maxim", "policy"],
      examples: [
        {
          en: "The motto is: Please always take a look.",
          de: "Die Devise ist: Wir gucken bitte immer rein.",
        },
        {
          en: "Our motto is: quality over speed.",
          de: "Unsere Devise lautet: Qualität vor Tempo.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 10,
    pos: "동",
    de: {
      headword: "auffallen",
      meaning: "눈에 띄다, 알아채다, (실수·오류가) 발견되다",
      synonyms: ["bemerkbar sein", "ins Auge fallen"],
      examples: [
        {
          de: "Was an Fehlern auffällt, melden wir — auch wenn es uns nicht zugewiesen wurde.",
          ko: "눈에 띄는 오류는, 우리에게 배정되지 않았더라도 알린다.",
        },
        {
          de: "Mir ist ein Tippfehler aufgefallen.",
          ko: "오타가 눈에 띄었다.",
        },
      ],
      derivatives: [
        { word: "auffällig", pos: "형", meaning: "눈에 띄는" },
      ],
    },
    en: {
      headword: "stand out / notice / catch one's eye",
      meaning: ["auffallen", "es fällt auf"],
      synonyms: ["be noticeable", "spot"],
      examples: [
        {
          en: "Any errors that stand out, we report — even if they weren't assigned to us.",
          de: "Was an Fehlern auffällt, melden wir — auch wenn es uns nicht zugewiesen wurde.",
        },
        {
          en: "I noticed a typo.",
          de: "Mir ist ein Tippfehler aufgefallen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 11,
    pos: "구",
    de: {
      headword: "was an + Dat.",
      meaning:
        "(부분 용법) ~에 해당하는 것 / ~라는 범주의 것 — 자연스러운 번역은 대개 「~은/는」",
      examples: [
        {
          de: "Was an Informationen fehlt, hole ich nach.",
          ko: "부족한 정보는 내가 보완한다.",
        },
        {
          de: "Was an Fragen noch offen ist, klären wir morgen.",
          ko: "아직 열려 있는 질문은 내일 정리한다.",
        },
        {
          de: "Was an Arbeit übrig bleibt, teilen wir uns auf.",
          ko: "남은 일은 우리가 나눠 맡는다.",
        },
      ],
      derivatives: [
        {
          word: "an + Dat. (부분)",
          pos: "전",
          meaning: "종류·범주를 한정하는 부분 용법",
        },
      ],
    },
    en: {
      headword: "what … in the way of … / whatever …",
      meaning: ["was an + Dat."],
      examples: [
        {
          en: "Whatever information is missing, I'll fill in.",
          de: "Was an Informationen fehlt, hole ich nach.",
        },
        {
          en: "Whatever questions are still open, we'll clarify tomorrow.",
          de: "Was an Fragen noch offen ist, klären wir morgen.",
        },
        {
          en: "Whatever work is left, we'll split among ourselves.",
          de: "Was an Arbeit übrig bleibt, teilen wir uns auf.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 12,
    pos: "동",
    de: {
      headword: "grätschen",
      meaning:
        "(대화·회의에) 끼어들다, 중간에 끼어들다 (구어, 축구 태클 비유)",
      synonyms: ["dazwischenreden", "reinquatschen", "unterbrechen"],
      examples: [
        {
          de: "Das ist ein Thema, das sollte ich mir mal nehmen — dann kannst du trotzdem dazwischengrätschen.",
          ko: "그건 내가 한번 맡아 볼 주제야 — 그래도 중간에 끼어들어도 돼.",
        },
        {
          de: "Du kannst dazwischengrätschen und sagen: Das wurde zwar schon jemandem zugewiesen.",
          ko: "중간에 끼어들어서 「그건 이미 누군가에게 배정됐어요」라고 해도 돼.",
        },
      ],
      derivatives: [
        {
          word: "dazwischengrätschen",
          pos: "동",
          meaning: "중간에 끼어들다",
        },
        {
          word: "reingrätschen",
          pos: "동",
          meaning: "확 끼어들다 (같은 비유)",
        },
      ],
    },
    en: {
      headword: "jump in / cut in (colloquial)",
      meaning: ["grätschen", "dazwischengrätschen"],
      synonyms: ["chime in", "interrupt"],
      examples: [
        {
          en: "That's a topic I should take on — you can still jump in anyway.",
          de: "Das ist ein Thema, das sollte ich mir mal nehmen — dann kannst du trotzdem dazwischengrätschen.",
        },
        {
          en: "You can jump in and say: That was already assigned to someone.",
          de: "Du kannst dazwischengrätschen und sagen: Das wurde zwar schon jemandem zugewiesen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 13,
    pos: "구",
    de: {
      headword: "sich etwas nehmen",
      meaning: "(일·주제 등을) 스스로 맡다, 가져가다",
      synonyms: ["sich um etwas kümmern", "etwas übernehmen"],
      examples: [
        {
          de: "Das ist ein Thema, das sollte ich mir mal nehmen.",
          ko: "그건 내가 한번 맡아 볼 주제야.",
        },
        {
          de: "Ich nehme mir das Ticket.",
          ko: "그 티켓은 내가 가져갈게.",
        },
      ],
      derivatives: [
        {
          word: "sich etwas vornehmen",
          pos: "구",
          meaning: "~하기로 마음먹다 (비슷한 형태, 다른 뜻)",
        },
      ],
    },
    en: {
      headword: "take something on / take something for oneself",
      meaning: ["sich etwas nehmen"],
      synonyms: ["take ownership of", "handle"],
      examples: [
        {
          en: "That's a topic I should take on.",
          de: "Das ist ein Thema, das sollte ich mir mal nehmen.",
        },
        {
          en: "I'll take that ticket.",
          de: "Ich nehme mir das Ticket.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 14,
    pos: "구",
    de: {
      headword: "sich etwas vornehmen",
      meaning: "~하기로 마음먹다, ~을 계획하다 / 작정하다",
      synonyms: ["planen", "beabsichtigen"],
      examples: [
        {
          de: "Ich habe mir vorgenommen, jeden Tag Deutsch zu üben.",
          ko: "나는 매일 독일어를 연습하기로 마음먹었다.",
        },
        {
          de: "Nimm dir nicht zu viel auf einmal vor.",
          ko: "한 번에 너무 많이 작정하지 마.",
        },
      ],
      derivatives: [
        {
          word: "das Vorhaben",
          pos: "명",
          meaning: "계획, 의도",
        },
      ],
    },
    en: {
      headword: "resolve to do something / set out to do",
      meaning: ["sich etwas vornehmen"],
      synonyms: ["intend", "make up one's mind"],
      examples: [
        {
          en: "I've resolved to practice German every day.",
          de: "Ich habe mir vorgenommen, jeden Tag Deutsch zu üben.",
        },
        {
          en: "Don't take on too much at once.",
          de: "Nimm dir nicht zu viel auf einmal vor.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 15,
    pos: "형",
    de: {
      headword: "proaktiv",
      meaning: "선제적으로, 능동적으로, 미리 나서서",
      synonyms: ["vorausschauend", "eigeninitiativ"],
      examples: [
        {
          de: "Wenn wir öfter mal ein bisschen proaktiv in die Miste reingucken …",
          ko: "우리가 가끔 좀 더 선제적으로 그 엉망인 더미를 들여다보면 …",
        },
        {
          de: "Wir sollten proaktiv nachfragen, bevor ein Problem entsteht.",
          ko: "문제가 생기기 전에 선제적으로 물어보는 게 좋다.",
        },
      ],
    },
    en: {
      headword: "proactive",
      meaning: ["proaktiv"],
      synonyms: ["forward-looking", "self-initiated"],
      examples: [
        {
          en: "If we look into the mess a bit more proactively more often …",
          de: "Wenn wir öfter mal ein bisschen proaktiv in die Miste reingucken …",
        },
        {
          en: "We should ask proactively before a problem arises.",
          de: "Wir sollten proaktiv nachfragen, bevor ein Problem entsteht.",
        },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 16,
    pos: "명",
    de: {
      headword: "die Miste",
      meaning:
        "원래는 거름더미; 구어·비유로는 엉망인 일거리 더미, 잡동사니 쌓인 곳",
      synonyms: ["der Mist", "das Chaos", "der Haufen"],
      examples: [
        {
          de: "Wenn wir öfter mal proaktiv in die Miste reingucken und uns das nehmen, wofür wir uns verantwortlich fühlen.",
          ko: "가끔 선제적으로 그 엉망 더미를 들여다보고, 우리가 책임감 느끼는 걸 가져가자.",
        },
        {
          de: "Schau mal in die Miste — da liegt noch ein offenes Ticket.",
          ko: "그 더미 한번 봐 — 아직 열린 티켓이 있어.",
        },
      ],
      derivatives: [
        {
          word: "der Mist",
          pos: "명",
          meaning: "똥·거름; 구어로 「엉망, 짜증, 쓸데없는 것」",
        },
      ],
    },
    en: {
      headword: "mess / pile of stuff (colloquial)",
      meaning: ["die Miste", "der Mist"],
      synonyms: ["heap", "backlog mess"],
      examples: [
        {
          en: "If we look into the mess more proactively more often and take what we feel responsible for.",
          de: "Wenn wir öfter mal proaktiv in die Miste reingucken und uns das nehmen, wofür wir uns verantwortlich fühlen.",
        },
        {
          en: "Have a look in the mess — there's still an open ticket there.",
          de: "Schau mal in die Miste — da liegt noch ein offenes Ticket.",
        },
      ],
    },
  }),
];

const DAY5 = 5;
const DATE5 = "2026-10-30";

/** DAY 05 */
const day05Pairs = [
  makePair({
    day: DAY5,
    slot: 0,
    pos: "형",
    de: {
      headword: "gierig",
      meaning: "탐욕스러운, 욕심 많은",
      synonyms: ["habgierig", "begierig"],
      examples: [
        {
          de: "Weil ich einfach nur gierig bin. Und einfach nur egoistisch.",
          ko: "그냥 내가 욕심이 많아서. 그리고 그냥 이기적이어서.",
        },
        {
          de: "Er schaute gierig auf das Geld.",
          ko: "그는 돈을 탐욕스럽게 바라보았다.",
        },
      ],
      derivatives: [
        { word: "die Gier", pos: "명", meaning: "탐욕, 갈망" },
        { word: "egoistisch", pos: "형", meaning: "이기적인" },
      ],
    },
    en: {
      headword: "greedy",
      meaning: ["gierig"],
      synonyms: ["avaricious", "eager"],
      examples: [
        {
          en: "Because I'm just greedy. And just selfish.",
          de: "Weil ich einfach nur gierig bin. Und einfach nur egoistisch.",
        },
        {
          en: "He looked greedily at the money.",
          de: "Er schaute gierig auf das Geld.",
        },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 1,
    pos: "동",
    de: {
      headword: "zurückhalten",
      meaning: "억제하다, 붙잡다, 만류하다, (감정·말 등을) 참다",
      synonyms: ["hemmen", "bremsen", "zurückhalten vor"],
      examples: [
        {
          de: "Doch etwas hält mich zurück.",
          ko: "그런데 무언가가 나를 붙잡는다. / 발목을 잡는다.",
        },
        {
          de: "Sie konnte ihre Tränen nicht zurückhalten.",
          ko: "그녀는 눈물을 참을 수 없었다.",
        },
      ],
      derivatives: [
        {
          word: "hält … zurück",
          pos: "활",
          meaning: "분리동사 현재형 (er/sie/es hält … zurück)",
        },
      ],
    },
    en: {
      headword: "hold back / restrain / keep back",
      meaning: ["zurückhalten"],
      synonyms: ["hold someone back", "suppress"],
      examples: [
        {
          en: "But something is holding me back.",
          de: "Doch etwas hält mich zurück.",
        },
        {
          en: "She couldn't hold back her tears.",
          de: "Sie konnte ihre Tränen nicht zurückhalten.",
        },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 2,
    pos: "명",
    de: {
      headword: "das Gewissen",
      meaning: "양심",
      examples: [
        {
          de: "Nein. Ein schlechtes Gewissen.",
          ko: "아니. 죄책감이야. / 양심에 거리낀다.",
        },
        {
          de: "Er hat ein reines Gewissen.",
          ko: "그는 양심에 거리낌이 없다 / 떳떳하다.",
        },
      ],
      derivatives: [
        {
          word: "ein schlechtes Gewissen",
          pos: "구",
          meaning: "죄책감, 거리끼는 양심",
        },
        {
          word: "gewiss",
          pos: "형",
          meaning: "확실한 (철자는 비슷하지만 다른 단어)",
        },
      ],
    },
    en: {
      headword: "conscience",
      meaning: ["das Gewissen"],
      examples: [
        {
          en: "No. A guilty conscience.",
          de: "Nein. Ein schlechtes Gewissen.",
        },
        {
          en: "He has a clear conscience.",
          de: "Er hat ein reines Gewissen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 3,
    pos: "구",
    de: {
      headword: "jemanden fertig machen",
      meaning: "(사람을) 지치게 하다, 무너뜨리다, 완전히 녹초로 만들다 (구어)",
      synonyms: ["erschöpfen", "mitnehmen", "fertig sein"],
      examples: [
        {
          de: "Das macht mich echt fertig.",
          ko: "그건 나를 정말 지치게 해. / 진짜 힘들게 해.",
        },
        {
          de: "Der Stress auf der Arbeit macht mich fertig.",
          ko: "직장 스트레스가 나를 녹초로 만든다.",
        },
      ],
      derivatives: [
        {
          word: "fertig sein",
          pos: "구",
          meaning: "지치다, 끝장나다, 진이 빠지다 (구어)",
        },
      ],
    },
    en: {
      headword: "wear someone out / do someone in",
      meaning: ["jemanden fertig machen"],
      synonyms: ["exhaust", "drain"],
      examples: [
        {
          en: "That really wears me out.",
          de: "Das macht mich echt fertig.",
        },
        {
          en: "The stress at work is finishing me off.",
          de: "Der Stress auf der Arbeit macht mich fertig.",
        },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 4,
    pos: "동",
    de: {
      headword: "entgegenschleudern",
      meaning: "(말·비난 등을) 마주 던지다, 퍼붓다, 쏘아붙이다",
      synonyms: ["entgegenwerfen", "an den Kopf werfen"],
      examples: [
        {
          de: "Doch alles, was ich meinem Vater entgegenschleuderte, wurde zu Dornen.",
          ko: "그런데 내가 아버지에게 마주 던진 모든 말은 가시가 되었다.",
        },
        {
          de: "Sie schleuderte ihm Vorwürfe entgegen.",
          ko: "그녀는 그에게 비난을 퍼부었다.",
        },
      ],
      derivatives: [
        { word: "schleudern", pos: "동", meaning: "내던지다, 내팽개치다" },
        { word: "der Dorn", pos: "명", meaning: "가시 (복수: die Dornen)" },
      ],
    },
    en: {
      headword: "hurl at / fling at (words, accusations)",
      meaning: ["entgegenschleudern"],
      synonyms: ["throw back at", "fling in someone's face"],
      examples: [
        {
          en: "But everything I hurled at my father turned into thorns.",
          de: "Doch alles, was ich meinem Vater entgegenschleuderte, wurde zu Dornen.",
        },
        {
          en: "She hurled accusations at him.",
          de: "Sie schleuderte ihm Vorwürfe entgegen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 5,
    pos: "구",
    de: {
      headword: "jemandem etwas ausrichten",
      meaning: "(누구에게 말·안부 등을) 전하다, 전달하다",
      synonyms: ["übermitteln", "ausrichten lassen", "sagen lassen"],
      examples: [
        {
          de: "Richte deinem Lehrer aus, dass ich die Schulgebühren in drei Tagen bezahle.",
          ko: "선생님께 전학비를 사흘 안에 내겠다고 전해 줘.",
        },
        {
          de: "Kannst du ihm bitte ausrichten, dass ich später komme?",
          ko: "나중에 온다고 그에게 전해줄래?",
        },
      ],
      derivatives: [
        {
          word: "ausrichten",
          pos: "동",
          meaning: "전하다; (다른 뜻) 정렬하다, 맞추다, 성사시키다",
        },
        {
          word: "richten",
          pos: "동",
          meaning: "향하다, 바로잡다, 판결하다 (여기서의 ‘전하다’ 뜻은 아님)",
        },
      ],
    },
    en: {
      headword: "pass on a message / give regards to",
      meaning: ["jemandem etwas ausrichten", "ausrichten"],
      synonyms: ["tell someone", "relay"],
      examples: [
        {
          en: "Tell your teacher that I'll pay the school fees in three days.",
          de: "Richte deinem Lehrer aus, dass ich die Schulgebühren in drei Tagen bezahle.",
        },
        {
          en: "Can you please tell him that I'll come later?",
          de: "Kannst du ihm bitte ausrichten, dass ich später komme?",
        },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 6,
    pos: "명",
    de: {
      headword: "die Gegend",
      meaning: "지역, 지방, 부근, 일대",
      synonyms: ["die Region", "das Gebiet", "die Umgebung"],
      examples: [
        {
          de: "Such dir eine Gegend aus, die sicher für dich ist.",
          ko: "너에게 안전한 곳을 골라.",
        },
        {
          de: "Kennst du dich in dieser Gegend aus?",
          ko: "이 동네를 잘 알아?",
        },
      ],
    },
    en: {
      headword: "area / region / neighborhood",
      meaning: ["die Gegend"],
      synonyms: ["district", "surroundings"],
      examples: [
        {
          en: "Pick an area that's safe for you.",
          de: "Such dir eine Gegend aus, die sicher für dich ist.",
        },
        {
          en: "Do you know your way around this area?",
          de: "Kennst du dich in dieser Gegend aus?",
        },
      ],
    },
  }),
];

const DAY6 = 6;
const DATE6 = "2026-10-31";

/** DAY 06 */
const day06Pairs = [
  makePair({
    day: DAY6,
    slot: 0,
    pos: "동",
    de: {
      headword: "mitbekommen",
      meaning: "알아채다, (우연히) 듣다·보다, 인지하다",
      synonyms: ["mitkriegen", "bemerken", "mitbekommen von"],
      examples: [
        {
          de: "Hast du schon mal mitbekommen, dass er irgendwann Urlaub gemacht hat?",
          ko: "그가 언젠가 휴가 간 걸 알아챈 적 있어?",
        },
        {
          de: "Ich habe das Gespräch nur teilweise mitbekommen.",
          ko: "그 대화는 일부만 들었다.",
        },
      ],
    },
    en: {
      headword: "notice / catch / pick up on",
      meaning: ["mitbekommen"],
      synonyms: ["overhear", "register"],
      examples: [
        {
          en: "Have you ever noticed that he took a vacation at some point?",
          de: "Hast du schon mal mitbekommen, dass er irgendwann Urlaub gemacht hat?",
        },
        {
          en: "I only caught part of the conversation.",
          de: "Ich habe das Gespräch nur teilweise mitbekommen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 1,
    pos: "동",
    de: {
      headword: "sich aufregen",
      meaning: "화내다, 흥분하다, 속상해하다",
      synonyms: ["sich ärgern", "sich erregen"],
      examples: [
        {
          de: "Hör zu, mein Schatz, wenn du ihn siehst, reg dich bitte nicht auf.",
          ko: "잘 들어, 자기야. 그를 보면 제발 화내지 마.",
        },
        {
          de: "Reg dich nicht so auf!",
          ko: "그렇게 화내지 마!",
        },
      ],
      derivatives: [
        {
          word: "aufregen",
          pos: "동",
          meaning: "(타동) 화나게 하다; 보통은 sich aufregen으로 씀",
        },
        {
          word: "die Aufregung",
          pos: "명",
          meaning: "흥분, 소동",
        },
      ],
    },
    en: {
      headword: "get upset / get worked up",
      meaning: ["sich aufregen", "aufregen"],
      synonyms: ["get angry", "get agitated"],
      examples: [
        {
          en: "Listen, honey, when you see him, please don't get upset.",
          de: "Hör zu, mein Schatz, wenn du ihn siehst, reg dich bitte nicht auf.",
        },
        {
          en: "Don't get so worked up!",
          de: "Reg dich nicht so auf!",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 2,
    pos: "구",
    de: {
      headword: "kämpfen um",
      meaning: "~을 위해/얻으려고 싸우다, 애쓰다, 분투하다",
      synonyms: ["ringen um", "sich bemühen um"],
      examples: [
        {
          de: "Seit 20 Jahren kämpft er um deine Liebe.",
          ko: "20년 동안 그는 네 사랑을 얻으려고 싸워 왔다.",
        },
        {
          de: "Sie kämpft um diesen Job.",
          ko: "그녀는 그 일자리를 얻으려고 애쓰고 있다.",
        },
      ],
      derivatives: [
        { word: "kämpfen", pos: "동", meaning: "싸우다, 투쟁하다" },
        { word: "der Kampf", pos: "명", meaning: "싸움, 투쟁" },
        {
          word: "kämpfen gegen",
          pos: "구",
          meaning: "~에 맞서 싸우다",
        },
      ],
    },
    en: {
      headword: "fight for / struggle for",
      meaning: ["kämpfen um"],
      synonyms: ["strive for", "battle for"],
      examples: [
        {
          en: "For 20 years he has been fighting for your love.",
          de: "Seit 20 Jahren kämpft er um deine Liebe.",
        },
        {
          en: "She is fighting for this job.",
          de: "Sie kämpft um diesen Job.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 3,
    pos: "동",
    de: {
      headword: "weiterreichen",
      meaning: "전달하다, 넘겨주다, (다음 사람에게) 건네다",
      synonyms: ["weitergeben", "übermitteln", "vererben"],
      examples: [
        {
          de: "Die Güte und Tugend der Eltern wird an die Kinder weitergereicht.",
          ko: "부모의 선행과 덕은 자녀에게 전해진다.",
        },
        {
          de: "Kannst du die Nachricht bitte weiterreichen?",
          ko: "그 소식 좀 전달해 줄래?",
        },
      ],
      derivatives: [
        {
          word: "weitergereicht",
          pos: "분",
          meaning: "전달된, 넘겨진 (과거분사)",
        },
      ],
    },
    en: {
      headword: "pass on / hand on / pass down",
      meaning: ["weiterreichen", "weitergereicht"],
      synonyms: ["pass along", "transmit"],
      examples: [
        {
          en: "The goodness and virtue of the parents is passed on to the children.",
          de: "Die Güte und Tugend der Eltern wird an die Kinder weitergereicht.",
        },
        {
          en: "Can you please pass on the message?",
          de: "Kannst du die Nachricht bitte weiterreichen?",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 4,
    pos: "동",
    de: {
      headword: "überreden",
      meaning: "설득하다, 구슬리다 (말로 타일러서 ~하게 만들다)",
      synonyms: ["überzeugen", "überreden zu"],
      examples: [
        {
          de: "Meine Mutter hat mich dazu überredet.",
          ko: "엄마가 나를 그렇게 하도록 설득했다.",
        },
        {
          de: "Er hat sie zum Mitkommen überredet.",
          ko: "그는 그녀를 같이 가자고 구슬렸다.",
        },
      ],
      derivatives: [
        {
          word: "die Überredung",
          pos: "명",
          meaning: "설득",
        },
        {
          word: "überzeugen",
          pos: "동",
          meaning: "납득시키다 (이성으로 설득; überreden보다 중립적)",
        },
      ],
    },
    en: {
      headword: "talk into / persuade / coax",
      meaning: ["überreden"],
      synonyms: ["convince", "cajole"],
      examples: [
        {
          en: "My mother talked me into it.",
          de: "Meine Mutter hat mich dazu überredet.",
        },
        {
          en: "He talked her into coming along.",
          de: "Er hat sie zum Mitkommen überredet.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 5,
    pos: "동",
    de: {
      headword: "sich einmischen",
      meaning: "간섭하다, 참견하다, 개입하다",
      synonyms: ["sich einmischen in", "dazwischenreden", "reinquatschen"],
      examples: [
        {
          de: "Was mischen Sie sich da ein?",
          ko: "거기 왜 끼어드세요? / 왜 참견하세요?",
        },
        {
          de: "Misch dich bitte nicht in meine Angelegenheiten ein.",
          ko: "내 일에 참견하지 마.",
        },
      ],
      derivatives: [
        {
          word: "einmischen = mischen + ein",
          pos: "활",
          meaning: "분리동사 (mischen … ein)",
        },
        {
          word: "die Angelegenheit",
          pos: "명",
          meaning: "일, 사안, 문제 (복수: die Angelegenheiten)",
        },
      ],
    },
    en: {
      headword: "interfere / meddle / butt in",
      meaning: ["sich einmischen"],
      synonyms: ["intervene", "intrude"],
      examples: [
        {
          en: "Why are you interfering?",
          de: "Was mischen Sie sich da ein?",
        },
        {
          en: "Please don't meddle in my affairs.",
          de: "Misch dich bitte nicht in meine Angelegenheiten ein.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 6,
    pos: "동",
    de: {
      headword: "vorleben",
      meaning: "(행동으로) 모범을 보이다, 본보기로 살다, 솔선수범하다",
      synonyms: ["vorbildlich leben", "ein Vorbild sein"],
      examples: [
        {
          de: "Warum leben Sie Ihrer Tochter so viel Unehrlichkeit vor?",
          ko: "왜 딸에게 그렇게 많은 부정직함을 본보기로 보여 주십니까?",
        },
        {
          de: "Eltern sollten ihren Kindern Respekt vorleben.",
          ko: "부모는 자녀에게 존중을 몸소 보여 주어야 한다.",
        },
      ],
      derivatives: [
        {
          word: "vorleben = leben + vor",
          pos: "활",
          meaning: "분리동사 (leben … vor)",
        },
        { word: "das Vorbild", pos: "명", meaning: "본보기, 모범" },
      ],
    },
    en: {
      headword: "set an example / model (behavior) for",
      meaning: ["vorleben"],
      synonyms: ["exemplify", "live as a model"],
      examples: [
        {
          en: "Why do you set your daughter such an example of dishonesty?",
          de: "Warum leben Sie Ihrer Tochter so viel Unehrlichkeit vor?",
        },
        {
          en: "Parents should model respect for their children.",
          de: "Eltern sollten ihren Kindern Respekt vorleben.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 7,
    pos: "명",
    de: {
      headword: "der Mitmensch",
      meaning: "함께 사는 사람, 이웃·동료 사람, 동포 (복수: die Mitmenschen)",
      synonyms: ["der Mitbürger", "der Nächste"],
      examples: [
        {
          de: "Sie sollten Ihre Mitmenschen gut behandeln.",
          ko: "주변 사람들을 잘 대해야 합니다.",
        },
        {
          de: "Hilf deinen Mitmenschen, wo du kannst.",
          ko: "할 수 있는 곳에서 주변 사람들을 도와라.",
        },
      ],
    },
    en: {
      headword: "fellow human being / fellow person",
      meaning: ["der Mitmensch", "die Mitmenschen"],
      synonyms: ["fellow man", "neighbor"],
      examples: [
        {
          en: "You should treat your fellow human beings well.",
          de: "Sie sollten Ihre Mitmenschen gut behandeln.",
        },
        {
          en: "Help your fellow humans wherever you can.",
          de: "Hilf deinen Mitmenschen, wo du kannst.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 8,
    pos: "동",
    de: {
      headword: "einreichen",
      meaning: "제출하다, 건네다, 내밀다 (구어·명령: 이리 내 / 내 봐)",
      synonyms: ["abgeben", "hereinreichen", "übergeben"],
      examples: [
        {
          de: "Reich das ein.",
          ko: "내 봐. / 이리 내.",
        },
        {
          de: "Ich muss den Antrag bis Freitag einreichen.",
          ko: "금요일까지 신청서를 제출해야 한다.",
        },
      ],
      derivatives: [
        {
          word: "einreichen = reichen + ein",
          pos: "활",
          meaning: "분리동사 (reich … ein)",
        },
      ],
    },
    en: {
      headword: "hand in / submit / hand over",
      meaning: ["einreichen"],
      synonyms: ["turn in", "pass over"],
      examples: [
        {
          en: "Hand that over.",
          de: "Reich das ein.",
        },
        {
          en: "I have to submit the application by Friday.",
          de: "Ich muss den Antrag bis Freitag einreichen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 9,
    pos: "동",
    de: {
      headword: "verweisen",
      meaning: [
        "(학교·장소에서) 쫓아내다, 퇴학·퇴장시키다",
        "(다른 뜻) ~을 가리키다 / 안내하다 (auf etwas verweisen)",
      ],
      synonyms: ["ausschließen", "entlassen", "verweisen von"],
      examples: [
        {
          de: "Haben sie die Adresse nicht, weil man dich von der Schule verwiesen hat?",
          ko: "학교에서 쫓겨나서 주소를 모르는 거야?",
        },
        {
          de: "Er wurde vom Platz verwiesen.",
          ko: "그는 경기장에서 퇴장당했다.",
        },
      ],
      derivatives: [
        {
          word: "von der Schule verweisen",
          pos: "구",
          meaning: "퇴학시키다",
        },
        {
          word: "die Verweisung",
          pos: "명",
          meaning: "퇴학, 퇴장, 추방",
        },
      ],
    },
    en: {
      headword: "expel / ban / refer",
      meaning: ["verweisen", "verwiesen"],
      synonyms: ["expel from school", "send off"],
      examples: [
        {
          en: "Don't they have the address because you were expelled from school?",
          de: "Haben sie die Adresse nicht, weil man dich von der Schule verwiesen hat?",
        },
        {
          en: "He was sent off the pitch.",
          de: "Er wurde vom Platz verwiesen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 10,
    pos: "구",
    de: {
      headword: "von der Schule fliegen",
      meaning: "학교에서 짤리다, 퇴학당하다 (구어)",
      synonyms: ["von der Schule verwiesen werden", "rausfliegen"],
      examples: [
        {
          de: "Wieso? Weil sie von der Schule geflogen ist?",
          ko: "왜? 학교에서 짤려서?",
        },
        {
          de: "Pass auf, sonst fliegst du von der Schule.",
          ko: "조심해, 안 그러면 학교에서 짤려.",
        },
      ],
      derivatives: [
        {
          word: "fliegen",
          pos: "동",
          meaning: "날다; 구어로 「잘리다, 쫓겨나다」",
        },
        {
          word: "rausfliegen",
          pos: "동",
          meaning: "쫓겨나다, 잘리다 (구어)",
        },
      ],
    },
    en: {
      headword: "get kicked out of school / get expelled",
      meaning: ["von der Schule fliegen", "geflogen"],
      synonyms: ["get the boot", "be expelled"],
      examples: [
        {
          en: "Why? Because she got kicked out of school?",
          de: "Wieso? Weil sie von der Schule geflogen ist?",
        },
        {
          en: "Watch out, or you'll get kicked out of school.",
          de: "Pass auf, sonst fliegst du von der Schule.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 11,
    pos: "명",
    de: {
      headword: "der Vortritt",
      meaning: "우선권, 먼저 가는 권리, 양보받는 자리",
      synonyms: ["der Vorrang", "das Vorrecht"],
      examples: [
        {
          de: "Du tust, als hättest du mir den Vortritt gelassen.",
          ko: "너 나한테 양보한 척하는데.",
        },
        {
          de: "Ich lasse Ihnen gerne den Vortritt.",
          ko: "기꺼이 먼저 가시도록 양보하겠습니다.",
        },
      ],
      derivatives: [
        {
          word: "jemandem den Vortritt lassen",
          pos: "구",
          meaning: "누구에게 먼저 가도록 양보하다",
        },
      ],
    },
    en: {
      headword: "right of way / precedence / going first",
      meaning: ["der Vortritt"],
      synonyms: ["priority", "privilege"],
      examples: [
        {
          en: "You act as if you had let me go first.",
          de: "Du tust, als hättest du mir den Vortritt gelassen.",
        },
        {
          en: "I'm happy to let you go first.",
          de: "Ich lasse Ihnen gerne den Vortritt.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 12,
    pos: "명",
    de: {
      headword: "der Minderwertigkeitskomplex",
      meaning: "열등감, 자신감 부족, 자기 낮춤감 (복수: die Minderwertigkeitskomplexe)",
      synonyms: ["das Minderwertigkeitsgefühl"],
      examples: [
        {
          de: "Hast du Minderwertigkeitskomplexe wegen mir?",
          ko: "너 나한테 열등감 있니?",
        },
        {
          de: "Er leidet unter Minderwertigkeitskomplexen.",
          ko: "그는 열등감에 시달린다.",
        },
      ],
      derivatives: [
        {
          word: "minderwertig",
          pos: "형",
          meaning: "열등한, 가치가 낮은",
        },
        {
          word: "der Komplex",
          pos: "명",
          meaning: "(심리) 콤플렉스",
        },
      ],
    },
    en: {
      headword: "inferiority complex",
      meaning: ["der Minderwertigkeitskomplex"],
      synonyms: ["feelings of inferiority"],
      examples: [
        {
          en: "Do you have an inferiority complex because of me?",
          de: "Hast du Minderwertigkeitskomplexe wegen mir?",
        },
        {
          en: "He suffers from an inferiority complex.",
          de: "Er leidet unter Minderwertigkeitskomplexen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 13,
    pos: "형",
    de: {
      headword: "gutherzig",
      meaning: "친절한, 마음씨 좋은, 상냥한",
      synonyms: ["gutmütig", "freundlich", "herzensgut"],
      examples: [
        {
          de: "Hältst du sie in ihrer Entwicklung für weniger gutherzig?",
          ko: "네가 보기에 그녀는 성장하면서 덜 마음씨 좋아진 거야?",
        },
        {
          de: "Er ist ein gutherziger Mensch.",
          ko: "그는 마음씨 좋은 사람이다.",
        },
      ],
      derivatives: [
        { word: "die Gutherzigkeit", pos: "명", meaning: "마음씨 좋음, 친절함" },
        { word: "das Herz", pos: "명", meaning: "마음, 심장" },
      ],
    },
    en: {
      headword: "kind-hearted / good-natured",
      meaning: ["gutherzig"],
      synonyms: ["kind", "warm-hearted"],
      examples: [
        {
          en: "Do you consider her less kind-hearted in her development?",
          de: "Hältst du sie in ihrer Entwicklung für weniger gutherzig?",
        },
        {
          en: "He is a kind-hearted person.",
          de: "Er ist ein gutherziger Mensch.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 14,
    pos: "동",
    de: {
      headword: "hinausgehen",
      meaning: [
        "(밖으로) 나가다",
        "über etwas hinausgehen = ~을 넘어서다, ~을 초과하다",
      ],
      synonyms: ["überschreiten", "übersteigen", "hinausgehen über"],
      examples: [
        {
          de: "Das geht über neun Stimmen hinaus.",
          ko: "그건 아홉 표를 넘어서는 일이야.",
        },
        {
          de: "Seine Ansprüche gehen über das Normale hinaus.",
          ko: "그의 요구는 보통 수준을 넘어선다.",
        },
      ],
      derivatives: [
        {
          word: "hinausgehen = gehen + hinaus",
          pos: "활",
          meaning: "분리동사 (geht … hinaus)",
        },
      ],
    },
    en: {
      headword: "go out / go beyond",
      meaning: ["hinausgehen", "über etwas hinausgehen"],
      synonyms: ["exceed", "surpass"],
      examples: [
        {
          en: "That goes beyond nine votes.",
          de: "Das geht über neun Stimmen hinaus.",
        },
        {
          en: "His demands go beyond what is normal.",
          de: "Seine Ansprüche gehen über das Normale hinaus.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 15,
    pos: "구",
    de: {
      headword: "von sich eingenommen sein",
      meaning: "자기 도취에 빠져 있다, 잘난 척하다, 재수 뽕이다 (구어 뉘앙스)",
      synonyms: ["eingebildet sein", "arrogant sein", "selbstverliebt sein"],
      examples: [
        {
          de: "Ye-rim ist sehr von sich eingenommen.",
          ko: "예림이는 좀 재수 뽕이야. / 자기 자랑이 심해.",
        },
        {
          de: "Sei nicht so von dir eingenommen.",
          ko: "그렇게 잘난 척하지 마.",
        },
      ],
      derivatives: [
        {
          word: "eingenommen",
          pos: "분",
          meaning: "점유된, 복용한, 사로잡힌 — 관용구와 뜻이 다름",
        },
        {
          word: "einnehmen",
          pos: "동",
          meaning: "차지하다, (약 등을) 먹다",
        },
      ],
    },
    en: {
      headword: "be full of oneself / be conceited",
      meaning: ["von sich eingenommen sein"],
      synonyms: ["arrogant", "self-absorbed"],
      examples: [
        {
          en: "Ye-rim is very full of herself.",
          de: "Ye-rim ist sehr von sich eingenommen.",
        },
        {
          en: "Don't be so full of yourself.",
          de: "Sei nicht so von dir eingenommen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 16,
    pos: "동",
    de: {
      headword: "ergehen",
      meaning:
        "(주로 es ergeht jemandem) ~에게 (상황이) 일어나다, ~처럼 되다, ~한 처지가 되다",
      synonyms: ["geschehen", "widerfahren"],
      examples: [
        {
          de: "Sonst wird es Ihnen wie mir ergehen.",
          ko: "안 그러면 당신도 나처럼 된다.",
        },
        {
          de: "Wie ist es dir ergangen?",
          ko: "너는 어떻게 지냈어? / 어떻게 됐어?",
        },
      ],
      derivatives: [
        {
          word: "es ergeht jemandem gut/schlecht",
          pos: "구",
          meaning: "~의 형편이 좋다/나쁘다",
        },
      ],
    },
    en: {
      headword: "fare / turn out for someone",
      meaning: ["ergehen", "es ergeht jemandem"],
      synonyms: ["happen to", "befall"],
      examples: [
        {
          en: "Otherwise the same will happen to you as to me.",
          de: "Sonst wird es Ihnen wie mir ergehen.",
        },
        {
          en: "How have you been? / How did it go for you?",
          de: "Wie ist es dir ergangen?",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 17,
    pos: "명",
    de: {
      headword: "der Spatz",
      meaning: "참새 (복수: die Spatzen); 친근하게 사람을 부를 때도 씀",
      synonyms: ["der Sperling"],
      examples: [
        {
          de: "Nur Sie füttern die Spatzen mit Äpfeln.",
          ko: "당신만 참새에게 사과를 먹이네요.",
        },
        {
          de: "Die Spatzen zwitschern im Garten.",
          ko: "정원에서 참새들이 지저귄다.",
        },
      ],
    },
    en: {
      headword: "sparrow",
      meaning: ["der Spatz", "die Spatzen"],
      synonyms: ["sparrow"],
      examples: [
        {
          en: "Only you feed the sparrows with apples.",
          de: "Nur Sie füttern die Spatzen mit Äpfeln.",
        },
        {
          en: "The sparrows are chirping in the garden.",
          de: "Die Spatzen zwitschern im Garten.",
        },
      ],
    },
  }),
  makePair({
    day: DAY6,
    slot: 18,
    pos: "형",
    de: {
      headword: "großzügig",
      meaning: "관대한, 후한, 아낌없는",
      synonyms: ["freigebig", "generös", "tolerant"],
      examples: [
        {
          de: "Sie sind wirklich ganz besonders großzügig.",
          ko: "당신은 정말 특별히 관대하시네요.",
        },
        {
          de: "Er hat uns großzügig geholfen.",
          ko: "그는 우리에게 아낌없이 도와주었다.",
        },
      ],
      derivatives: [
        { word: "die Großzügigkeit", pos: "명", meaning: "관대함, 너그러움" },
      ],
    },
    en: {
      headword: "generous / open-handed",
      meaning: ["großzügig"],
      synonyms: ["liberal", "magnanimous"],
      examples: [
        {
          en: "You are truly especially generous.",
          de: "Sie sind wirklich ganz besonders großzügig.",
        },
        {
          en: "He helped us generously.",
          de: "Er hat uns großzügig geholfen.",
        },
      ],
    },
  }),
];

const DAY7 = 7;
const DATE7 = "2026-11-09";

/** DAY 07 */
const day07Pairs = [
  makePair({
    day: DAY7,
    slot: 0,
    pos: "형",
    de: {
      headword: "gewiss",
      meaning: "어떤, 일정한; 확실한 (여기서는 「어떤·특정한」)",
      synonyms: ["bestimmt", "manche", "sicher"],
      examples: [
        {
          de: "Gewisse Operationen dauern nie länger als eine bestimmte Zeit.",
          ko: "어떤 연산들은 정해진 시간보다 절대 오래 걸리지 않는다.",
        },
        {
          de: "In gewissen Fällen ist das erlaubt.",
          ko: "어떤 경우에는 그게 허용된다.",
        },
      ],
      derivatives: [
        {
          word: "gewisse",
          pos: "형",
          meaning: "gewiss의 변화형 (복수·여성 등)",
        },
        {
          word: "das Gewissen",
          pos: "명",
          meaning: "양심 (철자 비슷, 다른 단어)",
        },
      ],
    },
    en: {
      headword: "certain / some",
      meaning: ["gewiss", "gewisse"],
      synonyms: ["particular", "sure"],
      examples: [
        {
          en: "Certain operations never take longer than a set amount of time.",
          de: "Gewisse Operationen dauern nie länger als eine bestimmte Zeit.",
        },
        {
          en: "In certain cases that is allowed.",
          de: "In gewissen Fällen ist das erlaubt.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 1,
    pos: "형",
    de: {
      headword: "ambitioniert",
      meaning: "야심 찬, 도전적인, (목표가) 높게 잡힌",
      synonyms: ["ehrgeizig", "anspruchsvoll"],
      examples: [
        {
          de: "Meine Schätzung wird ambitionierter, aber auf jeden Fall schlechter.",
          ko: "내 추정은 더 야심 차게 되겠지만, 어쨌든 더 나빠질 거야.",
        },
        {
          de: "Das ist ein ambitioniertes Ziel.",
          ko: "그건 야심 찬 목표다.",
        },
      ],
      derivatives: [
        { word: "die Ambition", pos: "명", meaning: "야심, 포부" },
      ],
    },
    en: {
      headword: "ambitious",
      meaning: ["ambitioniert"],
      synonyms: ["aspiring", "demanding"],
      examples: [
        {
          en: "My estimate will get more ambitious, but definitely worse.",
          de: "Meine Schätzung wird ambitionierter, aber auf jeden Fall schlechter.",
        },
        {
          en: "That is an ambitious goal.",
          de: "Das ist ein ambitioniertes Ziel.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 2,
    pos: "동",
    de: {
      headword: "eintakten",
      meaning: "(일정·계획에) 짜 넣다, 스케줄에 맞추다, 타임라인에 배치하다",
      synonyms: ["einplanen", "terminieren", "einteilen"],
      examples: [
        {
          de: "Vorgesetzte fragen nach der Dauer, um eure Arbeit eintakten zu können.",
          ko: "상사가 기간을 묻는 건, 너희 일을 일정에 짜 넣기 위해서다.",
        },
        {
          de: "Wir müssen die Aufgaben besser eintakten.",
          ko: "우리는 업무를 일정에 더 잘 짜 넣어야 한다.",
        },
      ],
      derivatives: [
        { word: "der Takt", pos: "명", meaning: "박자, 주기, (업무) 리듬" },
      ],
    },
    en: {
      headword: "schedule / slot into a plan",
      meaning: ["eintakten"],
      synonyms: ["plan in", "fit into the timeline"],
      examples: [
        {
          en: "Managers ask about duration so they can schedule your work.",
          de: "Vorgesetzte fragen nach der Dauer, um eure Arbeit eintakten zu können.",
        },
        {
          en: "We need to schedule the tasks better.",
          de: "Wir müssen die Aufgaben besser eintakten.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 3,
    pos: "구",
    de: {
      headword: "unter Umständen",
      meaning: "경우에 따라서는, 어쩌면, 상황에 따라",
      synonyms: ["möglicherweise", "gegebenenfalls", "vielleicht"],
      examples: [
        {
          de: "Unter Umständen würde so ein Betriebssystem sagen, dass es die Liefergarantie nicht einhalten kann.",
          ko: "경우에 따라 그런 운영체제는 납품 보증을 지킬 수 없다고 말할 것이다.",
        },
        {
          de: "Das kann unter Umständen teuer werden.",
          ko: "그건 경우에 따라 비싸질 수 있다.",
        },
      ],
      derivatives: [
        {
          word: "der Umstand",
          pos: "명",
          meaning: "사정, 상황 (복수: die Umstände)",
        },
      ],
    },
    en: {
      headword: "under certain circumstances / possibly",
      meaning: ["unter Umständen", "Umständen"],
      synonyms: ["possibly", "as the case may be"],
      examples: [
        {
          en: "Under certain circumstances such an operating system would say it cannot meet the delivery guarantee.",
          de: "Unter Umständen würde so ein Betriebssystem sagen, dass es die Liefergarantie nicht einhalten kann.",
        },
        {
          en: "That could possibly get expensive.",
          de: "Das kann unter Umständen teuer werden.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 4,
    pos: "명",
    de: {
      headword: "die Liefergarantie",
      meaning: "납품 보증, 납기·공급 보장",
      synonyms: ["die Lieferzusage", "die Lieferversprechen"],
      examples: [
        {
          de: "Das System kann die Liefergarantie nicht einhalten.",
          ko: "그 시스템은 납품 보증을 지킬 수 없다.",
        },
        {
          de: "Wir geben eine Liefergarantie von 48 Stunden.",
          ko: "우리는 48시간 납품 보증을 한다.",
        },
      ],
      derivatives: [
        { word: "liefern", pos: "동", meaning: "납품하다, 공급하다" },
        { word: "die Garantie", pos: "명", meaning: "보증, 보장" },
      ],
    },
    en: {
      headword: "delivery guarantee",
      meaning: ["die Liefergarantie"],
      synonyms: ["delivery commitment"],
      examples: [
        {
          en: "The system cannot meet the delivery guarantee.",
          de: "Das System kann die Liefergarantie nicht einhalten.",
        },
        {
          en: "We give a delivery guarantee of 48 hours.",
          de: "Wir geben eine Liefergarantie von 48 Stunden.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 5,
    pos: "동",
    de: {
      headword: "einhalten",
      meaning: "(약속·기한·규칙 등을) 지키다, 준수하다",
      synonyms: ["befolgen", "erfüllen", "einhalten von"],
      examples: [
        {
          de: "Die Liefergarantie einhalten.",
          ko: "납품 보증을 지키다.",
        },
        {
          de: "Wir müssen den Termin einhalten.",
          ko: "우리는 기한을 지켜야 한다.",
        },
      ],
      derivatives: [
        {
          word: "die Einhaltung",
          pos: "명",
          meaning: "준수, 이행",
        },
      ],
    },
    en: {
      headword: "keep / meet / comply with",
      meaning: ["einhalten"],
      synonyms: ["adhere to", "observe"],
      examples: [
        {
          en: "Meet the delivery guarantee.",
          de: "Die Liefergarantie einhalten.",
        },
        {
          en: "We have to meet the deadline.",
          de: "Wir müssen den Termin einhalten.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 6,
    pos: "동",
    de: {
      headword: "überschreiten",
      meaning: "(한도·기한·선 등을) 넘다, 초과하다",
      synonyms: ["übersteigen", "hinausgehen über"],
      examples: [
        {
          de: "Manchmal ist es besser, einen Job abzubrechen, als die Lieferzeit zu überschreiten.",
          ko: "납품 기한을 넘기는 것보다 작업을 중단하는 편이 나을 때도 있다.",
        },
        {
          de: "Wir dürfen das Budget nicht überschreiten.",
          ko: "우리는 예산을 초과해서는 안 된다.",
        },
      ],
      derivatives: [
        {
          word: "die Überschreitung",
          pos: "명",
          meaning: "초과, 위반",
        },
        {
          word: "die Lieferzeit",
          pos: "명",
          meaning: "납품 기한, 배송 기간",
        },
      ],
    },
    en: {
      headword: "exceed / go beyond / overrun",
      meaning: ["überschreiten"],
      synonyms: ["surpass", "overstep"],
      examples: [
        {
          en: "Sometimes it's better to cancel a job than to exceed the delivery time.",
          de: "Manchmal ist es besser, einen Job abzubrechen, als die Lieferzeit zu überschreiten.",
        },
        {
          en: "We must not exceed the budget.",
          de: "Wir dürfen das Budget nicht überschreiten.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 7,
    pos: "부",
    de: {
      headword: "dementsprechend",
      meaning: "그에 따라, 그에 상응하여, 따라서",
      synonyms: ["entsprechend", "demnach", "folglich"],
      examples: [
        {
          de: "Dementsprechend gibt es in der Informatik Bedarf an Echtzeitbetriebssystemen.",
          ko: "그에 따라 정보학에서도 실시간 운영체제에 대한 수요가 있다.",
        },
        {
          de: "Die Lage ist ernst. Dementsprechend müssen wir handeln.",
          ko: "상황이 심각하다. 그에 맞게 행동해야 한다.",
        },
      ],
      derivatives: [
        { word: "entsprechend", pos: "형/부", meaning: "해당하는, 그에 맞게" },
      ],
    },
    en: {
      headword: "accordingly / correspondingly",
      meaning: ["dementsprechend"],
      synonyms: ["therefore", "as a result"],
      examples: [
        {
          en: "Accordingly, there is a need for real-time operating systems in computer science.",
          de: "Dementsprechend gibt es in der Informatik Bedarf an Echtzeitbetriebssystemen.",
        },
        {
          en: "The situation is serious. Accordingly, we must act.",
          de: "Die Lage ist ernst. Dementsprechend müssen wir handeln.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 8,
    pos: "형",
    de: {
      headword: "zeitkritisch",
      meaning: "시간에 민감한, 시간 제약이 큰, 실시간성이 중요한",
      synonyms: ["dringend", "zeitabhängig", "echtzeitkritisch"],
      examples: [
        {
          de: "Überall, wo es richtig zeitkritisch ist.",
          ko: "정말로 시간에 민감한 모든 곳에서.",
        },
        {
          de: "Das ist eine zeitkritische Aufgabe.",
          ko: "그건 시간에 민감한 작업이다.",
        },
      ],
      derivatives: [
        { word: "die Zeit", pos: "명", meaning: "시간" },
        { word: "kritisch", pos: "형", meaning: "중요한, 위급한, 비판적인" },
      ],
    },
    en: {
      headword: "time-critical",
      meaning: ["zeitkritisch"],
      synonyms: ["time-sensitive", "urgent"],
      examples: [
        {
          en: "Wherever things are really time-critical.",
          de: "Überall, wo es richtig zeitkritisch ist.",
        },
        {
          en: "That is a time-critical task.",
          de: "Das ist eine zeitkritische Aufgabe.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 9,
    pos: "동",
    de: {
      headword: "liefern",
      meaning: [
        "납품하다, 공급하다",
        "(기술) 결과를 내다, (연산·작업을) 제시간에 완료·전달하다",
      ],
      synonyms: ["bereitstellen", "erbringen", "abgeben"],
      examples: [
        {
          de: "Wenn eine Realtime-Aufgabe ihre Operation nicht rechtzeitig liefern kann.",
          ko: "실시간 작업이 연산을 제시간에 끝내지(결과를 내지) 못하면.",
        },
        {
          de: "Die Funktion liefert einen Fehlercode.",
          ko: "그 함수는 에러 코드를 반환한다.",
        },
      ],
      derivatives: [
        {
          word: "ein Ergebnis liefern",
          pos: "구",
          meaning: "결과를 내다",
        },
        {
          word: "rechtzeitig liefern",
          pos: "구",
          meaning: "제시간에 내다/완료하다",
        },
      ],
    },
    en: {
      headword: "deliver / produce / return",
      meaning: ["liefern"],
      synonyms: ["provide", "yield"],
      examples: [
        {
          en: "If a real-time task cannot deliver its operation on time.",
          de: "Wenn eine Realtime-Aufgabe ihre Operation nicht rechtzeitig liefern kann.",
        },
        {
          en: "The function returns an error code.",
          de: "Die Funktion liefert einen Fehlercode.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 10,
    pos: "형",
    de: {
      headword: "geneigt",
      meaning: "마음이 기울어진, ~할 마음이 있는, 솔깃한 (zu etwas geneigt sein)",
      synonyms: ["bereit", "willig", "aufgelegt"],
      examples: [
        {
          de: "Haushaltsroboter — wäre das ein Ding für euch? Ich bin extrem geneigt.",
          ko: "가사 로봇 — 너희한테 괜찮은 아이디어야? 나는 엄청 솔깃해.",
        },
        {
          de: "Ich bin geneigt, dem Vorschlag zuzustimmen.",
          ko: "그 제안에 동의하고 싶은 마음이다.",
        },
      ],
      derivatives: [
        {
          word: "zu etwas geneigt sein",
          pos: "구",
          meaning: "~할 마음이 있다, ~에 끌린다",
        },
        { word: "die Neigung", pos: "명", meaning: "성향, 기호, 경사" },
      ],
    },
    en: {
      headword: "inclined / tempted / up for it",
      meaning: ["geneigt", "geneigt sein"],
      synonyms: ["willing", "disposed"],
      examples: [
        {
          en: "Household robots — would that be a thing for you? I'm extremely inclined.",
          de: "Haushaltsroboter — wäre das ein Ding für euch? Ich bin extrem geneigt.",
        },
        {
          en: "I'm inclined to agree with the proposal.",
          de: "Ich bin geneigt, dem Vorschlag zuzustimmen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 11,
    pos: "명",
    de: {
      headword: "der Despot",
      meaning: "독재자, 전제 군주, (비유) 독단적으로 군림하는 사람",
      synonyms: ["der Diktator", "der Tyrann"],
      examples: [
        {
          de: "Wenn ich ein Despot wäre …",
          ko: "내가 독재자라면 …",
        },
        {
          de: "Er regiert wie ein Despot.",
          ko: "그는 독재자처럼 군림한다.",
        },
      ],
      derivatives: [
        { word: "despotisch", pos: "형", meaning: "독재적인, 전제적인" },
        { word: "der Despotismus", pos: "명", meaning: "전제 정치, 독재" },
      ],
    },
    en: {
      headword: "despot / tyrant",
      meaning: ["der Despot"],
      synonyms: ["dictator", "autocrat"],
      examples: [
        {
          en: "If I were a despot …",
          de: "Wenn ich ein Despot wäre …",
        },
        {
          en: "He rules like a despot.",
          de: "Er regiert wie ein Despot.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 12,
    pos: "형/부",
    de: {
      headword: "kalkulatorisch",
      meaning: "계산상으로, 원가·손익 계산상, 산술적으로",
      synonyms: ["rechnerisch", "kostenmäßig"],
      examples: [
        {
          de: "Es muss nur ein bisschen günstiger sein als die Dienstleistungskraft — kalkulatorisch.",
          ko: "서비스 인력보다 조금만 더 저렴하면 된다 — 계산상으로.",
        },
        {
          de: "Kalkulatorisch lohnt sich das nicht.",
          ko: "계산상으로는 수지가 안 맞는다.",
        },
      ],
      derivatives: [
        { word: "kalkulieren", pos: "동", meaning: "계산하다, 견적 내다" },
        { word: "die Kalkulation", pos: "명", meaning: "원가 계산, 견적" },
      ],
    },
    en: {
      headword: "in accounting terms / on paper (cost-wise)",
      meaning: ["kalkulatorisch"],
      synonyms: ["calculatively", "cost-wise"],
      examples: [
        {
          en: "It only needs to be a bit cheaper than service labor — on paper.",
          de: "Es muss nur ein bisschen günstiger sein als die Dienstleistungskraft — kalkulatorisch.",
        },
        {
          en: "On paper, it doesn't pay off.",
          de: "Kalkulatorisch lohnt sich das nicht.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 13,
    pos: "구",
    de: {
      headword: "jemanden unter Druck setzen",
      meaning: "누구에게 압력을 가하다, 압박하다",
      synonyms: ["unter Druck setzen", "bedrängen", "drängen"],
      examples: [
        {
          de: "Vorgesetzte fragen nicht, um euch unter Druck zu setzen.",
          ko: "상사가 묻는 건 너희를 압박하려는 게 아니다.",
        },
        {
          de: "Setz mich bitte nicht unter Druck.",
          ko: "나한테 압박 주지 마.",
        },
      ],
      derivatives: [
        { word: "der Druck", pos: "명", meaning: "압력, 압박" },
        {
          word: "unter Druck stehen",
          pos: "구",
          meaning: "압박을 받다, 스트레스를 받다",
        },
      ],
    },
    en: {
      headword: "put someone under pressure",
      meaning: ["jemanden unter Druck setzen"],
      synonyms: ["pressure", "lean on"],
      examples: [
        {
          en: "Managers aren't asking in order to put you under pressure.",
          de: "Vorgesetzte fragen nicht, um euch unter Druck zu setzen.",
        },
        {
          en: "Please don't put me under pressure.",
          de: "Setz mich bitte nicht unter Druck.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 14,
    pos: "명",
    de: {
      headword: "die Augenwischerei",
      meaning: "눈가림, 생색내기, 기만적인 보여주기식 행동",
      synonyms: ["die Täuschung", "das Blendwerk", "Schwindel"],
      examples: [
        {
          de: "Das ist reine Augenwischerei.",
          ko: "그건 순수한 눈가림이야.",
        },
        {
          de: "Ohne konkrete Maßnahmen bleibt das Augenwischerei.",
          ko: "구체적인 조치 없이는 그건 보여주기식에 불과하다.",
        },
      ],
      derivatives: [
        {
          word: "jemandem Sand in die Augen streuen",
          pos: "구",
          meaning: "눈을 가리다, 속이려 하다 (비슷한 뉘앙스)",
        },
      ],
    },
    en: {
      headword: "smoke and mirrors / window dressing",
      meaning: ["die Augenwischerei"],
      synonyms: ["deception", "eyewash"],
      examples: [
        {
          en: "That's pure smoke and mirrors.",
          de: "Das ist reine Augenwischerei.",
        },
        {
          en: "Without concrete measures, that remains window dressing.",
          de: "Ohne konkrete Maßnahmen bleibt das Augenwischerei.",
        },
      ],
    },
  }),
  makePair({
    day: DAY7,
    slot: 15,
    pos: "명",
    de: {
      headword: "die Rechtsdurchsetzung",
      meaning: "법 집행, 권리·법의 관철, 법적 강제력의 실현",
      synonyms: ["die Rechtsdurchsetzungskraft", "die Durchsetzung des Rechts"],
      examples: [
        {
          de: "Leider können wir uns auf die Rechtsdurchsetzung nicht ausreichend verlassen.",
          ko: "안타깝게도 우리는 법 집행에 충분히 의존할 수 없다.",
        },
        {
          de: "Ohne wirksame Rechtsdurchsetzung bleiben Regeln wirkungslos.",
          ko: "실효성 있는 법 집행이 없으면 규칙은 무력해진다.",
        },
      ],
      derivatives: [
        { word: "das Recht", pos: "명", meaning: "법, 권리" },
        { word: "durchsetzen", pos: "동", meaning: "관철하다, 관철시키다" },
      ],
    },
    en: {
      headword: "law enforcement / enforcement of rights",
      meaning: ["die Rechtsdurchsetzung"],
      synonyms: ["legal enforcement"],
      examples: [
        {
          en: "Unfortunately, we cannot rely sufficiently on law enforcement.",
          de: "Leider können wir uns auf die Rechtsdurchsetzung nicht ausreichend verlassen.",
        },
        {
          en: "Without effective enforcement of the law, rules remain ineffective.",
          de: "Ohne wirksame Rechtsdurchsetzung bleiben Regeln wirkungslos.",
        },
      ],
    },
  }),
];

const DAY8 = 8;
const DATE8 = "2026-11-27";

/** DAY 08 */
const day08Pairs = [
  makePair({
    day: DAY8,
    slot: 0,
    pos: "동/구",
    de: {
      headword: "jucken (fig.) / Das juckt mich nicht",
      meaning:
        "(비유) 신경 쓰다 / 관심 있다 — 보통 부정·수사 의문: 신경 안 쓰다, 관심 없다",
      synonyms: ["interessieren", "kümmern", "egal sein"],
      examples: [
        {
          de: "Das juckt mich nicht.",
          ko: "그건 나 신경 안 써. / 난 그거 관심 없어.",
        },
        {
          de: "Das juckt ihn nicht.",
          ko: "그 사람은 그거 신경 안 써.",
        },
        {
          de: "Wen juckt's?",
          ko: "누가 신경 쓰는데? / 그게 뭐가 중요해?",
        },
        {
          de: "Ihn juckt's eh nicht. / Ihn juckt's ja eigentlich eh nicht.",
          ko: "걔는 어차피 신경 안 써. / 걔는 사실 어차피 신경 안 써.",
        },
      ],
      derivatives: [
        {
          word: "es juckt jemanden (nicht)",
          pos: "구",
          meaning: "누가 (~에) 신경 쓰다(안 쓰다)",
        },
        {
          word: "eh / eigentlich eh",
          pos: "부",
          meaning: "어차피 / 사실 어차피",
        },
      ],
    },
    en: {
      headword: "not care / couldn't care less (fig. jucken)",
      meaning: ["jucken (fig.)", "Das juckt mich nicht"],
      synonyms: ["not bother", "not interest"],
      examples: [
        {
          en: "I don't care about that. / That doesn't bother me.",
          de: "Das juckt mich nicht.",
        },
        {
          en: "He doesn't care about that.",
          de: "Das juckt ihn nicht.",
        },
        {
          en: "Who cares? / Why does that matter?",
          de: "Wen juckt's?",
        },
        {
          en: "He doesn't care anyway. / He basically doesn't care anyway.",
          de: "Ihn juckt's eh nicht. / Ihn juckt's ja eigentlich eh nicht.",
        },
      ],
    },
  }),
];

const DAY9 = 9;
const DATE9 = "2026-08-20";
const TOPIC9 = "System Call, Dateisystem, Treiber";

/**
 * DAY 09 — Betriebssystem 2-2 (20260820)
 * 출처: 20260820_Deutsch_B2.md 전체 + 녹취록 본론
 * 목표: 문장 통째로 암기 → System Call 30초 독일어 설명
 * Day 10+ : scripts/import-deutsch-b2-days.mjs 로 생성
 */
const day09Pairs = [
  makePair({
    day: DAY9,
    slot: 0,
    pos: "명",
    de: {
      headword: "der Systemaufruf / System Call",
      meaning:
        "시스템 호출 — 커널이 제공하는, User-Space에서 호출하는 함수·인터페이스",
      synonyms: ["der System Call", "die Kernel-Funktion"],
      examples: [
        {
          de: "System Calls sind Funktionen, die der Kernel bereitstellt.",
          ko: "System Call은 커널이 제공하는 함수들이다.",
        },
        {
          de: "Der Sinn ist, dass nicht jedes Programm alles verändern kann.",
          ko: "요점은 모든 프로그램이 무엇이든 바꿀 수 없게 하려는 것이다.",
        },
      ],
      derivatives: [
        { word: "aufrufen", pos: "동", meaning: "호출하다" },
        { word: "der Kernel", pos: "명", meaning: "커널" },
      ],
    },
    en: {
      headword: "system call",
      meaning: ["der Systemaufruf", "System Call"],
      synonyms: ["kernel call"],
      examples: [
        {
          en: "System calls are functions provided by the kernel.",
          de: "System Calls sind Funktionen, die der Kernel bereitstellt.",
        },
        {
          en: "The point is that not every program can change everything.",
          de: "Der Sinn ist, dass nicht jedes Programm alles verändern kann.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 1,
    pos: "동",
    de: {
      headword: "bereitstellen",
      meaning: "제공하다, 마련해 두다",
      synonyms: ["zur Verfügung stellen", "anbieten"],
      examples: [
        {
          de: "Der Kernel stellt Funktionen bereit, die vom User aufgerufen werden können.",
          ko: "커널은 사용자가 호출할 수 있는 함수들을 제공한다.",
        },
        {
          de: "Der Treiber stellt eine interne Schnittstelle bereit.",
          ko: "드라이버는 내부 인터페이스를 제공한다.",
        },
      ],
      derivatives: [
        { word: "die Bereitstellung", pos: "명", meaning: "제공, 준비" },
      ],
    },
    en: {
      headword: "provide / make available",
      meaning: ["bereitstellen"],
      synonyms: ["supply", "offer"],
      examples: [
        {
          en: "The kernel provides functions that can be called by the user.",
          de: "Der Kernel stellt Funktionen bereit, die vom User aufgerufen werden können.",
        },
        {
          en: "The driver provides an internal interface.",
          de: "Der Treiber stellt eine interne Schnittstelle bereit.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 2,
    pos: "부/구",
    de: {
      headword: "angenommen",
      meaning: "가정하건대, ~라고 가정하면 (학술 가정 틀)",
      synonyms: ["gesetzt den Fall", "unter der Annahme"],
      examples: [
        {
          de: "Angenommen, es gäbe keinen System Call…",
          ko: "가정하건대 System Call이 없다면…",
        },
        {
          de: "Angenommen, es gäbe keinen Treiber, dann müsste jedes Programm den Controller selbst bedienen.",
          ko: "드라이버가 없다고 가정하면, 모든 프로그램이 컨트롤러를 직접 다뤄야 할 것이다.",
        },
      ],
      derivatives: [
        {
          word: "davon ausgehen, dass",
          pos: "구",
          meaning: "~라고 전제하다 / 가정하다",
        },
      ],
    },
    en: {
      headword: "assuming / suppose",
      meaning: ["angenommen"],
      synonyms: ["suppose that", "let's assume"],
      examples: [
        {
          en: "Assuming there were no system call…",
          de: "Angenommen, es gäbe keinen System Call…",
        },
        {
          en: "Assuming there were no driver, every program would have to operate the controller itself.",
          de: "Angenommen, es gäbe keinen Treiber, dann müsste jedes Programm den Controller selbst bedienen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 3,
    pos: "명",
    de: {
      headword: "das Dateisystem",
      meaning: "파일시스템 — 디스크의 0과 1을 어떤 규칙으로 조직할지 정함",
      synonyms: ["das Filesystem", "NTFS", "ext4"],
      examples: [
        {
          de: "Das Dateisystem legt fest, wie Nullen und Einsen organisiert sind.",
          ko: "파일시스템은 0과 1이 어떻게 조직되는지를 정한다.",
        },
        {
          de: "Das heißt, das Dateisystem legt diese Regeln fest.",
          ko: "즉, 파일시스템이 그 규칙들을 정한다.",
        },
      ],
      derivatives: [
        { word: "festlegen", pos: "동", meaning: "규정하다, 정하다" },
        { word: "die Partition", pos: "명", meaning: "파티션" },
      ],
    },
    en: {
      headword: "file system / filesystem",
      meaning: ["das Dateisystem"],
      synonyms: ["FS"],
      examples: [
        {
          en: "The file system defines how zeros and ones are organized.",
          de: "Das Dateisystem legt fest, wie Nullen und Einsen organisiert sind.",
        },
        {
          en: "That means the file system sets these rules.",
          de: "Das heißt, das Dateisystem legt diese Regeln fest.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 4,
    pos: "부/구",
    de: {
      headword: "zuallererst … sonst",
      meaning: "무엇보다 먼저 … 그렇지 않으면",
      synonyms: ["zuerst … sonst", "als Erstes … ansonsten"],
      examples: [
        {
          de: "Zuallererst muss das Programm die Regeln kennen, sonst hat es keine Chance.",
          ko: "무엇보다 프로그램이 규칙을 알아야 한다. 아니면 기회가 없다.",
        },
        {
          de: "Zuallererst braucht man Rechte, sonst scheitert der Aufruf.",
          ko: "무엇보다 권한이 필요하다. 아니면 호출이 실패한다.",
        },
      ],
    },
    en: {
      headword: "first of all … otherwise",
      meaning: ["zuallererst … sonst"],
      synonyms: ["first … or else"],
      examples: [
        {
          en: "First of all the program must know the rules, otherwise it has no chance.",
          de: "Zuallererst muss das Programm die Regeln kennen, sonst hat es keine Chance.",
        },
        {
          en: "First of all you need permissions, otherwise the call fails.",
          de: "Zuallererst braucht man Rechte, sonst scheitert der Aufruf.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 5,
    pos: "전/구",
    de: {
      headword: "je nach",
      meaning: "~에 따라(서)",
      synonyms: ["abhängig von", "entsprechend"],
      examples: [
        {
          de: "Je nach Hardware-Architektur ist das unterschiedlich organisiert.",
          ko: "하드웨어 아키텍처에 따라 다르게 구성된다.",
        },
        {
          de: "Je nach Dateisystem unterscheidet sich die Struktur.",
          ko: "파일시스템에 따라 구조가 달라진다.",
        },
      ],
    },
    en: {
      headword: "depending on / according to",
      meaning: ["je nach"],
      synonyms: ["based on"],
      examples: [
        {
          en: "Depending on the hardware architecture, it is organized differently.",
          de: "Je nach Hardware-Architektur ist das unterschiedlich organisiert.",
        },
        {
          en: "Depending on the file system, the structure differs.",
          de: "Je nach Dateisystem unterscheidet sich die Struktur.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 6,
    pos: "동",
    de: {
      headword: "übersetzen (auf)",
      meaning: "(요청·추상적 호출을) ~로 변환·번역하다",
      synonyms: ["umsetzen", "übertragen"],
      examples: [
        {
          de: "Das Betriebssystem übersetzt die Anfrage auf eine treiberspezifische Anweisung.",
          ko: "운영체제는 그 요청을 드라이버 고유의 명령으로 변환한다.",
        },
        {
          de: "So übersetzt das OS eure abstrakte System-Call-Anfrage auf eine treiberspezifische Anweisung.",
          ko: "그렇게 OS가 추상적인 System Call 요청을 드라이버 전용 명령으로 바꾼다.",
        },
      ],
      derivatives: [
        { word: "die Anweisung", pos: "명", meaning: "명령, 지시" },
        { word: "abstrakt", pos: "형", meaning: "추상적인" },
      ],
    },
    en: {
      headword: "translate / map (onto)",
      meaning: ["übersetzen (auf)"],
      synonyms: ["convert", "map to"],
      examples: [
        {
          en: "The operating system translates the request into a driver-specific instruction.",
          de: "Das Betriebssystem übersetzt die Anfrage auf eine treiberspezifische Anweisung.",
        },
        {
          en: "This is how the OS maps your abstract system-call request onto a driver-specific instruction.",
          de: "So übersetzt das OS eure abstrakte System-Call-Anfrage auf eine treiberspezifische Anweisung.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 7,
    pos: "구",
    de: {
      headword: "es geht (nicht) darum, zu…",
      meaning: "요점은 ~하는 것이다 / ~하는 게 아니다",
      synonyms: ["es kommt darauf an", "der Punkt ist"],
      examples: [
        {
          de: "Es geht nicht darum, die schönste Präsentation zu machen, sondern die Inhalte zu zeigen.",
          ko: "예쁜 발표를 하는 게 아니라, 내용을 보여주는 게 요점이다.",
        },
        {
          de: "Es geht darum, den System Call zu verstehen.",
          ko: "요점은 System Call을 이해하는 것이다.",
        },
      ],
    },
    en: {
      headword: "it's (not) about…",
      meaning: ["es geht (nicht) darum, zu…"],
      synonyms: ["the point is"],
      examples: [
        {
          en: "It's not about making the nicest presentation, but about showing the content.",
          de: "Es geht nicht darum, die schönste Präsentation zu machen, sondern die Inhalte zu zeigen.",
        },
        {
          en: "It's about understanding the system call.",
          de: "Es geht darum, den System Call zu verstehen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 8,
    pos: "명",
    de: {
      headword: "der Treiber",
      meaning: "드라이버 — 특정 컨트롤러 명령을 알고 OS와 하드웨어를 연결",
      synonyms: ["der Gerätetreiber", "device driver"],
      examples: [
        {
          de: "Der Treiber redet dann mit dem Controller.",
          ko: "그러고 나서 드라이버가 컨트롤러와 대화한다.",
        },
        {
          de: "Für den Festplattencontroller gibt es einen entsprechenden Treiber.",
          ko: "디스크 컨트롤러에는 그에 맞는 드라이버가 있다.",
        },
      ],
      derivatives: [
        { word: "der Controller", pos: "명", meaning: "(디스크) 컨트롤러" },
        { word: "die Schnittstelle", pos: "명", meaning: "인터페이스" },
      ],
    },
    en: {
      headword: "driver / device driver",
      meaning: ["der Treiber"],
      synonyms: ["device driver"],
      examples: [
        {
          en: "The driver then talks to the controller.",
          de: "Der Treiber redet dann mit dem Controller.",
        },
        {
          en: "There is a corresponding driver for the disk controller.",
          de: "Für den Festplattencontroller gibt es einen entsprechenden Treiber.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 9,
    pos: "동",
    de: {
      headword: "ansteuern",
      meaning: "제어하다, 구동하다, (하드웨어를) 대상으로 명령을 보내다",
      synonyms: ["steuern", "ansteuern von"],
      examples: [
        {
          de: "Der Controller weiß, wie er die einzelnen Festplatten ansteuert.",
          ko: "컨트롤러는 개별 디스크를 어떻게 제어하는지 안다.",
        },
        {
          de: "Manchmal muss man diese Register über CPU-Instruktionen ansteuern.",
          ko: "때로는 이 레지스터들을 CPU 명령으로 제어해야 한다.",
        },
      ],
      derivatives: [
        { word: "das Register", pos: "명", meaning: "레지스터" },
        { word: "bedienen", pos: "동", meaning: "다루다, 조작하다" },
      ],
    },
    en: {
      headword: "control / drive / address (hardware)",
      meaning: ["ansteuern"],
      synonyms: ["actuate", "drive"],
      examples: [
        {
          en: "The controller knows how to drive the individual hard disks.",
          de: "Der Controller weiß, wie er die einzelnen Festplatten ansteuert.",
        },
        {
          en: "Sometimes you have to address these registers via CPU instructions.",
          de: "Manchmal muss man diese Register über CPU-Instruktionen ansteuern.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 10,
    pos: "동",
    de: {
      headword: "zusammenfassen",
      meaning: "요약하다",
      synonyms: ["resümieren", "kurz wiedergeben"],
      examples: [
        {
          de: "Ich fasse mal kurz zusammen, weil die Antworten ein bisschen länger waren.",
          ko: "답이 좀 길어서 짧게 요약할게.",
        },
        {
          de: "Ich fasse kurz zusammen, was der Kernel übernimmt.",
          ko: "커널이 무엇을 맡는지 짧게 요약한다.",
        },
      ],
      derivatives: [
        { word: "die Zusammenfassung", pos: "명", meaning: "요약" },
      ],
    },
    en: {
      headword: "summarize",
      meaning: ["zusammenfassen"],
      synonyms: ["sum up", "recap"],
      examples: [
        {
          en: "I'll briefly summarize, because the answers were a bit long.",
          de: "Ich fasse mal kurz zusammen, weil die Antworten ein bisschen länger waren.",
        },
        {
          en: "I'll briefly summarize what the kernel takes over.",
          de: "Ich fasse kurz zusammen, was der Kernel übernimmt.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 11,
    pos: "동/구",
    de: {
      headword: "stoßen auf",
      meaning: "(문제·어려움에) 부딪히다, 마주치다",
      synonyms: ["treffen auf", "geraten in"],
      examples: [
        {
          de: "Ich bin neugierig, auf was für Probleme ihr gestoßen seid.",
          ko: "어떤 문제에 부딪혔는지 궁금하다.",
        },
        {
          de: "Darüber bin ich auch schon gestolpert.",
          ko: "나도 거기서 걸려 넘어져 봤다. (= 같은 문제를 겪음)",
        },
      ],
      derivatives: [
        {
          word: "stolpern über",
          pos: "동/구",
          meaning: "~에 걸려 넘어지다 (문제 겪음의 구어)",
        },
      ],
    },
    en: {
      headword: "run into / come across",
      meaning: ["stoßen auf"],
      synonyms: ["encounter", "hit"],
      examples: [
        {
          en: "I'm curious what kinds of problems you ran into.",
          de: "Ich bin neugierig, auf was für Probleme ihr gestoßen seid.",
        },
        {
          en: "I've stumbled over that before too.",
          de: "Darüber bin ich auch schon gestolpert.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 12,
    pos: "부",
    de: {
      headword: "nichtsdestotrotz",
      meaning: "그럼에도 불구하고",
      synonyms: ["trotzdem", "dennoch", "nichtsdestoweniger"],
      examples: [
        {
          de: "Nichtsdestotrotz muss das Programm mit dem Controller reden.",
          ko: "그럼에도 불구하고 프로그램은 컨트롤러와 대화해야 한다.",
        },
        {
          de: "Nichtsdestotrotz bleibt die Abstraktion nützlich.",
          ko: "그럼에도 추상화는 유용하다.",
        },
      ],
      derivatives: [
        { word: "die Abstraktion", pos: "명", meaning: "추상화" },
      ],
    },
    en: {
      headword: "nonetheless / nevertheless",
      meaning: ["nichtsdestotrotz"],
      synonyms: ["still", "even so"],
      examples: [
        {
          en: "Nonetheless, the program has to talk to the controller.",
          de: "Nichtsdestotrotz muss das Programm mit dem Controller reden.",
        },
        {
          en: "Nonetheless, the abstraction remains useful.",
          de: "Nichtsdestotrotz bleibt die Abstraktion nützlich.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 13,
    pos: "구",
    de: {
      headword: "im Hinterkopf speichern",
      meaning: "일단 머릿속에 넣어 두다, 기억해 두다",
      synonyms: ["sich merken", "im Gedächtnis behalten"],
      examples: [
        {
          de: "Das könnt ihr euch schon mal im Hinterkopf speichern.",
          ko: "그건 일단 머릿속에 넣어 두세요.",
        },
        {
          de: "Speichert euch das Prinzip „Everything is a File“ im Hinterkopf.",
          ko: "„Everything is a File“ 원칙을 머릿속에 넣어 두세요.",
        },
      ],
      derivatives: [
        {
          word: "das Paradigma",
          pos: "명",
          meaning: "패러다임 (Unix: Everything is a File)",
        },
      ],
    },
    en: {
      headword: "keep in the back of your mind",
      meaning: ["im Hinterkopf speichern"],
      synonyms: ["bear in mind", "file away"],
      examples: [
        {
          en: "You can keep that in the back of your mind for now.",
          de: "Das könnt ihr euch schon mal im Hinterkopf speichern.",
        },
        {
          en: "Keep the “Everything is a File” principle in the back of your mind.",
          de: "Speichert euch das Prinzip „Everything is a File“ im Hinterkopf.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 14,
    pos: "부",
    de: {
      headword: "ansonsten",
      meaning: "그렇지 않으면; 그거 말고는 / 그 외에는 (전환)",
      synonyms: ["sonst", "andernfalls", "im Übrigen"],
      examples: [
        {
          de: "Ansonsten lass uns mal so ein bisschen Refreshing und Brainstorming machen.",
          ko: "그거 말고, 잠깐 복습·브레인스토밍 하자.",
        },
        {
          de: "Ansonsten gehen wir zur nächsten Aufgabe über.",
          ko: "그 외에는 다음 과제로 넘어간다.",
        },
      ],
    },
    en: {
      headword: "otherwise / apart from that",
      meaning: ["ansonsten"],
      synonyms: ["other than that", "else"],
      examples: [
        {
          en: "Apart from that, let's do a bit of refreshing and brainstorming.",
          de: "Ansonsten lass uns mal so ein bisschen Refreshing und Brainstorming machen.",
        },
        {
          en: "Otherwise we'll move on to the next task.",
          de: "Ansonsten gehen wir zur nächsten Aufgabe über.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 15,
    pos: "동/구",
    de: {
      headword: "sich beschäftigen mit / zusammenschmeißen",
      meaning:
        "~을 다루다·탐구하다 / (결과·노트를) 한데 합치다 (구어)",
      synonyms: ["sich befassen mit", "zusammenwerfen", "bündeln"],
      examples: [
        {
          de: "Beschäftigt euch damit bitte in Ruhe und schmeißt danach eure Findings zusammen.",
          ko: "차분히 다루고, 나중에 결과를 합쳐라.",
        },
        {
          de: "Findet heraus, wie man System Calls beobachtet, führt ein Programm aus und sucht euch einen heraus.",
          ko: "System Call을 어떻게 관찰하는지 알아보고, 프로그램을 실행한 뒤 하나를 골라라.",
        },
      ],
      derivatives: [
        { word: "beobachten", pos: "동", meaning: "관찰하다" },
        { word: "ausführen", pos: "동", meaning: "실행하다" },
        {
          word: "sich entscheiden für",
          pos: "구",
          meaning: "~을 선택하다",
        },
      ],
    },
    en: {
      headword: "work on / deal with · throw together",
      meaning: ["sich beschäftigen mit", "zusammenschmeißen"],
      synonyms: ["engage with", "pool"],
      examples: [
        {
          en: "Please work on it calmly and then throw your findings together.",
          de: "Beschäftigt euch damit bitte in Ruhe und schmeißt danach eure Findings zusammen.",
        },
        {
          en: "Find out how to observe system calls, run a program, and pick one out.",
          de: "Findet heraus, wie man System Calls beobachtet, führt ein Programm aus und sucht euch einen heraus.",
        },
      ],
    },
  }),
  // —— §1 강의·토론 (나머지) ——
  makePair({
    day: DAY9,
    slot: 16,
    pos: "동/구",
    de: {
      headword: "auffallen / einfallen / raus damit",
      meaning:
        "눈에 띄다 / 생각이 나다 / (구어) 그냥 말해 버려",
      synonyms: ["bemerken", "in den Sinn kommen", "sagen"],
      examples: [
        {
          de: "Falls euch was auffällt oder einfällt, bitte einfach raus damit.",
          ko: "뭔가 눈에 띄거나 생각나면 그냥 말해 주세요.",
        },
        {
          de: "Falls euch ein Fehler auffällt, sagt bitte Bescheid.",
          ko: "오류가 눈에 띄면 알려 주세요.",
        },
      ],
    },
    en: {
      headword: "notice / occur to / spit it out",
      meaning: ["auffallen", "einfallen", "raus damit"],
      synonyms: ["come to mind", "just say it"],
      examples: [
        {
          en: "If anything stands out or occurs to you, please just say it.",
          de: "Falls euch was auffällt oder einfällt, bitte einfach raus damit.",
        },
        {
          en: "If a mistake stands out to you, please let us know.",
          de: "Falls euch ein Fehler auffällt, sagt bitte Bescheid.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 17,
    pos: "동/구",
    de: {
      headword: "sich konzentrieren auf / das braucht kein Mensch",
      meaning: "~에 집중하다 / 그런 건 아무도 필요 없다 (강한 구어)",
      synonyms: ["sich fokussieren auf", "unnötig sein"],
      examples: [
        {
          de: "Konzentriert euch auf die Inhalte — das braucht kein Mensch, eine tolle PowerPoint.",
          ko: "내용에 집중해라. 화려한 PPT는 아무도 필요 없다.",
        },
        {
          de: "Konzentriert euch auf die Argumente, nicht auf das Design.",
          ko: "디자인이 아니라 논거에 집중해라.",
        },
      ],
      derivatives: [
        {
          word: "Das brauche kein Mensch.",
          pos: "구",
          meaning: "그런 거 아무도 필요 없어. (구어)",
        },
      ],
    },
    en: {
      headword: "focus on / nobody needs that",
      meaning: ["sich konzentrieren auf", "das braucht kein Mensch"],
      synonyms: ["concentrate on", "no one needs"],
      examples: [
        {
          en: "Focus on the content — nobody needs a fancy PowerPoint.",
          de: "Konzentriert euch auf die Inhalte — das braucht kein Mensch, eine tolle PowerPoint.",
        },
        {
          en: "Focus on the arguments, not on the design.",
          de: "Konzentriert euch auf die Argumente, nicht auf das Design.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 18,
    pos: "구",
    de: {
      headword: "Sinn ergeben",
      meaning: "말이 되다, 이치에 맞다",
      synonyms: ["sinnvoll sein", "einleuchten"],
      examples: [
        {
          de: "Das hat Sinn ergeben. / Es hat Sinn ergeben.",
          ko: "말이 됐다. / 이치에 맞았다.",
        },
        {
          de: "Die Erklärung hat Sinn ergeben.",
          ko: "그 설명이 이치에 맞았다.",
        },
      ],
    },
    en: {
      headword: "make sense",
      meaning: ["Sinn ergeben"],
      synonyms: ["be sensible", "add up"],
      examples: [
        {
          en: "That made sense.",
          de: "Das hat Sinn ergeben. / Es hat Sinn ergeben.",
        },
        {
          en: "The explanation made sense.",
          de: "Die Erklärung hat Sinn ergeben.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 19,
    pos: "구",
    de: {
      headword: "gerne noch … diskutieren wollen",
      meaning:
        "그걸 좀 더 토론하고 싶다 (구어 이중 조동사 · 공손·탐색적)",
      synonyms: ["noch genauer besprechen", "weiter diskutieren"],
      examples: [
        {
          de: "Ich würde das gerne noch ein bisschen diskutieren wollen.",
          ko: "그걸 좀 더 토론하고 싶다.",
        },
        {
          de: "Ich würde das gerne noch genauer erklären.",
          ko: "그걸 좀 더 자세히 설명하고 싶다.",
        },
      ],
    },
    en: {
      headword: "would like to discuss a bit more",
      meaning: ["gerne noch diskutieren wollen"],
      synonyms: ["want to discuss further"],
      examples: [
        {
          en: "I'd like to discuss that a bit more.",
          de: "Ich würde das gerne noch ein bisschen diskutieren wollen.",
        },
        {
          en: "I'd like to explain that a bit more precisely.",
          de: "Ich würde das gerne noch genauer erklären.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 20,
    pos: "부/구",
    de: {
      headword: "bloß … damit",
      meaning: "그냥·제발 … 하도록 (목적절 damit)",
      synonyms: ["bitte … damit", "einfach … damit"],
      examples: [
        {
          de: "Mach bloß ein paar Pausen, damit ich mithören lassen kann.",
          ko: "잠깐잠깐 쉬어 줘, 내가 온라인에도 들려줄 수 있게.",
        },
        {
          de: "Mach Pausen, damit alle folgen können.",
          ko: "모두가 따라올 수 있게 쉬어 가며 말해.",
        },
      ],
      derivatives: [
        { word: "mithören lassen", pos: "구", meaning: "함께 듣게 하다" },
      ],
    },
    en: {
      headword: "just … so that",
      meaning: ["bloß … damit"],
      synonyms: ["please … so that"],
      examples: [
        {
          en: "Just take a few pauses so I can let others listen in.",
          de: "Mach bloß ein paar Pausen, damit ich mithören lassen kann.",
        },
        {
          en: "Take pauses so everyone can follow.",
          de: "Mach Pausen, damit alle folgen können.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 21,
    pos: "명/구",
    de: {
      headword: "eine Vorstellung von / davon haben",
      meaning: "~에 대한 감·개념·아이디어가 있다",
      synonyms: ["eine Idee von", "sich vorstellen können"],
      examples: [
        {
          de: "Habt ihr eine Vorstellung davon, was das Programm alles machen muss?",
          ko: "프로그램이 뭘 다 해야 할지 감이 있나?",
        },
        {
          de: "Habt ihr eine Vorstellung davon, wie ein Treiber arbeitet?",
          ko: "드라이버가 어떻게 작동하는지 감이 있나?",
        },
      ],
    },
    en: {
      headword: "have an idea / notion of",
      meaning: ["eine Vorstellung von / davon haben"],
      synonyms: ["have a sense of", "picture"],
      examples: [
        {
          en: "Do you have an idea of everything the program has to do?",
          de: "Habt ihr eine Vorstellung davon, was das Programm alles machen muss?",
        },
        {
          en: "Do you have an idea of how a driver works?",
          de: "Habt ihr eine Vorstellung davon, wie ein Treiber arbeitet?",
        },
      ],
    },
  }),
  // —— §2 설명·논리 (나머지) ——
  makePair({
    day: DAY9,
    slot: 22,
    pos: "구",
    de: {
      headword: "das heißt",
      meaning: "즉, 다시 말해 (정의·재진술)",
      synonyms: ["also", "mit anderen Worten", "sprich"],
      examples: [
        {
          de: "Das heißt, das Dateisystem legt diese Regeln fest.",
          ko: "즉, 파일시스템이 그 규칙들을 정한다.",
        },
        {
          de: "Das heißt, der Kernel vermittelt den Zugriff.",
          ko: "즉, 커널이 접근을 중개한다.",
        },
      ],
    },
    en: {
      headword: "that means / i.e.",
      meaning: ["das heißt"],
      synonyms: ["in other words", "namely"],
      examples: [
        {
          en: "That means the file system sets these rules.",
          de: "Das heißt, das Dateisystem legt diese Regeln fest.",
        },
        {
          en: "That means the kernel mediates the access.",
          de: "Das heißt, der Kernel vermittelt den Zugriff.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 23,
    pos: "부",
    de: {
      headword: "unter Umständen",
      meaning: "경우에 따라, 어쩌면 (완곡·가능성)",
      synonyms: ["möglicherweise", "eventuell", "gegebenenfalls"],
      examples: [
        {
          de: "Unter Umständen kommen durchaus mehrere Gruppen dran.",
          ko: "경우에 따라 여러 조가 발표할 수도 있다.",
        },
        {
          de: "Unter Umständen reicht ein Beispiel nicht.",
          ko: "경우에 따라 예시 하나로는 부족하다.",
        },
      ],
    },
    en: {
      headword: "under certain circumstances / possibly",
      meaning: ["unter Umständen"],
      synonyms: ["possibly", "in some cases"],
      examples: [
        {
          en: "Under certain circumstances, several groups may present.",
          de: "Unter Umständen kommen durchaus mehrere Gruppen dran.",
        },
        {
          en: "Under certain circumstances, one example isn't enough.",
          de: "Unter Umständen reicht ein Beispiel nicht.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 24,
    pos: "구",
    de: {
      headword: "davon ausgehen, dass",
      meaning: "~라고 전제하다 / 가정하다",
      synonyms: ["annehmen, dass", "voraussetzen, dass"],
      examples: [
        {
          de: "Wir gehen jetzt davon aus, dass auf der Festplatte NTFS liegt.",
          ko: "이제 디스크에 NTFS가 있다고 가정한다.",
        },
        {
          de: "Wir gehen davon aus, dass der Kernel den Zugriff prüft.",
          ko: "커널이 접근을 검사한다고 전제한다.",
        },
      ],
    },
    en: {
      headword: "assume that / proceed on the assumption that",
      meaning: ["davon ausgehen, dass"],
      synonyms: ["assume", "take as given"],
      examples: [
        {
          en: "We'll now assume that NTFS is on the hard disk.",
          de: "Wir gehen jetzt davon aus, dass auf der Festplatte NTFS liegt.",
        },
        {
          en: "We assume that the kernel checks the access.",
          de: "Wir gehen davon aus, dass der Kernel den Zugriff prüft.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 25,
    pos: "동",
    de: {
      headword: "gestalten / sich gestalten als",
      meaning: "(시간을·연습을) 구성·운용하다 / ~로 나타난다",
      synonyms: ["organisieren", "sich erweisen als"],
      examples: [
        {
          de: "Das gestaltet sich als kleine Herausforderung.",
          ko: "그게 작은 난관으로 나타난다.",
        },
        {
          de: "Ich werde die Zeit ein bisschen locker gestalten.",
          ko: "시간을 좀 느슨하게 운용하겠다.",
        },
        {
          de: "Wir gestalten die Übung praxisnah.",
          ko: "연습을 실무에 가깝게 구성한다.",
        },
      ],
    },
    en: {
      headword: "shape / turn out as",
      meaning: ["gestalten", "sich gestalten als"],
      synonyms: ["organize", "prove to be"],
      examples: [
        {
          en: "That turns out to be a small challenge.",
          de: "Das gestaltet sich als kleine Herausforderung.",
        },
        {
          en: "I'll keep the timing a bit loose.",
          de: "Ich werde die Zeit ein bisschen locker gestalten.",
        },
        {
          en: "We'll design the exercise to be practical.",
          de: "Wir gestalten die Übung praxisnah.",
        },
      ],
    },
  }),
  // —— §3 전공 명사 ——
  makePair({
    day: DAY9,
    slot: 26,
    pos: "명",
    de: {
      headword: "der Kernel",
      meaning: "커널 — OS 핵심, System Call을 제공",
      synonyms: ["der Betriebssystemkern"],
      examples: [
        {
          de: "System Calls sind Funktionen, die der Kernel bereitstellt und die vom User-Space aufgerufen werden können.",
          ko: "System Call은 커널이 제공하고 User-Space에서 호출할 수 있는 함수들이다.",
        },
        {
          de: "Die Aufgabe übernimmt der Kernel.",
          ko: "그 일은 커널이 맡는다.",
        },
      ],
    },
    en: {
      headword: "kernel",
      meaning: ["der Kernel"],
      synonyms: ["OS kernel"],
      examples: [
        {
          en: "System calls are functions the kernel provides and that can be called from user space.",
          de: "System Calls sind Funktionen, die der Kernel bereitstellt und die vom User-Space aufgerufen werden können.",
        },
        {
          en: "The kernel takes over the task.",
          de: "Die Aufgabe übernimmt der Kernel.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 27,
    pos: "명",
    de: {
      headword: "der Controller",
      meaning: "(디스크) 컨트롤러 — 개별 디스크를 제어하고 레지스터로 조작됨",
      synonyms: ["der Festplattencontroller"],
      examples: [
        {
          de: "Es gibt in der Regel einen Controller, der weiß, wie er die einzelnen Festplatten ansteuert, und der über Register bedient wird.",
          ko: "보통 개별 디스크를 어떻게 제어하는지 알고, 레지스터로 조작되는 컨트롤러가 있다.",
        },
        {
          de: "Nichtsdestotrotz muss das Programm mit dem Controller reden.",
          ko: "그럼에도 프로그램은 컨트롤러와 대화해야 한다.",
        },
      ],
    },
    en: {
      headword: "controller (disk)",
      meaning: ["der Controller"],
      synonyms: ["disk controller"],
      examples: [
        {
          en: "There's usually a controller that knows how to drive the disks and is operated via registers.",
          de: "Es gibt in der Regel einen Controller, der weiß, wie er die einzelnen Festplatten ansteuert, und der über Register bedient wird.",
        },
        {
          en: "Nonetheless, the program has to talk to the controller.",
          de: "Nichtsdestotrotz muss das Programm mit dem Controller reden.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 28,
    pos: "명",
    de: {
      headword: "das Register",
      meaning: "레지스터 — 컨트롤러 명령을 넣는 제어용 저장 위치",
      synonyms: ["das Steuerregister"],
      examples: [
        {
          de: "Diese Controller-Befehle steuert man über Register.",
          ko: "이런 컨트롤러 명령은 레지스터로 제어한다.",
        },
        {
          de: "Manchmal muss man diese Register über CPU-Instruktionen ansteuern.",
          ko: "때로는 이 레지스터들을 CPU 명령으로 제어해야 한다.",
        },
      ],
    },
    en: {
      headword: "register",
      meaning: ["das Register"],
      synonyms: ["control register"],
      examples: [
        {
          en: "You control these controller commands via registers.",
          de: "Diese Controller-Befehle steuert man über Register.",
        },
        {
          en: "Sometimes you have to address these registers via CPU instructions.",
          de: "Manchmal muss man diese Register über CPU-Instruktionen ansteuern.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 29,
    pos: "명",
    de: {
      headword: "die Schnittstelle",
      meaning: "인터페이스 — OS 내부에서 드라이버가 제공하는 연결면",
      synonyms: ["das Interface", "die API"],
      examples: [
        {
          de: "Der Treiber wird über eine interne Schnittstelle im Betriebssystem angesteuert.",
          ko: "드라이버는 OS 내부 인터페이스를 통해 구동된다.",
        },
        {
          de: "Der Treiber stellt eine interne Schnittstelle bereit.",
          ko: "드라이버는 내부 인터페이스를 제공한다.",
        },
      ],
    },
    en: {
      headword: "interface",
      meaning: ["die Schnittstelle"],
      synonyms: ["API", "internal interface"],
      examples: [
        {
          en: "The driver is controlled via an internal interface in the OS.",
          de: "Der Treiber wird über eine interne Schnittstelle im Betriebssystem angesteuert.",
        },
        {
          en: "The driver provides an internal interface.",
          de: "Der Treiber stellt eine interne Schnittstelle bereit.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 30,
    pos: "명",
    de: {
      headword: "die Partition",
      meaning: "파티션 — 디스크를 나누는 구간 (파일시스템 규칙의 일부)",
      synonyms: ["der Festplattenabschnitt"],
      examples: [
        {
          de: "Das Dateisystem sagt, wo Partitionen anfangen und wo ein Ordner oder eine Datei beginnt.",
          ko: "파일시스템은 파티션이 어디서 시작하고, 폴더·파일이 어디서 시작하는지 말한다.",
        },
      ],
      derivatives: [
        { word: "der Block", pos: "명", meaning: "블록 (ASR 오류: Blog → Block)" },
      ],
    },
    en: {
      headword: "partition",
      meaning: ["die Partition"],
      synonyms: ["disk partition"],
      examples: [
        {
          en: "The file system says where partitions start and where a folder or file begins.",
          de: "Das Dateisystem sagt, wo Partitionen anfangen und wo ein Ordner oder eine Datei beginnt.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 31,
    pos: "명",
    de: {
      headword: "der Block",
      meaning: "블록 — 디스크 데이터가 조직되는 단위 (전사: Blog → Block)",
      synonyms: ["der Datenblock"],
      examples: [
        {
          de: "Die Organisation trägt dazu bei und ist an Blöcken organisiert.",
          ko: "그 구성이 조직에 기여하고, 블록 단위로 짜여 있다.",
        },
        {
          de: "Der Controller versteht Befehle wie: lies mir folgenden Block.",
          ko: "컨트롤러는 「다음 블록을 읽어 줘」 같은 명령을 이해한다.",
        },
      ],
    },
    en: {
      headword: "block",
      meaning: ["der Block"],
      synonyms: ["data block"],
      examples: [
        {
          en: "That organization contributes and is arranged in blocks.",
          de: "Die Organisation trägt dazu bei und ist an Blöcken organisiert.",
        },
        {
          en: "The controller understands commands like: read the following block for me.",
          de: "Der Controller versteht Befehle wie: lies mir folgenden Block.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 32,
    pos: "명",
    de: {
      headword: "die Abstraktion",
      meaning: "추상화 — System Call의 핵심 이점 (복잡한 하드웨어를 감춤)",
      synonyms: ["die Vereinfachung", "die Abstraktionsebene"],
      examples: [
        {
          de: "Wie glücklich sind wir doch, wenn wir eine Funktion bekommen, der wir einfach eine Datei übergeben können — und das Betriebssystem bringt die Bytes an die richtige Stelle.",
          ko: "파일만 넘기면 되는 함수를 받을 때 얼마나 다행인가 — OS가 바이트를 제자리에 가져다 준다.",
        },
        {
          de: "Nichtsdestotrotz bleibt die Abstraktion nützlich.",
          ko: "그럼에도 추상화는 유용하다.",
        },
      ],
    },
    en: {
      headword: "abstraction",
      meaning: ["die Abstraktion"],
      synonyms: ["layer of abstraction"],
      examples: [
        {
          en: "How glad we are when we get a function we can simply pass a file to — and the OS puts the bytes in the right place.",
          de: "Wie glücklich sind wir doch, wenn wir eine Funktion bekommen, der wir einfach eine Datei übergeben können — und das Betriebssystem bringt die Bytes an die richtige Stelle.",
        },
        {
          en: "Nonetheless, the abstraction remains useful.",
          de: "Nichtsdestotrotz bleibt die Abstraktion nützlich.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 33,
    pos: "명",
    de: {
      headword: "das Paradigma / Everything is a File",
      meaning:
        "패러다임 — Unix: 파일 아닌 것도 파일처럼 다룬다",
      synonyms: ["das Prinzip", "das Modell"],
      examples: [
        {
          de: "„Everything is a File“ ist ein interessantes Unix-Paradigma: eigentlich ist jede Interaktion so, als wäre sie mit einer Datei — auch wenn es keine Datei ist.",
          ko: "„Everything is a File“은 흥미로운 Unix 패러다임이다: 파일이 아니어도 모든 상호작용이 파일과 하듯 이뤄진다.",
        },
        {
          de: "Wenn man sich tausendmal das Gleiche implementiert, zahlt das auf „Don't repeat yourself“ ein.",
          ko: "같은 걸 천 번 구현하면, 그건 „Don't repeat yourself“에 해당한다.",
        },
      ],
      derivatives: [
        {
          word: "auf etwas einzahlen",
          pos: "구",
          meaning: "(원칙·가치에) 기여하다 / 해당하다",
        },
      ],
    },
    en: {
      headword: "paradigm / Everything is a File",
      meaning: ["das Paradigma", "Everything is a File"],
      synonyms: ["principle", "model"],
      examples: [
        {
          en: "“Everything is a File” is an interesting Unix paradigm: every interaction is as if with a file — even when it isn't one.",
          de: "„Everything is a File“ ist ein interessantes Unix-Paradigma: eigentlich ist jede Interaktion so, als wäre sie mit einer Datei — auch wenn es keine Datei ist.",
        },
        {
          en: "If you implement the same thing a thousand times, that feeds into “Don't repeat yourself.”",
          de: "Wenn man sich tausendmal das Gleiche implementiert, zahlt das auf „Don't repeat yourself“ ein.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 34,
    pos: "명",
    de: {
      headword: "die Implementierungsdetails",
      meaning: "구현 세부사항 — 조직·블록 등 구체적 구현 이야기",
      synonyms: ["die Umsetzungsdetails", "technische Details"],
      examples: [
        {
          de: "Jetzt geht's um Implementierungsdetails — wie diese Organisation passiert.",
          ko: "이제 구현 세부사항이다 — 그 조직이 어떻게 이뤄지는지.",
        },
      ],
    },
    en: {
      headword: "implementation details",
      meaning: ["die Implementierungsdetails"],
      synonyms: ["technical details"],
      examples: [
        {
          en: "Now it's about implementation details — how this organization happens.",
          de: "Jetzt geht's um Implementierungsdetails — wie diese Organisation passiert.",
        },
      ],
    },
  }),
  // —— §3 전공 동사·구 ——
  makePair({
    day: DAY9,
    slot: 35,
    pos: "동",
    de: {
      headword: "aufrufen",
      meaning: "호출하다",
      synonyms: ["callen", "starten"],
      examples: [
        {
          de: "User-Programme rufen System Calls auf.",
          ko: "사용자 프로그램이 System Call을 호출한다.",
        },
        {
          de: "Der Sinn und Zweck ist, dass nicht jedes Programm alles verändern kann.",
          ko: "목적·의미는 모든 프로그램이 무엇이든 바꿀 수 없게 하려는 것이다.",
        },
      ],
    },
    en: {
      headword: "call / invoke",
      meaning: ["aufrufen"],
      synonyms: ["invoke", "call"],
      examples: [
        {
          en: "User programs call system calls.",
          de: "User-Programme rufen System Calls auf.",
        },
        {
          en: "The point and purpose is that not every program can change everything.",
          de: "Der Sinn und Zweck ist, dass nicht jedes Programm alles verändern kann.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 36,
    pos: "동",
    de: {
      headword: "übernehmen",
      meaning: "맡다, 인수하다",
      synonyms: ["erledigen", "auf sich nehmen"],
      examples: [
        {
          de: "Die Aufgabe übernimmt der Kernel.",
          ko: "그 일은 커널이 맡는다.",
        },
        {
          de: "Angenommen, es gäbe keinen System Call, mit dem ich in eine Datei schreiben kann, dann wäre das jetzt die Aufgabe ganz allein von diesem Programm.",
          ko: "파일에 쓰는 System Call이 없다면, 그건 이제 온전히 그 프로그램만의 일이 될 것이다.",
        },
      ],
    },
    en: {
      headword: "take over / handle",
      meaning: ["übernehmen"],
      synonyms: ["assume", "take on"],
      examples: [
        {
          en: "The kernel takes over the task.",
          de: "Die Aufgabe übernimmt der Kernel.",
        },
        {
          en: "Assuming there were no system call to write to a file, that would then be entirely this program's job alone.",
          de: "Angenommen, es gäbe keinen System Call, mit dem ich in eine Datei schreiben kann, dann wäre das jetzt die Aufgabe ganz allein von diesem Programm.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 37,
    pos: "동/구",
    de: {
      headword: "interagieren mit",
      meaning: "~와 상호작용하다",
      synonyms: ["umgehen mit", "kommunizieren mit"],
      examples: [
        {
          de: "Das Programm muss mit dem Dateisystem interagieren.",
          ko: "프로그램은 파일시스템과 상호작용해야 한다.",
        },
      ],
    },
    en: {
      headword: "interact with",
      meaning: ["interagieren mit"],
      synonyms: ["deal with", "communicate with"],
      examples: [
        {
          en: "The program has to interact with the file system.",
          de: "Das Programm muss mit dem Dateisystem interagieren.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 38,
    pos: "동",
    de: {
      headword: "festlegen",
      meaning: "규정하다, 정하다",
      synonyms: ["bestimmen", "definieren"],
      examples: [
        {
          de: "Das Dateisystem legt die Regeln fest.",
          ko: "파일시스템이 규칙을 정한다.",
        },
        {
          de: "Ihr werdet wahrscheinlich nicht überrascht sein, dass diese Nullen und Einsen nach gewissen Regeln organisiert sind — und diese Regeln legt das Dateisystem fest.",
          ko: "0과 1이 어떤 규칙으로 조직된다는 데 아마 놀라지 않을 것이다 — 그 규칙은 파일시스템이 정한다.",
        },
      ],
    },
    en: {
      headword: "define / lay down",
      meaning: ["festlegen"],
      synonyms: ["set", "determine"],
      examples: [
        {
          en: "The file system lays down the rules.",
          de: "Das Dateisystem legt die Regeln fest.",
        },
        {
          en: "You probably won't be surprised that these zeros and ones are organized by certain rules — and the file system sets those rules.",
          de: "Ihr werdet wahrscheinlich nicht überrascht sein, dass diese Nullen und Einsen nach gewissen Regeln organisiert sind — und diese Regeln legt das Dateisystem fest.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 39,
    pos: "동/구",
    de: {
      headword: "navigieren durch",
      meaning: "~을 통해 탐색하다 / 길을 찾다",
      synonyms: ["sich bewegen durch", "durchsuchen"],
      examples: [
        {
          de: "Man navigiert durch das Dateisystem über diese Regeln.",
          ko: "이 규칙들을 통해 파일시스템을 탐색한다.",
        },
      ],
    },
    en: {
      headword: "navigate through",
      meaning: ["navigieren durch"],
      synonyms: ["move through", "browse"],
      examples: [
        {
          en: "You navigate through the file system via these rules.",
          de: "Man navigiert durch das Dateisystem über diese Regeln.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 40,
    pos: "동",
    de: {
      headword: "bedienen",
      meaning: "다루다, 조작하다",
      synonyms: ["steuern", "handhaben"],
      examples: [
        {
          de: "Der Controller will bedient werden.",
          ko: "컨트롤러는 조작되길 원한다.",
        },
        {
          de: "Angenommen, es gäbe keinen Treiber, dann müsste jedes Programm den Controller selbst bedienen.",
          ko: "드라이버가 없다면 모든 프로그램이 컨트롤러를 직접 다뤄야 할 것이다.",
        },
      ],
    },
    en: {
      headword: "operate / handle",
      meaning: ["bedienen"],
      synonyms: ["control", "handle"],
      examples: [
        {
          en: "The controller wants to be operated.",
          de: "Der Controller will bedient werden.",
        },
        {
          en: "Assuming there were no driver, every program would have to operate the controller itself.",
          de: "Angenommen, es gäbe keinen Treiber, dann müsste jedes Programm den Controller selbst bedienen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 41,
    pos: "구",
    de: {
      headword: "sich verantwortlich fühlen für",
      meaning: "~를 담당하다 (강의 구어: 컨트롤러가 디스크를 ‘책임’)",
      synonyms: ["zuständig sein für", "verantwortlich sein für"],
      examples: [
        {
          de: "Ein Controller fühlt sich für die Festplatten verantwortlich.",
          ko: "컨트롤러는 디스크들을 담당한다. (강의 구어)",
        },
      ],
    },
    en: {
      headword: "feel responsible for / be in charge of",
      meaning: ["sich verantwortlich fühlen für"],
      synonyms: ["be responsible for"],
      examples: [
        {
          en: "A controller feels responsible for the hard disks.",
          de: "Ein Controller fühlt sich für die Festplatten verantwortlich.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 42,
    pos: "동",
    de: {
      headword: "abnehmen",
      meaning: "(일을) 대신 처리해 주다, 덜어 주다",
      synonyms: ["abnehmen von", "ersparen"],
      examples: [
        {
          de: "Eine Bibliothek nimmt uns viel Arbeit ab.",
          ko: "라이브러리가 우리 일을 많이 덜어 준다.",
        },
        {
          de: "Im Zweifel müssten wir das Instruktionsset der CPU kennen, wenn wir keine Bibliothek haben, die uns Arbeit abnimmt.",
          ko: "우리를 대신해 줄 라이브러리가 없으면, 경우에 따라 CPU 명령어 세트까지 알아야 한다.",
        },
      ],
    },
    en: {
      headword: "take (work) off someone's hands",
      meaning: ["abnehmen"],
      synonyms: ["spare", "relieve of"],
      examples: [
        {
          en: "A library takes a lot of work off our hands.",
          de: "Eine Bibliothek nimmt uns viel Arbeit ab.",
        },
        {
          en: "In doubt we'd need to know the CPU instruction set if we have no library that takes work off our hands.",
          de: "Im Zweifel müssten wir das Instruktionsset der CPU kennen, wenn wir keine Bibliothek haben, die uns Arbeit abnimmt.",
        },
      ],
    },
  }),
  // —— §4 구어·관용 ——
  makePair({
    day: DAY9,
    slot: 43,
    pos: "구",
    de: {
      headword: "ein alter Hut",
      meaning: "식상한 얘기, 이미 아는 것 (농담·가벼움)",
      synonyms: ["nichts Neues", "bekannt"],
      examples: [
        {
          de: "Das ist für euch alles ein alter Hut.",
          ko: "너희에게는 다 식상한 얘기다.",
        },
      ],
    },
    en: {
      headword: "old hat / nothing new",
      meaning: ["ein alter Hut"],
      synonyms: ["familiar ground"],
      examples: [
        {
          en: "That's all old hat for you.",
          de: "Das ist für euch alles ein alter Hut.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 44,
    pos: "동/구",
    de: {
      headword: "stolpern über",
      meaning: "~에 걸려 넘어지다 (= 같은 문제를 겪다, 공감)",
      synonyms: ["stoßen auf", "Probleme haben mit"],
      examples: [
        {
          de: "Darüber bin ich auch schon gestolpert.",
          ko: "나도 거기서 걸려 넘어져 봤다.",
        },
        {
          de: "Ist jemand über das Tastaturproblem schon mal gestolpert?",
          ko: "키보드 문제에 이미 걸려 본 사람 있나?",
        },
      ],
    },
    en: {
      headword: "stumble over / run into",
      meaning: ["stolpern über"],
      synonyms: ["hit the same issue"],
      examples: [
        {
          en: "I've stumbled over that before too.",
          de: "Darüber bin ich auch schon gestolpert.",
        },
        {
          en: "Has anyone stumbled over the keyboard problem before?",
          de: "Ist jemand über das Tastaturproblem schon mal gestolpert?",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 45,
    pos: "구",
    de: {
      headword: "jemandem auf den Keks gehen",
      meaning: "누구를 짜증 나게 하다 (구어·경고)",
      synonyms: ["nerven", "lästig werden"],
      examples: [
        {
          de: "Geht niemandem auf den Keks.",
          ko: "아무도 짜증 나게 하지 마.",
        },
      ],
    },
    en: {
      headword: "get on someone's nerves",
      meaning: ["jemandem auf den Keks gehen"],
      synonyms: ["annoy", "bug"],
      examples: [
        {
          en: "Don't get on anyone's nerves.",
          de: "Geht niemandem auf den Keks.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 46,
    pos: "형/구",
    de: {
      headword: "flott (sein) / Seid flott beim Thema",
      meaning: "빠르게, 재빠르게 — 주제 빨리빨리 (독촉)",
      synonyms: ["schnell", "zügig"],
      examples: [
        {
          de: "Seid flott beim Thema.",
          ko: "주제 빨리빨리.",
        },
      ],
    },
    en: {
      headword: "be quick / snappy on the topic",
      meaning: ["flott", "Seid flott beim Thema"],
      synonyms: ["be quick"],
      examples: [
        {
          en: "Be quick on the topic.",
          de: "Seid flott beim Thema.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 47,
    pos: "구",
    de: {
      headword: "Ich habe nur zwei Augen",
      meaning: "한 번에 다 못 본다 (채팅+화면+교실 · 유머)",
      synonyms: ["nicht alles gleichzeitig sehen"],
      examples: [
        {
          de: "Ich habe nur zwei Augen.",
          ko: "눈은 두 개뿐이야. (한 번에 다 못 봄)",
        },
        {
          de: "Wenn ihr wahrgenommen werden wollt, benutzt die Mikrofone — ich habe nur zwei Augen.",
          ko: "눈에 띄고 싶으면 마이크를 써라 — 난 눈이 두 개뿐이다.",
        },
      ],
    },
    en: {
      headword: "I only have two eyes",
      meaning: ["Ich habe nur zwei Augen"],
      synonyms: ["I can't watch everything at once"],
      examples: [
        {
          en: "I only have two eyes.",
          de: "Ich habe nur zwei Augen.",
        },
        {
          en: "If you want to be noticed, use the mics — I only have two eyes.",
          de: "Wenn ihr wahrgenommen werden wollt, benutzt die Mikrofone — ich habe nur zwei Augen.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 48,
    pos: "구",
    de: {
      headword: "mein Gehirn wird resettet",
      meaning: "누가 끼어들면 말이 끊긴다 (구어 은유)",
      synonyms: ["den Faden verlieren", "aus dem Konzept bringen"],
      examples: [
        {
          de: "Warte, mein Gehirn wird resettet.",
          ko: "잠깐, 머리가 리셋된다. (말 끊김)",
        },
        {
          de: "Sobald jemand anfängt zu reden, wird mein Gehirn resettet und dann verliere ich meinen Satz.",
          ko: "누가 말하기 시작하면 머리가 리셋되고 문장을 잃어버린다.",
        },
      ],
    },
    en: {
      headword: "my brain gets reset",
      meaning: ["mein Gehirn wird resettet"],
      synonyms: ["lose my train of thought"],
      examples: [
        {
          en: "Wait, my brain is getting reset.",
          de: "Warte, mein Gehirn wird resettet.",
        },
        {
          en: "As soon as someone starts talking, my brain gets reset and I lose my sentence.",
          de: "Sobald jemand anfängt zu reden, wird mein Gehirn resettet und dann verliere ich meinen Satz.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 49,
    pos: "동/구",
    de: {
      headword: "Bytes reinpusten",
      meaning: "바이트를 그냥 불어넣다 (= 쉽게 쓰다, 비유)",
      synonyms: ["Bytes schreiben", "Daten schicken"],
      examples: [
        {
          de: "Wir können dann da einfach Bytes reinpusten und das Betriebssystem bringt sie an die richtige Stelle.",
          ko: "그냥 바이트를 불어넣으면 OS가 제자리에 가져다 준다.",
        },
      ],
    },
    en: {
      headword: "blow / dump bytes in",
      meaning: ["Bytes reinpusten"],
      synonyms: ["just write bytes"],
      examples: [
        {
          en: "Then we can just dump bytes in and the OS puts them in the right place.",
          de: "Wir können dann da einfach Bytes reinpusten und das Betriebssystem bringt sie an die richtige Stelle.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 50,
    pos: "구",
    de: {
      headword: "raus sein",
      meaning: "(발표·일정에서) 빠지다, 제외되다 (구어)",
      synonyms: ["ausgeschlossen sein", "nicht dran kommen"],
      examples: [
        {
          de: "Die Offline-Gruppe ist heute raus.",
          ko: "오늘 오프라인 조는 발표 제외.",
        },
      ],
    },
    en: {
      headword: "be out / sit this one out",
      meaning: ["raus sein"],
      synonyms: ["be excluded"],
      examples: [
        {
          en: "The offline group is out today.",
          de: "Die Offline-Gruppe ist heute raus.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 51,
    pos: "구",
    de: {
      headword: "Wir kriegen das hin. / hinbekommen",
      meaning: "우리가 해낼 수 있어 / 해내다 (격려)",
      synonyms: ["schaffen", "hinbekommen"],
      examples: [
        {
          de: "Wir kriegen das hin.",
          ko: "우리가 해낼 수 있어.",
        },
        {
          de: "Ich glaube, wir kriegen das hin, uns selber einzusortieren.",
          ko: "우리끼리 알아서 자리 잡는 거, 해낼 수 있을 거야.",
        },
      ],
    },
    en: {
      headword: "we'll manage / get it done",
      meaning: ["Wir kriegen das hin", "hinbekommen"],
      synonyms: ["we'll figure it out"],
      examples: [
        {
          en: "We'll manage / We'll get it done.",
          de: "Wir kriegen das hin.",
        },
        {
          en: "I think we'll manage to sort ourselves out.",
          de: "Ich glaube, wir kriegen das hin, uns selber einzusortieren.",
        },
      ],
    },
  }),
  // —— §5 과제 지시문 동사 묶음 ——
  makePair({
    day: DAY9,
    slot: 52,
    pos: "동/구",
    de: {
      headword: "beobachten / ausführen / sich anschauen",
      meaning: "관찰하다 / 실행하다 / 살펴보다 (과제 동사)",
      synonyms: ["untersuchen", "starten", "betrachten"],
      examples: [
        {
          de: "Findet auf einem Linux-System einen Weg, wie ihr System Calls von Programmen, die gerade ausgeführt werden, beobachten könnt.",
          ko: "Linux에서 실행 중인 프로그램의 System Call을 관찰할 방법을 찾아라.",
        },
        {
          de: "Führt ein Programm aus, schaut euch an, welche System Calls dabei auftreten.",
          ko: "프로그램을 실행하고, 어떤 System Call이 나오는지 살펴봐라.",
        },
      ],
    },
    en: {
      headword: "observe / run / look at",
      meaning: ["beobachten", "ausführen", "sich anschauen"],
      synonyms: ["examine", "execute", "inspect"],
      examples: [
        {
          en: "On a Linux system, find a way to observe system calls of programs that are currently running.",
          de: "Findet auf einem Linux-System einen Weg, wie ihr System Calls von Programmen, die gerade ausgeführt werden, beobachten könnt.",
        },
        {
          en: "Run a program and look at which system calls occur.",
          de: "Führt ein Programm aus, schaut euch an, welche System Calls dabei auftreten.",
        },
      ],
    },
  }),
  makePair({
    day: DAY9,
    slot: 53,
    pos: "동/구",
    de: {
      headword: "sich herausuchen / verstehen / sich entscheiden für",
      meaning: "(하나를) 골라내다 / 이해하다 / ~을 선택하다",
      synonyms: ["auswählen", "begreifen", "wählen"],
      examples: [
        {
          de: "Sucht euch einen heraus und versucht, ihn zu verstehen.",
          ko: "하나를 골라서 이해해 봐라.",
        },
        {
          de: "Danach schmeißt in der Gruppe eure Findings zusammen und entscheidet euch für das schönste Beispiel.",
          ko: "그다음 그룹에서 결과를 합치고 가장 좋은 예를 골라라.",
        },
      ],
    },
    en: {
      headword: "pick out / understand / decide on",
      meaning: [
        "sich herausuchen",
        "verstehen",
        "sich entscheiden für",
      ],
      synonyms: ["choose", "grasp", "opt for"],
      examples: [
        {
          en: "Pick one out and try to understand it.",
          de: "Sucht euch einen heraus und versucht, ihn zu verstehen.",
        },
        {
          en: "Then throw your findings together in the group and decide on the nicest example.",
          de: "Danach schmeißt in der Gruppe eure Findings zusammen und entscheidet euch für das schönste Beispiel.",
        },
      ],
    },
  }),
];

/** 새 날짜 추가: 이 배열에 { day, date, pairs, topic? } 만 push
 *  BS Deutsch B2 녹취록 Day 10+ 는 scripts/import-deutsch-b2-days.mjs 로 생성
 */
const dayVocabDaySources = [
  { day: DAY, date: DATE, pairs: day01Pairs },
  { day: DAY2, date: DATE2, pairs: day02Pairs },
  { day: DAY3, date: DATE3, pairs: day03Pairs },
  { day: DAY4, date: DATE4, pairs: day04Pairs },
  { day: DAY5, date: DATE5, pairs: day05Pairs },
  { day: DAY6, date: DATE6, pairs: day06Pairs },
  { day: DAY7, date: DATE7, pairs: day07Pairs },
  { day: DAY8, date: DATE8, pairs: day08Pairs },
  { day: DAY9, date: DATE9, topic: TOPIC9, pairs: day09Pairs },
  ...deutschB2DaySources,
];

/** 날짜순 DAY 목록 (번호 0001… 전역 연속) */
export const dayVocabDays = buildChainedDays(dayVocabDaySources);

export const dayVocabDay01 = dayVocabDays[0];
export const dayVocabDay02 = dayVocabDays[1];
export const dayVocabDay03 = dayVocabDays[2];
export const dayVocabDay04 = dayVocabDays[3];
export const dayVocabDay05 = dayVocabDays[4];
export const dayVocabDay06 = dayVocabDays[5];
export const dayVocabDay07 = dayVocabDays[6];
export const dayVocabDay08 = dayVocabDays[7];
export const dayVocabDay09 = dayVocabDays[8];

/** 하위 호환 · 미리보기용 스냅샷 */
export const dayVocabSampleDay = dayVocabDay01.forMode("de-ko");
export const dayVocabEnDeSampleDay = dayVocabDay01.forMode("en-de");

/** mode → day 목록 */
export const dayVocabByMode = {
  "de-ko": dayVocabDays.map((d) => d.forMode("de-ko")),
  "en-de": dayVocabDays.map((d) => d.forMode("en-de")),
};

/** @param {StudyModeId} modeId */
export function listDaysForMode(modeId) {
  const list = dayVocabByMode[modeId] || [];
  return [...list].sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

/**
 * @param {StudyModeId} modeId
 * @param {string} date YYYY-MM-DD
 */
export function findDayByDate(modeId, date) {
  const list = dayVocabByMode[modeId] || [];
  return list.find((d) => d.date === date) || list[0] || null;
}
