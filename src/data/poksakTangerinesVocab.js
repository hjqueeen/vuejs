/**
 * 폭싹 속았수다 (When Life Gives You Tangerines) — DAY 단어장
 * 1–2화 독일어 자막 기반 · 하루 약 30개 · 예문 2개 · B2+ 위주(2화~)
 */

import {
  makePair,
  buildChainedDays,
  STUDY_MODES,
  getStudyMode,
} from "./dayVocabSample.js";

export const POKSAK_VOCAB_BOOK_ID = "book-poksak-tangerines";

export { STUDY_MODES, getStudyMode };

const DAY1 = 1;
const DATE1 = "day-01";
const TOPIC1 = "1화 · 시 쓰기 · 해녀 일상";
const day01Pairs = [
  makePair({
    day: DAY1,
    slot: 0,
    pos: "구",
    de: {
      headword: `sich (keine) Gedanken machen`,
      meaning: `(~에 대해) 너무 걱정하지 않다`,
      examples: [
        { de: `Machen Sie sich nicht zu viele Gedanken.`, ko: `너무 많은 생각을 하지 마세요.` },
        { de: `Mach dir darüber keine Gedanken.`, ko: `그 일로 걱정하지 마.` },
      ],
    },
    en: {
      headword: `not worry too much`,
      meaning: [`sich (keine) Gedanken machen`],
      examples: [
        { en: `Don't worry too much.`, de: `Machen Sie sich nicht zu viele Gedanken.` },
        { en: `Don't worry about that.`, de: `Mach dir darüber keine Gedanken.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 1,
    pos: "구",
    de: {
      headword: `in den Sinn kommen`,
      meaning: `생각이 나다, 떠오르다`,
      examples: [
        { de: `Schreiben Sie, was Ihnen in den Sinn kommt.`, ko: `떠오르는 대로 쓰세요.` },
        { de: `Mir ist gerade etwas in den Sinn gekommen.`, ko: `방금 뭔가 생각이 났어.` },
      ],
    },
    en: {
      headword: `come to mind`,
      meaning: [`in den Sinn kommen`],
      examples: [
        { en: `Write whatever comes to mind.`, de: `Schreiben Sie, was Ihnen in den Sinn kommt.` },
        { en: `Something just came to mind.`, de: `Mir ist gerade etwas in den Sinn gekommen.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 2,
    pos: "구",
    de: {
      headword: `am Herzen liegen`,
      meaning: `마음에 담겨 있다, 소중하다`,
      examples: [
        { de: `Schreiben Sie über das, was Ihnen am Herzen liegt.`, ko: `마음에 담아 둔 것에 대해 쓰세요.` },
        { de: `Meine Familie liegt mir besonders am Herzen.`, ko: `가족이 내게 특히 소중하다.` },
      ],
    },
    en: {
      headword: `be close to one's heart`,
      meaning: [`am Herzen liegen`],
      examples: [
        { en: `Write about what is close to your heart.`, de: `Schreiben Sie über das, was Ihnen am Herzen liegt.` },
        { en: `My family is especially close to my heart.`, de: `Meine Familie liegt mir besonders am Herzen.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 3,
    pos: "명",
    de: {
      headword: `das Gehör`,
      meaning: `청력, 듣는 힘`,
      examples: [
        { de: `Mein Gehör wird auch immer schlechter.`, ko: `내 청력도 점점 나빠지고 있어요.` },
        { de: `Mit dem Alter lässt das Gehör nach.`, ko: `나이가 들면 청력이 떨어진다.` },
      ],
    },
    en: {
      headword: `hearing`,
      meaning: [`das Gehör`],
      examples: [
        { en: `My hearing is getting worse too.`, de: `Mein Gehör wird auch immer schlechter.` },
        { en: `Hearing declines with age.`, de: `Mit dem Alter lässt das Gehör nach.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 4,
    pos: "동",
    de: {
      headword: `wehtun`,
      meaning: `아프다`,
      examples: [
        { de: `Mein Rücken tut so weh.`, ko: `허리가 너무 아파요.` },
        { de: `Tut dir der Kopf weh?`, ko: `머리 아파?` },
      ],
    },
    en: {
      headword: `hurt`,
      meaning: [`wehtun`],
      examples: [
        { en: `My back hurts so much.`, de: `Mein Rücken tut so weh.` },
        { en: `Does your head hurt?`, de: `Tut dir der Kopf weh?` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 5,
    pos: "동",
    de: {
      headword: `besuchen`,
      meaning: `방문하다`,
      examples: [
        { de: `Kommt mich doch mal wieder besuchen.`, ko: `나 좀 다시 보러 와 줘.` },
        { de: `Wir besuchen Oma am Wochenende.`, ko: `주말에 할머니를 방문한다.` },
      ],
    },
    en: {
      headword: `visit`,
      meaning: [`besuchen`],
      examples: [
        { en: `Do come visit me again sometime.`, de: `Kommt mich doch mal wieder besuchen.` },
        { en: `We're visiting grandma this weekend.`, de: `Wir besuchen Oma am Wochenende.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 6,
    pos: "부",
    de: {
      headword: `unbedingt`,
      meaning: `꼭, 반드시`,
      examples: [
        { de: `Was wollen Sie der Welt unbedingt mitteilen?`, ko: `세상에 꼭 전하고 싶은 말이 뭔가요?` },
        { de: `Du musst unbedingt kommen!`, ko: `너 꼭 와야 해!` },
      ],
    },
    en: {
      headword: `absolutely / must`,
      meaning: [`unbedingt`],
      examples: [
        { en: `What do you absolutely want to tell the world?`, de: `Was wollen Sie der Welt unbedingt mitteilen?` },
        { en: `You absolutely have to come!`, de: `Du musst unbedingt kommen!` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 7,
    pos: "동",
    de: {
      headword: `mitteilen`,
      meaning: `알리다, 전하다`,
      examples: [
        { de: `Etwas über sich, Ihr Leben mitteilen.`, ko: `자신과 삶에 대해 전하다.` },
        { de: `Kannst du mir das Ergebnis mitteilen?`, ko: `결과를 알려 줄 수 있어?` },
      ],
    },
    en: {
      headword: `share / tell`,
      meaning: [`mitteilen`],
      examples: [
        { en: `Share something about yourself and your life.`, de: `Etwas über sich, Ihr Leben mitteilen.` },
        { en: `Can you tell me the result?`, de: `Kannst du mir das Ergebnis mitteilen?` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 8,
    pos: "동",
    de: {
      headword: `ahnen`,
      meaning: `짐작하다, 예감하다`,
      examples: [
        { de: `Ich habe auch nicht geahnt, dass…`, ko: `나는 또한 …일 줄 짐작하지 못했다.` },
        { de: `Ich habe schon geahnt, dass etwas nicht stimmt.`, ko: `뭔가 이상하다는 걸 이미 짐작하고 있었다.` },
      ],
    },
    en: {
      headword: `suspect / have an inkling`,
      meaning: [`ahnen`],
      examples: [
        { en: `I also never suspected that…`, de: `Ich habe auch nicht geahnt, dass…` },
        { en: `I already suspected that something was wrong.`, de: `Ich habe schon geahnt, dass etwas nicht stimmt.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 9,
    pos: "구",
    de: {
      headword: `Ich hätte nie gedacht, dass…`,
      meaning: `…일 줄은 꿈에도 몰랐다`,
      examples: [
        { de: `Ich hätte nie gedacht, dass ich mal siebzig würde.`, ko: `내가 일흔이 될 줄은 꿈에도 몰랐다.` },
        { de: `Ich hätte nie gedacht, dass er das schafft.`, ko: `그가 해낼 줄은 꿈에도 몰랐다.` },
      ],
    },
    en: {
      headword: `I never would have thought that…`,
      meaning: [`Ich hätte nie gedacht, dass…`],
      examples: [
        { en: `I never would have thought I'd turn seventy.`, de: `Ich hätte nie gedacht, dass ich mal siebzig würde.` },
        { en: `I never would have thought he'd manage that.`, de: `Ich hätte nie gedacht, dass er das schafft.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 10,
    pos: "구",
    de: {
      headword: `beeil dich`,
      meaning: `서둘러, 빨리 해`,
      examples: [
        { de: `Komm endlich raus, beeil dich.`, ko: `빨리 나와, 서둘러!` },
        { de: `Beeil dich, sonst verpassen wir den Bus!`, ko: `서둘러, 안 그러면 버스 놓쳐!` },
      ],
    },
    en: {
      headword: `hurry up`,
      meaning: [`beeil dich`],
      examples: [
        { en: `Come out already, hurry up!`, de: `Komm endlich raus, beeil dich.` },
        { en: `Hurry up or we'll miss the bus!`, de: `Beeil dich, sonst verpassen wir den Bus!` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 11,
    pos: "구",
    de: {
      headword: `Ist das dein Ernst?`,
      meaning: `진심이야? / 진짜야?`,
      examples: [
        { de: `Ist das dein Ernst? Sind Abalonen wichtiger als ich?`, ko: `진심이야? 전복이 나보다 중요해?` },
        { de: `Ist das dein Ernst? Das glaubst du doch selbst nicht.`, ko: `진심이야? 너도 그걸 믿지는 않잖아.` },
      ],
    },
    en: {
      headword: `Are you serious?`,
      meaning: [`Ist das dein Ernst?`],
      examples: [
        { en: `Are you serious? Are abalone more important than me?`, de: `Ist das dein Ernst? Sind Abalonen wichtiger als ich?` },
        { en: `Are you serious? You don't even believe that yourself.`, de: `Ist das dein Ernst? Das glaubst du doch selbst nicht.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 12,
    pos: "구",
    de: {
      headword: `mit Absicht`,
      meaning: `일부러, 고의로`,
      examples: [
        { de: `Willst du mich etwa mit Absicht ärgern?`, ko: `일부러 약 올리려고 그러는 거야?` },
        { de: `Das habe ich nicht mit Absicht gemacht.`, ko: `일부러 그런 건 아니야.` },
      ],
    },
    en: {
      headword: `on purpose`,
      meaning: [`mit Absicht`],
      examples: [
        { en: `Are you trying to annoy me on purpose?`, de: `Willst du mich etwa mit Absicht ärgern?` },
        { en: `I didn't do that on purpose.`, de: `Das habe ich nicht mit Absicht gemacht.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 13,
    pos: "동",
    de: {
      headword: `ärgern`,
      meaning: `화나게 하다, 약 올리다`,
      examples: [
        { de: `Willst du mich ärgern?`, ko: `날 화나게 하려는 거야?` },
        { de: `Hör auf, deinen Bruder zu ärgern.`, ko: `남동생 약 올리는 거 그만해.` },
      ],
    },
    en: {
      headword: `annoy / upset`,
      meaning: [`ärgern`],
      examples: [
        { en: `Are you trying to annoy me?`, de: `Willst du mich ärgern?` },
        { en: `Stop annoying your brother.`, de: `Hör auf, deinen Bruder zu ärgern.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 14,
    pos: "구",
    de: {
      headword: `jemandem auf die Nerven gehen`,
      meaning: `신경을 건드리다, 귀찮게 하다`,
      examples: [
        { de: `Geh deiner Mutter nicht auf die Nerven.`, ko: `엄마 귀찮게 하지 마.` },
        { de: `Seine Fragen gehen mir langsam auf die Nerven.`, ko: `그 사람 질문이 점점 신경에 거슬려.` },
      ],
    },
    en: {
      headword: `get on someone's nerves`,
      meaning: [`jemandem auf die Nerven gehen`],
      examples: [
        { en: `Don't get on your mother's nerves.`, de: `Geh deiner Mutter nicht auf die Nerven.` },
        { en: `His questions are slowly getting on my nerves.`, de: `Seine Fragen gehen mir langsam auf die Nerven.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 15,
    pos: "명",
    de: {
      headword: `der Sonnenbrand`,
      meaning: `햇볕에 탄 화상`,
      examples: [
        { de: `Aber das ist doch nur ein Sonnenbrand!`, ko: `그건 그냥 햇빛에 탄 거야!` },
        { de: `Nimm Creme mit, sonst bekommst du einen Sonnenbrand.`, ko: `크림 챙겨, 안 그러면 햇볕에 탈 거야.` },
      ],
    },
    en: {
      headword: `sunburn`,
      meaning: [`der Sonnenbrand`],
      examples: [
        { en: `But that's just a sunburn!`, de: `Aber das ist doch nur ein Sonnenbrand!` },
        { en: `Take cream or you'll get a sunburn.`, de: `Nimm Creme mit, sonst bekommst du einen Sonnenbrand.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 16,
    pos: "동",
    de: {
      headword: `merken`,
      meaning: `알아채다, 느끼다`,
      examples: [
        { de: `Bist du die Einzige, die nicht merkt, dass er dich mag?`, ko: `그가 널 좋아하는 걸 너만 모르는 거야?` },
        { de: `Hast du gemerkt, dass sie heute stiller war?`, ko: `오늘 그녀가 더 조용한 거 알아챘어?` },
      ],
    },
    en: {
      headword: `notice`,
      meaning: [`merken`],
      examples: [
        { en: `Are you the only one who doesn't notice he likes you?`, de: `Bist du die Einzige, die nicht merkt, dass er dich mag?` },
        { en: `Did you notice she was quieter today?`, de: `Hast du gemerkt, dass sie heute stiller war?` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 17,
    pos: "동",
    de: {
      headword: `einheiraten`,
      meaning: `시가/장가 들어 결혼하다`,
      examples: [
        { de: `Wenn du bei den Fischhändlern einheiratest…`, ko: `생선 장수네에 시집가면…` },
        { de: `Er hat in eine reiche Familie eingeheiratet.`, ko: `그는 부유한 가문에 장가들었다.` },
      ],
    },
    en: {
      headword: `marry into`,
      meaning: [`einheiraten`],
      examples: [
        { en: `If you marry into the fish traders' family…`, de: `Wenn du bei den Fischhändlern einheiratest…` },
        { en: `He married into a rich family.`, de: `Er hat in eine reiche Familie eingeheiratet.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 18,
    pos: "동",
    de: {
      headword: `nerven`,
      meaning: `짜증 나게 하다`,
      examples: [
        { de: `Die können ganz schön nerven.`, ko: `걔네들 정말 짜증 나게 할 수 있어.` },
        { de: `Hör auf zu nerven!`, ko: `짜증 나게 하지 마!` },
      ],
    },
    en: {
      headword: `get on one's nerves`,
      meaning: [`nerven`],
      examples: [
        { en: `They can really get on your nerves.`, de: `Die können ganz schön nerven.` },
        { en: `Stop being annoying!`, de: `Hör auf zu nerven!` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 19,
    pos: "명",
    de: {
      headword: `die Ohrfeige`,
      meaning: `따귀, 뺨따귀`,
      examples: [
        { de: `Kriegst du dauernd Ohrfeigen?`, ko: `맨날 따귀 맞아?` },
        { de: `Dafür hätte er eine Ohrfeige verdient.`, ko: `그건 따귀 맞아 마땅하다.` },
      ],
    },
    en: {
      headword: `slap (in the face)`,
      meaning: [`die Ohrfeige`],
      examples: [
        { en: `Do you get slapped all the time?`, de: `Kriegst du dauernd Ohrfeigen?` },
        { en: `He would have deserved a slap for that.`, de: `Dafür hätte er eine Ohrfeige verdient.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 20,
    pos: "구",
    de: {
      headword: `einen Korb bekommen`,
      meaning: `차이다, 거절당하다`,
      examples: [
        { de: `Gwan-sik hat schon wieder einen Korb bekommen.`, ko: `관식이 또 차였어.` },
        { de: `Sie hat ihm einen Korb gegeben.`, ko: `그녀가 그를 차 버렸다.` },
      ],
    },
    en: {
      headword: `get rejected / get dumped`,
      meaning: [`einen Korb bekommen`],
      examples: [
        { en: `Gwan-sik got rejected again.`, de: `Gwan-sik hat schon wieder einen Korb bekommen.` },
        { en: `She turned him down.`, de: `Sie hat ihm einen Korb gegeben.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 21,
    pos: "형",
    de: {
      headword: `billig`,
      meaning: `싸게, 싸구려의`,
      examples: [
        { de: `Verkauf sie ja nicht zu billig.`, ko: `너무 싸게 팔지 마.` },
        { de: `Das war ein billiger Trick.`, ko: `그건 싸구려 수작이었어.` },
      ],
    },
    en: {
      headword: `cheap`,
      meaning: [`billig`],
      examples: [
        { en: `Don't sell them too cheap.`, de: `Verkauf sie ja nicht zu billig.` },
        { en: `That was a cheap trick.`, de: `Das war ein billiger Trick.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 22,
    pos: "명",
    de: {
      headword: `die Gier`,
      meaning: `욕심, 탐욕`,
      examples: [
        { de: `Die Gier tötet die Haenyeo.`, ko: `욕심이 해녀를 죽인다.` },
        { de: `Seine Gier nach Geld kennt keine Grenzen.`, ko: `돈에 대한 그의 욕심은 끝이 없다.` },
      ],
    },
    en: {
      headword: `greed`,
      meaning: [`die Gier`],
      examples: [
        { en: `Greed kills the haenyeo.`, de: `Die Gier tötet die Haenyeo.` },
        { en: `His greed for money knows no bounds.`, de: `Seine Gier nach Geld kennt keine Grenzen.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 23,
    pos: "구",
    de: {
      headword: `sich kümmern um`,
      meaning: `돌보다, 챙기다`,
      examples: [
        { de: `Also kümmern wir uns gemeinsam um sie.`, ko: `그러니까 우리가 같이 돌보자.` },
        { de: `Wer kümmert sich um die Kinder?`, ko: `아이들은 누가 돌봐?` },
      ],
    },
    en: {
      headword: `take care of`,
      meaning: [`sich kümmern um`],
      examples: [
        { en: `So we'll take care of her together.`, de: `Also kümmern wir uns gemeinsam um sie.` },
        { en: `Who's taking care of the kids?`, de: `Wer kümmert sich um die Kinder?` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 24,
    pos: "구",
    de: {
      headword: `jede Menge`,
      meaning: `아주 많은, 잔뜩`,
      examples: [
        { de: `Im Frühling gibt es jede Menge Seetang.`, ko: `봄에는 해초가 잔뜩 있어.` },
        { de: `Wir haben jede Menge Zeit.`, ko: `우리 시간 잔뜩 있어.` },
      ],
    },
    en: {
      headword: `plenty of`,
      meaning: [`jede Menge`],
      examples: [
        { en: `In spring there's plenty of seaweed.`, de: `Im Frühling gibt es jede Menge Seetang.` },
        { en: `We've got plenty of time.`, de: `Wir haben jede Menge Zeit.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 25,
    pos: "동",
    de: {
      headword: `verschenken`,
      meaning: `공짜로 주다, 나눠 주다`,
      examples: [
        { de: `Verschenk doch gleich alles!`, ko: `아주 다 퍼 주지 그래!` },
        { de: `Sie hat ihre alten Bücher verschenkt.`, ko: `그녀는 헌 책을 나눠 줬다.` },
      ],
    },
    en: {
      headword: `give away`,
      meaning: [`verschenken`],
      examples: [
        { en: `Why don't you just give everything away!`, de: `Verschenk doch gleich alles!` },
        { en: `She gave away her old books.`, de: `Sie hat ihre alten Bücher verschenkt.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 26,
    pos: "명",
    de: {
      headword: `das Theater`,
      meaning: `소동, 호들갑 (비유)`,
      examples: [
        { de: `Schon wieder so ein Theater.`, ko: `또 난리네.` },
        { de: `Mach doch nicht so ein Theater!`, ko: `그렇게 호들갑 떨지 마!` },
      ],
    },
    en: {
      headword: `drama / fuss`,
      meaning: [`das Theater`],
      examples: [
        { en: `Such a fuss again.`, de: `Schon wieder so ein Theater.` },
        { en: `Stop making such a fuss!`, de: `Mach doch nicht so ein Theater!` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 27,
    pos: "동",
    de: {
      headword: `ernähren`,
      meaning: `먹여 살리다`,
      examples: [
        { de: `Ich mache das für meine Kinder — um sie zu ernähren.`, ko: `내 새끼 먹여 살리려고 하는 거야.` },
        { de: `Er muss eine große Familie ernähren.`, ko: `그는 대가족을 먹여 살려야 한다.` },
      ],
    },
    en: {
      headword: `provide for / feed`,
      meaning: [`ernähren`],
      examples: [
        { en: `I do this to provide for my children.`, de: `Ich mache das für meine Kinder — um sie zu ernähren.` },
        { en: `He has to provide for a large family.`, de: `Er muss eine große Familie ernähren.` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 28,
    pos: "동",
    de: {
      headword: `beibringen`,
      meaning: `가르쳐 주다`,
      examples: [
        { de: `Wer hat es dir denn beigebracht?`, ko: `그걸 누가 가르쳐 줬는데?` },
        { de: `Kannst du mir das Schwimmen beibringen?`, ko: `수영 가르쳐 줄 수 있어?` },
      ],
    },
    en: {
      headword: `teach`,
      meaning: [`beibringen`],
      examples: [
        { en: `Who taught you that, then?`, de: `Wer hat es dir denn beigebracht?` },
        { en: `Can you teach me how to swim?`, de: `Kannst du mir das Schwimmen beibringen?` },
      ],
    },
  }),
  makePair({
    day: DAY1,
    slot: 29,
    pos: "구",
    de: {
      headword: `sich etwas leisten können`,
      meaning: `여력이 되다, ~할 형편이 되다`,
      examples: [
        { de: `Ich kann's mir auch nicht leisten.`, ko: `나도 그럴 형편이 안 돼.` },
        { de: `Wir können uns keinen Urlaub leisten.`, ko: `우리는 휴가 갈 형편이 안 된다.` },
      ],
    },
    en: {
      headword: `afford`,
      meaning: [`sich etwas leisten können`],
      examples: [
        { en: `I can't afford that either.`, de: `Ich kann's mir auch nicht leisten.` },
        { en: `We can't afford a vacation.`, de: `Wir können uns keinen Urlaub leisten.` },
      ],
    },
  })
];

const DAY2 = 2;
const DATE2 = "day-02";
const TOPIC2 = "1화 · 공동체 · 가족";
const day02Pairs = [
  makePair({
    day: DAY2,
    slot: 0,
    pos: "부",
    de: {
      headword: `seit jeher`,
      meaning: `예전부터, 줄곧`,
      examples: [
        { de: `Haenyeo leben und sterben seit jeher zusammen.`, ko: `해녀는 예부터 같이 살고 같이 죽는다.` },
        { de: `So war es seit jeher in diesem Dorf.`, ko: `이 마을에서는 예부터 그래 왔다.` },
      ],
    },
    en: {
      headword: `from time immemorial`,
      meaning: [`seit jeher`],
      examples: [
        { en: `Haenyeo have always lived and died together.`, de: `Haenyeo leben und sterben seit jeher zusammen.` },
        { en: `It's been like that in this village from time immemorial.`, de: `So war es seit jeher in diesem Dorf.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 1,
    pos: "동",
    de: {
      headword: `sich einschmeicheln`,
      meaning: `아첨하다, 환심을 사다`,
      examples: [
        { de: `Warum müsst ihr euch beim Drachenkönig einschmeicheln?`, ko: `왜 용왕한테 잘 보이려 드나?` },
        { de: `Er versucht, sich beim Chef einzuschmeicheln.`, ko: `그는 상사에게 아첨하려고 한다.` },
      ],
    },
    en: {
      headword: `ingratiate oneself`,
      meaning: [`sich einschmeicheln`],
      examples: [
        { en: `Why do you have to suck up to the Dragon King?`, de: `Warum müsst ihr euch beim Drachenkönig einschmeicheln?` },
        { en: `He's trying to suck up to the boss.`, de: `Er versucht, sich beim Chef einzuschmeicheln.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 2,
    pos: "형",
    de: {
      headword: `gierig`,
      meaning: `탐욕스러운`,
      examples: [
        { de: `Du wirst nur noch gieriger.`, ko: `넌 더 욕심만 많아져.` },
        { de: `Sei nicht so gierig!`, ko: `그렇게 욕심내지 마!` },
      ],
    },
    en: {
      headword: `greedy`,
      meaning: [`gierig`],
      examples: [
        { en: `You're only getting greedier.`, de: `Du wirst nur noch gieriger.` },
        { en: `Don't be so greedy!`, de: `Sei nicht so gierig!` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 3,
    pos: "동",
    de: {
      headword: `verwöhnen`,
      meaning: `오냐오냐하다, 응석받다`,
      examples: [
        { de: `Du verwöhnst deinen Mann.`, ko: `남편만 오냐오냐하잖아.` },
        { de: `Die Großeltern verwöhnen die Enkel oft.`, ko: `조부모는 손주를 자주 오냐오냐한다.` },
      ],
    },
    en: {
      headword: `spoil`,
      meaning: [`verwöhnen`],
      examples: [
        { en: `You spoil your husband.`, de: `Du verwöhnst deinen Mann.` },
        { en: `Grandparents often spoil their grandchildren.`, de: `Die Großeltern verwöhnen die Enkel oft.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 4,
    pos: "명",
    de: {
      headword: `der Blutegel`,
      meaning: `거머리 (비유: 빨아먹는 사람)`,
      examples: [
        { de: `Du verwöhnst deinen Mann, den Blutegel.`, ko: `거머리 같은 서방은 챙겨 주면서.` },
        { de: `Er hängt an mir wie ein Blutegel.`, ko: `그는 거머리처럼 내게 달라붙어 있다.` },
      ],
    },
    en: {
      headword: `leech`,
      meaning: [`der Blutegel`],
      examples: [
        { en: `You spoil your husband, that leech.`, de: `Du verwöhnst deinen Mann, den Blutegel.` },
        { en: `He clings to me like a leech.`, de: `Er hängt an mir wie ein Blutegel.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 5,
    pos: "동",
    de: {
      headword: `fliehen`,
      meaning: `피난하다, 도망치다`,
      examples: [
        { de: `Warum bin ich mit ihr zusammen geflohen?`, ko: `내가 왜 저년이랑 같이 피난 왔나.` },
        { de: `Viele Menschen sind vor dem Krieg geflohen.`, ko: `많은 사람들이 전쟁을 피해 도망쳤다.` },
      ],
    },
    en: {
      headword: `flee`,
      meaning: [`fliehen`],
      examples: [
        { en: `Why did I flee together with her?`, de: `Warum bin ich mit ihr zusammen geflohen?` },
        { en: `Many people fled from the war.`, de: `Viele Menschen sind vor dem Krieg geflohen.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 6,
    pos: "동",
    de: {
      headword: `überleben`,
      meaning: `살아남다`,
      examples: [
        { de: `Sie wird immer ihr Gift versprühen, um zu überleben.`, ko: `살아남으려고 독은 늘 뿜어낼 거야.` },
        { de: `Wie hast du das nur überlebt?`, ko: `그걸 어떻게 살아남았어?` },
      ],
    },
    en: {
      headword: `survive`,
      meaning: [`überleben`],
      examples: [
        { en: `She'll always spray her poison to survive.`, de: `Sie wird immer ihr Gift versprühen, um zu überleben.` },
        { en: `How on earth did you survive that?`, de: `Wie hast du das nur überlebt?` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 7,
    pos: "동",
    de: {
      headword: `gehören`,
      meaning: `(~의) 것이다`,
      examples: [
        { de: `Tritt nicht Dinge, die dir gar nicht gehören.`, ko: `네 것도 아닌 걸 걷차지 마.` },
        { de: `Wem gehört dieses Boot?`, ko: `이 배는 누구 거야?` },
      ],
    },
    en: {
      headword: `belong to`,
      meaning: [`gehören`],
      examples: [
        { en: `Don't kick things that don't even belong to you.`, de: `Tritt nicht Dinge, die dir gar nicht gehören.` },
        { en: `Who does this boat belong to?`, de: `Wem gehört dieses Boot?` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 8,
    pos: "동",
    de: {
      headword: `interessieren`,
      meaning: `관심이 있다`,
      examples: [
        { de: `Du interessierst dich nur für die.`, ko: `넌 저것만 관심 있잖아.` },
        { de: `Interessiert dich Geschichte?`, ko: `역사 관심 있어?` },
      ],
    },
    en: {
      headword: `be interested in`,
      meaning: [`interessieren`],
      examples: [
        { en: `You're only interested in those.`, de: `Du interessierst dich nur für die.` },
        { en: `Are you interested in history?`, de: `Interessiert dich Geschichte?` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 9,
    pos: "명",
    de: {
      headword: `der Preis`,
      meaning: `상, 상금`,
      examples: [
        { de: `Ich habe damit den zweiten Preis gewonnen.`, ko: `그걸로 부장원을 탔어.` },
        { de: `Sie hat den ersten Preis bekommen.`, ko: `그녀가 1등 상을 받았다.` },
      ],
    },
    en: {
      headword: `prize`,
      meaning: [`der Preis`],
      examples: [
        { en: `I won second prize with it.`, de: `Ich habe damit den zweiten Preis gewonnen.` },
        { en: `She got first prize.`, de: `Sie hat den ersten Preis bekommen.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 10,
    pos: "동",
    de: {
      headword: `gewinnen`,
      meaning: `이기다, (상을) 타다`,
      examples: [
        { de: `Du hättest gewinnen müssen!`, ko: `네가 우승했어야지!` },
        { de: `Wer hat das Spiel gewonnen?`, ko: `누가 그 경기에서 이겼어?` },
      ],
    },
    en: {
      headword: `win`,
      meaning: [`gewinnen`],
      examples: [
        { en: `You should have won!`, de: `Du hättest gewinnen müssen!` },
        { en: `Who won the game?`, de: `Wer hat das Spiel gewonnen?` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 11,
    pos: "구",
    de: {
      headword: `die Schule abschließen`,
      meaning: `학교를 마치다`,
      examples: [
        { de: `Bitte sie, die Schule abschließen zu dürfen.`, ko: `학교 끝까지 보내 달라고 해.` },
        { de: `Sie will die Schule abschließen und dann studieren.`, ko: `그녀는 학교를 마치고 나서 대학에 가고 싶어 한다.` },
      ],
    },
    en: {
      headword: `finish school`,
      meaning: [`die Schule abschließen`],
      examples: [
        { en: `Ask her to let you finish school.`, de: `Bitte sie, die Schule abschließen zu dürfen.` },
        { en: `She wants to finish school and then study.`, de: `Sie will die Schule abschließen und dann studieren.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 12,
    pos: "구",
    de: {
      headword: `jemanden nicht leiden können`,
      meaning: `누군가를 싫어하다`,
      examples: [
        { de: `Oma kann mich nicht leiden.`, ko: `할망이 날 싫어해.` },
        { de: `Ich kann diesen Typen nicht leiden.`, ko: `난 저 남자 못 견디겠어.` },
      ],
    },
    en: {
      headword: `can't stand someone`,
      meaning: [`jemanden nicht leiden können`],
      examples: [
        { en: `Grandma can't stand me.`, de: `Oma kann mich nicht leiden.` },
        { en: `I can't stand that guy.`, de: `Ich kann diesen Typen nicht leiden.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 13,
    pos: "동",
    de: {
      headword: `ertragen`,
      meaning: `견디다, 참다`,
      examples: [
        { de: `Sie erträgt meinen Anblick nicht.`, ko: `내 얼굴을 보기 싫어해.` },
        { de: `Ich kann diesen Lärm nicht länger ertragen.`, ko: `이 소음을 더 이상 견딜 수 없다.` },
      ],
    },
    en: {
      headword: `bear / endure`,
      meaning: [`ertragen`],
      examples: [
        { en: `She can't bear the sight of me.`, de: `Sie erträgt meinen Anblick nicht.` },
        { en: `I can't bear this noise any longer.`, de: `Ich kann diesen Lärm nicht länger ertragen.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 14,
    pos: "명",
    de: {
      headword: `der Stiefvater`,
      meaning: `새아버지`,
      examples: [
        { de: `Dein Stiefvater kommt gleich.`, ko: `아저씨(새아빠)가 금방 와.` },
        { de: `Mein Stiefvater ist sehr streng.`, ko: `우리 새아버지는 아주 엄격하다.` },
      ],
    },
    en: {
      headword: `stepfather`,
      meaning: [`der Stiefvater`],
      examples: [
        { en: `Your stepfather will be here soon.`, de: `Dein Stiefvater kommt gleich.` },
        { en: `My stepfather is very strict.`, de: `Mein Stiefvater ist sehr streng.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 15,
    pos: "동",
    de: {
      headword: `behandeln`,
      meaning: `대하다, 다루다`,
      examples: [
        { de: `Es geht darum, wie er mich behandelt.`, ko: `그 사람이 날 어떻게 대하느냐의 문제야.` },
        { de: `Behandle sie bitte mit Respekt.`, ko: `그녀를 존중해서 대해 주세요.` },
      ],
    },
    en: {
      headword: `treat`,
      meaning: [`behandeln`],
      examples: [
        { en: `It's about how he treats me.`, de: `Es geht darum, wie er mich behandelt.` },
        { en: `Please treat her with respect.`, de: `Behandle sie bitte mit Respekt.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 16,
    pos: "구",
    de: {
      headword: `im Hals stecken bleiben`,
      meaning: `목에 걸리다 (비유: 삼키기 힘들다)`,
      examples: [
        { de: `Das bleibt mir dann im Hals stecken.`, ko: `그러면 목에 걸려.` },
        { de: `Vor Aufregung blieb mir das Essen im Hals stecken.`, ko: `긴장해서 음식이 목에 걸렸다.` },
      ],
    },
    en: {
      headword: `stick in one's throat`,
      meaning: [`im Hals stecken bleiben`],
      examples: [
        { en: `Then it sticks in my throat.`, de: `Das bleibt mir dann im Hals stecken.` },
        { en: `I was so nervous the food stuck in my throat.`, de: `Vor Aufregung blieb mir das Essen im Hals stecken.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 17,
    pos: "구",
    de: {
      headword: `dazu bringen, zu…`,
      meaning: `~하도록 만들다`,
      examples: [
        { de: `Du musst sie dazu bringen, dich zu mögen.`, ko: `네가 사랑받게 만들어야 해.` },
        { de: `Wie bringe ich ihn dazu, zuzuhören?`, ko: `그를 어떻게 듣게 만들지?` },
      ],
    },
    en: {
      headword: `get someone to…`,
      meaning: [`dazu bringen, zu…`],
      examples: [
        { en: `You have to get them to like you.`, de: `Du musst sie dazu bringen, dich zu mögen.` },
        { en: `How do I get him to listen?`, de: `Wie bringe ich ihn dazu, zuzuhören?` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 18,
    pos: "동",
    de: {
      headword: `annehmen`,
      meaning: `받아들이다`,
      examples: [
        { de: `…dich anzunehmen.`, ko: `너를 받아들이게.` },
        { de: `Sie hat die Einladung angenommen.`, ko: `그녀는 초대를 받아들였다.` },
      ],
    },
    en: {
      headword: `accept`,
      meaning: [`annehmen`],
      examples: [
        { en: `…to accept you.`, de: `…dich anzunehmen.` },
        { en: `She accepted the invitation.`, de: `Sie hat die Einladung angenommen.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 19,
    pos: "명",
    de: {
      headword: `die Atmung`,
      meaning: `호흡`,
      examples: [
        { de: `Haenyeo müssen sich auf ihre Atmung verlassen.`, ko: `해녀는 호흡에 의지해야 한다.` },
        { de: `Achte auf deine Atmung beim Tauchen.`, ko: `잠수할 때 호흡에 신경 써.` },
      ],
    },
    en: {
      headword: `breathing`,
      meaning: [`die Atmung`],
      examples: [
        { en: `Haenyeo have to rely on their breathing.`, de: `Haenyeo müssen sich auf ihre Atmung verlassen.` },
        { en: `Pay attention to your breathing when diving.`, de: `Achte auf deine Atmung beim Tauchen.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 20,
    pos: "구",
    de: {
      headword: `sich verlassen auf`,
      meaning: `~에 의지하다`,
      examples: [
        { de: `Sich auf die Atmung verlassen.`, ko: `호흡에 의지하다.` },
        { de: `Du kannst dich auf mich verlassen.`, ko: `나한테 의지해도 돼.` },
      ],
    },
    en: {
      headword: `rely on`,
      meaning: [`sich verlassen auf`],
      examples: [
        { en: `Rely on your breathing.`, de: `Sich auf die Atmung verlassen.` },
        { en: `You can rely on me.`, de: `Du kannst dich auf mich verlassen.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 21,
    pos: "구",
    de: {
      headword: `sich einmischen`,
      meaning: `참견하다`,
      examples: [
        { de: `Misch dich nicht ein.`, ko: `참견하지 마.` },
        { de: `Das geht dich nichts an — misch dich nicht ein!`, ko: `네 일 아니야 — 참견하지 마!` },
      ],
    },
    en: {
      headword: `interfere`,
      meaning: [`sich einmischen`],
      examples: [
        { en: `Don't interfere.`, de: `Misch dich nicht ein.` },
        { en: `That's none of your business — don't interfere!`, de: `Das geht dich nichts an — misch dich nicht ein!` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 22,
    pos: "동",
    de: {
      headword: `abhalten`,
      meaning: `막다, 못하게 하다`,
      examples: [
        { de: `Wie kann man ein Kind davon abhalten?`, ko: `애를 어떻게 막겠어?` },
        { de: `Nichts kann mich davon abhalten, zu gehen.`, ko: `그 무엇도 내가 가는 걸 막지 못해.` },
      ],
    },
    en: {
      headword: `keep from / prevent`,
      meaning: [`abhalten`],
      examples: [
        { en: `How can you keep a child from that?`, de: `Wie kann man ein Kind davon abhalten?` },
        { en: `Nothing can keep me from leaving.`, de: `Nichts kann mich davon abhalten, zu gehen.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 23,
    pos: "구",
    de: {
      headword: `Sinn machen`,
      meaning: `이치에 맞다`,
      examples: [
        { de: `Eine Kuh macht mehr Sinn.`, ko: `소가 더 이치에 맞아.` },
        { de: `Das macht überhaupt keinen Sinn.`, ko: `그건 전혀 말이 안 돼.` },
      ],
    },
    en: {
      headword: `make sense`,
      meaning: [`Sinn machen`],
      examples: [
        { en: `A cow would make more sense.`, de: `Eine Kuh macht mehr Sinn.` },
        { en: `That makes no sense at all.`, de: `Das macht überhaupt keinen Sinn.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 24,
    pos: "명",
    de: {
      headword: `die Bildung`,
      meaning: `교육, 학식`,
      examples: [
        { de: `Was soll sie mit Bildung?`, ko: `교육시켜 뭐 해?` },
        { de: `Bildung öffnet viele Türen.`, ko: `교육은 많은 문을 열어 준다.` },
      ],
    },
    en: {
      headword: `education`,
      meaning: [`die Bildung`],
      examples: [
        { en: `What good is education to her?`, de: `Was soll sie mit Bildung?` },
        { en: `Education opens many doors.`, de: `Bildung öffnet viele Türen.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 25,
    pos: "동",
    de: {
      headword: `streiten`,
      meaning: `싸우다, 다투다`,
      examples: [
        { de: `Ohne Streit können wir nicht nach Hause.`, ko: `싸워야 집에 가지.` },
        { de: `Hört auf zu streiten!`, ko: `싸우지 마!` },
      ],
    },
    en: {
      headword: `argue / quarrel`,
      meaning: [`streiten`],
      examples: [
        { en: `We can't go home without a fight.`, de: `Ohne Streit können wir nicht nach Hause.` },
        { en: `Stop arguing!`, de: `Hört auf zu streiten!` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 26,
    pos: "동",
    de: {
      headword: `verdienen`,
      meaning: `값어치가 있다; 벌다`,
      examples: [
        { de: `Womit habe ich so ein Glück verdient?`, ko: `어떻게 이런 행운을 얻었지?` },
        { de: `Sie verdient mehr Anerkennung.`, ko: `그녀는 더 인정받을 만하다.` },
      ],
    },
    en: {
      headword: `deserve / earn`,
      meaning: [`verdienen`],
      examples: [
        { en: `What did I do to deserve such luck?`, de: `Womit habe ich so ein Glück verdient?` },
        { en: `She deserves more recognition.`, de: `Sie verdient mehr Anerkennung.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 27,
    pos: "동",
    de: {
      headword: `sich ausruhen`,
      meaning: `쉬다`,
      examples: [
        { de: `Damit sie sich ausruhen kann.`, ko: `그녀가 쉴 수 있게.` },
        { de: `Ruh dich erst mal aus.`, ko: `일단 좀 쉬어.` },
      ],
    },
    en: {
      headword: `rest`,
      meaning: [`sich ausruhen`],
      examples: [
        { en: `So that she can rest.`, de: `Damit sie sich ausruhen kann.` },
        { en: `Get some rest first.`, de: `Ruh dich erst mal aus.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 28,
    pos: "구",
    de: {
      headword: `verbringen mit`,
      meaning: `(~와) 시간을 보내다`,
      examples: [
        { de: `Den ganzen Tag nur mit dir verbringen.`, ko: `하루 종일 너랑만 보내다.` },
        { de: `Ich möchte mehr Zeit mit meiner Tochter verbringen.`, ko: `딸과 더 많은 시간을 보내고 싶다.` },
      ],
    },
    en: {
      headword: `spend (time) with`,
      meaning: [`verbringen mit`],
      examples: [
        { en: `Spend the whole day just with you.`, de: `Den ganzen Tag nur mit dir verbringen.` },
        { en: `I want to spend more time with my daughter.`, de: `Ich möchte mehr Zeit mit meiner Tochter verbringen.` },
      ],
    },
  }),
  makePair({
    day: DAY2,
    slot: 29,
    pos: "구",
    de: {
      headword: `rausfliegen`,
      meaning: `쫓겨나다`,
      examples: [
        { de: `Wenn nicht, fliegst du hier raus.`, ko: `아니면 네가 쫓겨나.` },
        { de: `Wenn du so weitermachst, fliegst du aus der Schule raus.`, ko: `계속 그러면 학교에서 쫓겨날 거야.` },
      ],
    },
    en: {
      headword: `get kicked out`,
      meaning: [`rausfliegen`],
      examples: [
        { en: `If not, you'll get kicked out.`, de: `Wenn nicht, fliegst du hier raus.` },
        { en: `If you keep this up, you'll get kicked out of school.`, de: `Wenn du so weitermachst, fliegst du aus der Schule raus.` },
      ],
    },
  })
];

const DAY3 = 3;
const DATE3 = "day-03";
const TOPIC3 = "1화 · 학교 · 어머니 · 결말";
const day03Pairs = [
  makePair({
    day: DAY3,
    slot: 0,
    pos: "명",
    de: {
      headword: `das Schicksal`,
      meaning: `팔자, 운명`,
      examples: [
        { de: `Diese Last zu tragen, ist mein Schicksal.`, ko: `이 짐을 지는 게 내 팔자다.` },
        { de: `Man kann sein Schicksal nicht einfach ändern.`, ko: `운명을 그냥 바꿀 수는 없다.` },
      ],
    },
    en: {
      headword: `fate`,
      meaning: [`das Schicksal`],
      examples: [
        { en: `Carrying this burden is my fate.`, de: `Diese Last zu tragen, ist mein Schicksal.` },
        { en: `You can't simply change your fate.`, de: `Man kann sein Schicksal nicht einfach ändern.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 1,
    pos: "명",
    de: {
      headword: `die Last`,
      meaning: `짐, 부담`,
      examples: [
        { de: `Alle tragen zu meiner Last bei.`, ko: `전부 내 짐만 더한다.` },
        { de: `Die Last war zu schwer für sie allein.`, ko: `그 짐은 그녀 혼자 지기엔 너무 무거웠다.` },
      ],
    },
    en: {
      headword: `burden`,
      meaning: [`die Last`],
      examples: [
        { en: `Everyone just adds to my burden.`, de: `Alle tragen zu meiner Last bei.` },
        { en: `The burden was too heavy for her alone.`, de: `Die Last war zu schwer für sie allein.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 2,
    pos: "동",
    de: {
      headword: `entlasten`,
      meaning: `짐을 덜어 주다`,
      examples: [
        { de: `Dieses kleine Ding will mich entlasten.`, ko: `이 작은 것이 내 짐을 덜어 주려 한다.` },
        { de: `Das neue System soll die Mitarbeiter entlasten.`, ko: `새 시스템은 직원들 부담을 덜어 줄 것이다.` },
      ],
    },
    en: {
      headword: `relieve / lighten the load`,
      meaning: [`entlasten`],
      examples: [
        { en: `This little thing wants to lighten my load.`, de: `Dieses kleine Ding will mich entlasten.` },
        { en: `The new system is meant to relieve the staff.`, de: `Das neue System soll die Mitarbeiter entlasten.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 3,
    pos: "구",
    de: {
      headword: `das Herz brechen`,
      meaning: `마음을 아프게 하다`,
      examples: [
        { de: `Eine Göre, die mir wirklich das Herz bricht.`, ko: `속 제일 후벼 파는 웬수.` },
        { de: `Seine Worte haben mir das Herz gebrochen.`, ko: `그의 말이 내 마음을 아프게 했다.` },
      ],
    },
    en: {
      headword: `break one's heart`,
      meaning: [`das Herz brechen`],
      examples: [
        { en: `A brat who really breaks my heart.`, de: `Eine Göre, die mir wirklich das Herz bricht.` },
        { en: `His words broke my heart.`, de: `Seine Worte haben mir das Herz gebrochen.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 4,
    pos: "구",
    de: {
      headword: `etwas aus sich machen`,
      meaning: `출세하다, 한자리하다`,
      examples: [
        { de: `Sie wird mal etwas aus sich machen.`, ko: `걔는 한자리해 먹을 거야.` },
        { de: `Er hat wirklich etwas aus sich gemacht.`, ko: `그는 정말 출세했다.` },
      ],
    },
    en: {
      headword: `make something of oneself`,
      meaning: [`etwas aus sich machen`],
      examples: [
        { en: `She'll make something of herself someday.`, de: `Sie wird mal etwas aus sich machen.` },
        { en: `He really made something of himself.`, de: `Er hat wirklich etwas aus sich gemacht.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 5,
    pos: "명",
    de: {
      headword: `der Titel`,
      meaning: `감투, 직함`,
      examples: [
        { de: `Endlich habe ich auch einen Titel.`, ko: `나도 드디어 감투가 생겼네.` },
        { de: `Der Titel klingt wichtig, bringt aber wenig.`, ko: `직함은 거창해 보여도 실속은 적다.` },
      ],
    },
    en: {
      headword: `title`,
      meaning: [`der Titel`],
      examples: [
        { en: `At last I have a title too.`, de: `Endlich habe ich auch einen Titel.` },
        { en: `The title sounds important but doesn't achieve much.`, de: `Der Titel klingt wichtig, bringt aber wenig.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 6,
    pos: "명",
    de: {
      headword: `der Stellvertreter / die Stellvertreterin`,
      meaning: `부~, 대리`,
      examples: [
        { de: `Ich bin die Stellvertreterin.`, ko: `나는 부급장이야.` },
        { de: `Die Stellvertreterin übernimmt heute den Unterricht.`, ko: `오늘 부담당이 수업을 맡는다.` },
      ],
    },
    en: {
      headword: `deputy / vice-`,
      meaning: [`der Stellvertreter / die Stellvertreterin`],
      examples: [
        { en: `I'm the deputy.`, de: `Ich bin die Stellvertreterin.` },
        { en: `The deputy is taking the class today.`, de: `Die Stellvertreterin übernimmt heute den Unterricht.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 7,
    pos: "명",
    de: {
      headword: `der Einfluss`,
      meaning: `영향력`,
      examples: [
        { de: `Der Stellvertreter hat eigentlich noch mehr Einfluss.`, ko: `부급장이 사실 더 힘이 세.` },
        { de: `Sie hat großen Einfluss auf die Entscheidung.`, ko: `그녀는 그 결정에 큰 영향력이 있다.` },
      ],
    },
    en: {
      headword: `influence`,
      meaning: [`der Einfluss`],
      examples: [
        { en: `The deputy actually has more influence.`, de: `Der Stellvertreter hat eigentlich noch mehr Einfluss.` },
        { en: `She has a big influence on the decision.`, de: `Sie hat großen Einfluss auf die Entscheidung.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 8,
    pos: "구",
    de: {
      headword: `auf keinen Fall`,
      meaning: `절대 안 돼`,
      examples: [
        { de: `Mach das auf keinen Fall!`, ko: `절대 그렇게 하지 마!` },
        { de: `Das darfst du auf keinen Fall vergessen.`, ko: `그건 절대 잊으면 안 돼.` },
      ],
    },
    en: {
      headword: `under no circumstances`,
      meaning: [`auf keinen Fall`],
      examples: [
        { en: `Don't you dare do that!`, de: `Mach das auf keinen Fall!` },
        { en: `You must under no circumstances forget that.`, de: `Das darfst du auf keinen Fall vergessen.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 9,
    pos: "형",
    de: {
      headword: `egoistisch`,
      meaning: `이기적인`,
      examples: [
        { de: `Bist du da nicht ein wenig egoistisch?`, ko: `너 좀 이기적인 거 아니야?` },
        { de: `Das war egoistisch von dir.`, ko: `그건 너답지 않게 이기적이었어.` },
      ],
    },
    en: {
      headword: `selfish`,
      meaning: [`egoistisch`],
      examples: [
        { en: `Aren't you being a bit selfish there?`, de: `Bist du da nicht ein wenig egoistisch?` },
        { en: `That was selfish of you.`, de: `Das war egoistisch von dir.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 10,
    pos: "구",
    de: {
      headword: `Nerven haben`,
      meaning: `배짱이 있다, 뻔뻔하다`,
      examples: [
        { de: `Also, du hast ja wirklich Nerven.`, ko: `너 진짜 배짱이 두둑하다.` },
        { de: `Der hat echt Nerven, einfach so zu kommen.`, ko: `그냥 찾아오다니 배짱 두둑하네.` },
      ],
    },
    en: {
      headword: `have some nerve`,
      meaning: [`Nerven haben`],
      examples: [
        { en: `You've really got some nerve.`, de: `Also, du hast ja wirklich Nerven.` },
        { en: `He's got some nerve just showing up like that.`, de: `Der hat echt Nerven, einfach so zu kommen.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 11,
    pos: "동",
    de: {
      headword: `verteilen`,
      meaning: `나눠 주다`,
      examples: [
        { de: `…die Man-gis Vater verteilt hat?`, ko: `만기 아버지가 돌린 거?` },
        { de: `Bitte verteilt die Blätter an alle.`, ko: `종이를 모두에게 나눠 주세요.` },
      ],
    },
    en: {
      headword: `hand out / distribute`,
      meaning: [`verteilen`],
      examples: [
        { en: `…that Man-gi's father handed out?`, de: `…die Man-gis Vater verteilt hat?` },
        { en: `Please hand out the sheets to everyone.`, de: `Bitte verteilt die Blätter an alle.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 12,
    pos: "형",
    de: {
      headword: `unwichtig`,
      meaning: `중요하지 않은`,
      examples: [
        { de: `Das ist vollkommen unwichtig!`, ko: `그건 전혀 중요하지 않아!` },
        { de: `Für mich ist das unwichtig.`, ko: `나한테는 그게 중요하지 않아.` },
      ],
    },
    en: {
      headword: `unimportant`,
      meaning: [`unwichtig`],
      examples: [
        { en: `That is completely unimportant!`, de: `Das ist vollkommen unwichtig!` },
        { en: `That's unimportant to me.`, de: `Für mich ist das unwichtig.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 13,
    pos: "동",
    de: {
      headword: `zurücktreten`,
      meaning: `사퇴하다, 물러나다`,
      examples: [
        { de: `Selbst zurücktreten ist ehrenvoll.`, ko: `스스로 물러나면 명예롭다.` },
        { de: `Der Minister musste zurücktreten.`, ko: `그 장관은 사퇴해야 했다.` },
      ],
    },
    en: {
      headword: `resign / step down`,
      meaning: [`zurücktreten`],
      examples: [
        { en: `Stepping down yourself is honorable.`, de: `Selbst zurücktreten ist ehrenvoll.` },
        { en: `The minister had to resign.`, de: `Der Minister musste zurücktreten.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 14,
    pos: "형",
    de: {
      headword: `ehrenvoll`,
      meaning: `명예로운`,
      examples: [
        { de: `Selbst zurücktreten ist ehrenvoll.`, ko: `스스로 물러나면 명예롭다.` },
        { de: `Es war ein ehrenvoller Abschied.`, ko: `명예로운 작별이었다.` },
      ],
    },
    en: {
      headword: `honorable`,
      meaning: [`ehrenvoll`],
      examples: [
        { en: `Stepping down yourself is honorable.`, de: `Selbst zurücktreten ist ehrenvoll.` },
        { en: `It was an honorable farewell.`, de: `Es war ein ehrenvoller Abschied.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 15,
    pos: "구",
    de: {
      headword: `verlieren, um zu gewinnen`,
      meaning: `이기기 위해 지다`,
      examples: [
        { de: `Manchmal muss man verlieren, um zu gewinnen.`, ko: `때로는 이기려면 져야 한다.` },
        { de: `Manchmal verliert man bewusst, um später zu gewinnen.`, ko: `나중을 위해 일부러 질 때도 있다.` },
      ],
    },
    en: {
      headword: `lose in order to win`,
      meaning: [`verlieren, um zu gewinnen`],
      examples: [
        { en: `Sometimes you have to lose in order to win.`, de: `Manchmal muss man verlieren, um zu gewinnen.` },
        { en: `Sometimes you deliberately lose in order to win later.`, de: `Manchmal verliert man bewusst, um später zu gewinnen.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 16,
    pos: "동",
    de: {
      headword: `ruinieren`,
      meaning: `망가뜨리다, 파산시키다`,
      examples: [
        { de: `Sowas hinterherzurennen ruiniert einen nur.`, ko: `감투 쫓다간 몸만 망가져.` },
        { de: `Ein Fehler kann alles ruinieren.`, ko: `실수 하나로 모든 게 망가질 수 있다.` },
      ],
    },
    en: {
      headword: `ruin`,
      meaning: [`ruinieren`],
      examples: [
        { en: `Chasing that only ruins you.`, de: `Sowas hinterherzurennen ruiniert einen nur.` },
        { en: `One mistake can ruin everything.`, de: `Ein Fehler kann alles ruinieren.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 17,
    pos: "동",
    de: {
      headword: `ausleihen`,
      meaning: `빌려 주다/빌리다`,
      examples: [
        { de: `Kannst du sie mir nicht wenigstens ausleihen?`, ko: `그거라도 빌려주면 안 돼?` },
        { de: `Kann ich mir dein Fahrrad ausleihen?`, ko: `네 자전거 빌려도 돼?` },
      ],
    },
    en: {
      headword: `lend / borrow`,
      meaning: [`ausleihen`],
      examples: [
        { en: `Can't you at least lend it to me?`, de: `Kannst du sie mir nicht wenigstens ausleihen?` },
        { en: `Can I borrow your bike?`, de: `Kann ich mir dein Fahrrad ausleihen?` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 18,
    pos: "구",
    de: {
      headword: `Nur über meine Leiche!`,
      meaning: `내 시체를 넘어서야지! (절대 안 돼)`,
      examples: [
        { de: `Nur über meine Leiche!`, ko: `죽어도 안 돼!` },
        { de: `Du nimmst das Auto? Nur über meine Leiche!`, ko: `차 가져간다고? 내 시체 넘어서야지!` },
      ],
    },
    en: {
      headword: `Over my dead body!`,
      meaning: [`Nur über meine Leiche!`],
      examples: [
        { en: `Over my dead body!`, de: `Nur über meine Leiche!` },
        { en: `You're taking the car? Over my dead body!`, de: `Du nimmst das Auto? Nur über meine Leiche!` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 19,
    pos: "명",
    de: {
      headword: `der Hochzeitsschmuck`,
      meaning: `혼수 패물`,
      examples: [
        { de: `Wer verleiht seinen Hochzeitsschmuck?`, ko: `패물을 누가 빌려 줘?` },
        { de: `Der Hochzeitsschmuck lag im Schrank.`, ko: `혼수 패물이 장롱에 있었다.` },
      ],
    },
    en: {
      headword: `wedding jewelry`,
      meaning: [`der Hochzeitsschmuck`],
      examples: [
        { en: `Who lends out their wedding jewelry?`, de: `Wer verleiht seinen Hochzeitsschmuck?` },
        { en: `The wedding jewelry was in the cupboard.`, de: `Der Hochzeitsschmuck lag im Schrank.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 20,
    pos: "구",
    de: {
      headword: `sich schämen`,
      meaning: `부끄러워하다`,
      examples: [
        { de: `Ihr solltet euch schämen!`, ko: `쪽팔린 줄 알아!` },
        { de: `Ich schäme mich für mein Verhalten.`, ko: `내 행동이 부끄럽다.` },
      ],
    },
    en: {
      headword: `be ashamed`,
      meaning: [`sich schämen`],
      examples: [
        { en: `You should be ashamed of yourselves!`, de: `Ihr solltet euch schämen!` },
        { en: `I'm ashamed of my behavior.`, de: `Ich schäme mich für mein Verhalten.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 21,
    pos: "형",
    de: {
      headword: `beschäftigt`,
      meaning: `바쁘다`,
      examples: [
        { de: `Ich war immer so beschäftigt.`, ko: `늘 너무 바빴어요.` },
        { de: `Bist du gerade beschäftigt?`, ko: `지금 바빠?` },
      ],
    },
    en: {
      headword: `busy`,
      meaning: [`beschäftigt`],
      examples: [
        { en: `I was always so busy.`, de: `Ich war immer so beschäftigt.` },
        { en: `Are you busy right now?`, de: `Bist du gerade beschäftigt?` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 22,
    pos: "동",
    de: {
      headword: `anvertrauen`,
      meaning: `맡기다`,
      examples: [
        { de: `Ich vertraue Ihnen mein Kind an.`, ko: `제 자식을 선생님께 맡깁니다.` },
        { de: `Darf ich dir ein Geheimnis anvertrauen?`, ko: `비밀 하나 말해도 될까?` },
      ],
    },
    en: {
      headword: `entrust`,
      meaning: [`anvertrauen`],
      examples: [
        { en: `I entrust my child to you.`, de: `Ich vertraue Ihnen mein Kind an.` },
        { en: `May I entrust you with a secret?`, de: `Darf ich dir ein Geheimnis anvertrauen?` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 23,
    pos: "동",
    de: {
      headword: `durchbringen`,
      meaning: `겨우 먹고살다, 부양하다`,
      examples: [
        { de: `Uns gut durchzubringen.`, ko: `잘 벌어먹고 살려고.` },
        { de: `Mit dem Lohn können wir uns gerade so durchbringen.`, ko: `그 월급으로는 겨우겨우 먹고산다.` },
      ],
    },
    en: {
      headword: `get by / provide for`,
      meaning: [`durchbringen`],
      examples: [
        { en: `To get us through somehow.`, de: `Uns gut durchzubringen.` },
        { en: `With that wage we can just about get by.`, de: `Mit dem Lohn können wir uns gerade so durchbringen.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 24,
    pos: "구",
    de: {
      headword: `einen guten Eindruck machen`,
      meaning: `좋은 인상을 주다`,
      examples: [
        { de: `Man soll ja einen guten Eindruck machen.`, ko: `좋은 인상을 줘야 하잖아요.` },
        { de: `Beim Vorstellungsgespräch will man einen guten Eindruck machen.`, ko: `면접에서는 좋은 인상을 주고 싶다.` },
      ],
    },
    en: {
      headword: `make a good impression`,
      meaning: [`einen guten Eindruck machen`],
      examples: [
        { en: `You should make a good impression.`, de: `Man soll ja einen guten Eindruck machen.` },
        { en: `At a job interview you want to make a good impression.`, de: `Beim Vorstellungsgespräch will man einen guten Eindruck machen.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 25,
    pos: "구",
    de: {
      headword: `es zu etwas bringen`,
      meaning: `출세하다, 성공하다`,
      examples: [
        { de: `Dann bringst du es zu etwas.`, ko: `그래야 훌륭한 사람이 되지.` },
        { de: `Ohne Fleiß bringt man es zu nichts.`, ko: `노력 없이는 아무것도 이루지 못한다.` },
      ],
    },
    en: {
      headword: `get somewhere / succeed`,
      meaning: [`es zu etwas bringen`],
      examples: [
        { en: `Then you'll get somewhere.`, de: `Dann bringst du es zu etwas.` },
        { en: `Without hard work you won't get anywhere.`, de: `Ohne Fleiß bringt man es zu nichts.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 26,
    pos: "동",
    de: {
      headword: `aufgeben`,
      meaning: `포기하다`,
      examples: [
        { de: `Gib niemals auf.`, ko: `절대 포기하지 마.` },
        { de: `Sie hat das Studium nicht aufgegeben.`, ko: `그녀는 공부를 포기하지 않았다.` },
      ],
    },
    en: {
      headword: `give up`,
      meaning: [`aufgeben`],
      examples: [
        { en: `Never give up.`, de: `Gib niemals auf.` },
        { en: `She didn't give up her studies.`, de: `Sie hat das Studium nicht aufgegeben.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 27,
    pos: "구",
    de: {
      headword: `sich zufrieden geben`,
      meaning: `안주하다, 만족하고 멈추다`,
      examples: [
        { de: `Gib dich nicht zufrieden.`, ko: `안주하지 마.` },
        { de: `Gib dich nicht mit dem Zweitbesten zufrieden.`, ko: `두 번째로 좋은 것에 안주하지 마.` },
      ],
    },
    en: {
      headword: `settle / be content`,
      meaning: [`sich zufrieden geben`],
      examples: [
        { en: `Don't settle.`, de: `Gib dich nicht zufrieden.` },
        { en: `Don't settle for second best.`, de: `Gib dich nicht mit dem Zweitbesten zufrieden.` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 28,
    pos: "구",
    de: {
      headword: `sich etwas entgehen lassen`,
      meaning: `기회를 놓치다`,
      examples: [
        { de: `Das lass ich mir nicht entgehen.`, ko: `그건 놓칠 수 없지.` },
        { de: `Lass dir die Chance nicht entgehen!`, ko: `그 기회를 놓치지 마!` },
      ],
    },
    en: {
      headword: `miss out on`,
      meaning: [`sich etwas entgehen lassen`],
      examples: [
        { en: `I'm not missing out on that.`, de: `Das lass ich mir nicht entgehen.` },
        { en: `Don't miss out on that chance!`, de: `Lass dir die Chance nicht entgehen!` },
      ],
    },
  }),
  makePair({
    day: DAY3,
    slot: 29,
    pos: "형",
    de: {
      headword: `dickköpfig`,
      meaning: `고집 센`,
      examples: [
        { de: `Hör auf, so dickköpfig zu sein!`, ko: `고집 좀 작작 부려!` },
        { de: `Er ist so dickköpfig wie sein Vater.`, ko: `그는 아버지처럼 고집이 세다.` },
      ],
    },
    en: {
      headword: `stubborn`,
      meaning: [`dickköpfig`],
      examples: [
        { en: `Stop being so stubborn!`, de: `Hör auf, so dickköpfig zu sein!` },
        { en: `He's as stubborn as his father.`, de: `Er ist so dickköpfig wie sein Vater.` },
      ],
    },
  })
];

const DAY4 = 4;
const DATE4 = "day-04";
const TOPIC4 = "2화 · 첫사랑 · 섬 · 가족";
const day04Pairs = [
  makePair({
    day: DAY4,
    slot: 0,
    pos: "동",
    de: {
      headword: `umwerfen`,
      meaning: `뒤엎다, 넘어뜨리다`,
      examples: [
        { de: `Erkläre mir, wieso du ihren Kohl umgeworfen hast.`, ko: `남의 양배추를 왜 뒤엎었는지 설명해 봐.` },
        { de: `Vorsicht, wirf die Vase nicht um!`, ko: `조심해, 꽃병 넘어뜨리지 마!` },
      ],
    },
    en: {
      headword: `knock over / tip over`,
      meaning: [`umwerfen`],
      examples: [
        { en: `Explain why you knocked over her cabbage.`, de: `Erkläre mir, wieso du ihren Kohl umgeworfen hast.` },
        { en: `Careful, don't knock over the vase!`, de: `Vorsicht, wirf die Vase nicht um!` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 1,
    pos: "구",
    de: {
      headword: `Es ist nicht so, dass…`,
      meaning: `…인 건 아니다`,
      examples: [
        { de: `Es ist ja nicht so, dass was zwischen uns ist.`, ko: `우리 사이에 뭔가 있는 건 아니야.` },
        { de: `Es ist nicht so, dass ich keine Lust hätte.`, ko: `내가 하기 싫은 건 아니야.` },
      ],
    },
    en: {
      headword: `it's not as if…`,
      meaning: [`Es ist nicht so, dass…`],
      examples: [
        { en: `It's not as if there's anything between us.`, de: `Es ist ja nicht so, dass was zwischen uns ist.` },
        { en: `It's not that I don't feel like it.`, de: `Es ist nicht so, dass ich keine Lust hätte.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 2,
    pos: "동",
    de: {
      headword: `zwingen`,
      meaning: `강요하다, 억지로 시키다`,
      examples: [
        { de: `Selbst wenn sie mich zwingen würden, ich heirate ihn nicht.`, ko: `억지로 시켜도 그와는 결혼 안 해.` },
        { de: `Niemand kann dich dazu zwingen.`, ko: `아무도 너한테 그걸 강요할 수 없어.` },
      ],
    },
    en: {
      headword: `force / compel`,
      meaning: [`zwingen`],
      examples: [
        { en: `Even if they forced me, I wouldn't marry him.`, de: `Selbst wenn sie mich zwingen würden, ich heirate ihn nicht.` },
        { en: `Nobody can force you to do that.`, de: `Niemand kann dich dazu zwingen.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 3,
    pos: "동",
    de: {
      headword: `versauern`,
      meaning: `썩다, (비유) 틀어박혀 살다`,
      examples: [
        { de: `Glaubst du, ich will hier versauern?`, ko: `여기 주저앉아 썩고 싶겠니?` },
        { de: `Er will nicht in dem kleinen Dorf versauern.`, ko: `그는 작은 마을에서 썩고 싶지 않다.` },
      ],
    },
    en: {
      headword: `rot away / stagnate`,
      meaning: [`versauern`],
      examples: [
        { en: `Do you think I want to stagnate here?`, de: `Glaubst du, ich will hier versauern?` },
        { en: `He doesn't want to stagnate in the small village.`, de: `Er will nicht in dem kleinen Dorf versauern.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 4,
    pos: "동",
    de: {
      headword: `verrückt machen`,
      meaning: `미치게 하다`,
      examples: [
        { de: `Das macht mich verrückt.`, ko: `그거 때문에 미쳐 버리겠어.` },
        { de: `Der Lärm macht mich verrückt.`, ko: `그 소음이 날 미치게 해.` },
      ],
    },
    en: {
      headword: `drive crazy`,
      meaning: [`verrückt machen`],
      examples: [
        { en: `That drives me crazy.`, de: `Das macht mich verrückt.` },
        { en: `The noise is driving me crazy.`, de: `Der Lärm macht mich verrückt.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 5,
    pos: "구",
    de: {
      headword: `jemandem nichts ausmachen`,
      meaning: `상관없다, 괜찮다`,
      examples: [
        { de: `Es scheint dir ja nichts auszumachen.`, ko: `너한테는 상관없는 것 같네.` },
        { de: `Macht es dir was aus, wenn ich das Fenster öffne?`, ko: `창문 열어도 괜찮아?` },
      ],
    },
    en: {
      headword: `not mind / not bother`,
      meaning: [`jemandem nichts ausmachen`],
      examples: [
        { en: `It doesn't seem to bother you.`, de: `Es scheint dir ja nichts auszumachen.` },
        { en: `Do you mind if I open the window?`, de: `Macht es dir was aus, wenn ich das Fenster öffne?` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 6,
    pos: "동",
    de: {
      headword: `schnappen`,
      meaning: `채 가다, 가로채다`,
      examples: [
        { de: `…wenn sich dieses Mädchen deinen Sohn schnappt.`, ko: `저 애가 네 아들을 채 가면…` },
        { de: `Schnell, schnapp dir den Ball!`, ko: `빨리, 공 잡아!` },
      ],
    },
    en: {
      headword: `snatch / grab`,
      meaning: [`schnappen`],
      examples: [
        { en: `…if that girl snatches your son.`, de: `…wenn sich dieses Mädchen deinen Sohn schnappt.` },
        { en: `Quick, grab the ball!`, de: `Schnell, schnapp dir den Ball!` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 7,
    pos: "형",
    de: {
      headword: `streng`,
      meaning: `엄격한`,
      examples: [
        { de: `Sei nicht so streng mit ihnen.`, ko: `그들에게 너무 엄하지 마.` },
        { de: `Mein Lehrer ist sehr streng.`, ko: `우리 선생님은 아주 엄격하다.` },
      ],
    },
    en: {
      headword: `strict`,
      meaning: [`streng`],
      examples: [
        { en: `Don't be so strict with them.`, de: `Sei nicht so streng mit ihnen.` },
        { en: `My teacher is very strict.`, de: `Mein Lehrer ist sehr streng.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 8,
    pos: "구",
    de: {
      headword: `mitten in der Nacht`,
      meaning: `한밤중에`,
      examples: [
        { de: `Sie werden uns mitten in der Nacht weglaufen.`, ko: `한밤중에 도망칠 거야.` },
        { de: `Mitten in der Nacht klingelte das Telefon.`, ko: `한밤중에 전화가 울렸다.` },
      ],
    },
    en: {
      headword: `in the middle of the night`,
      meaning: [`mitten in der Nacht`],
      examples: [
        { en: `They'll run away from us in the middle of the night.`, de: `Sie werden uns mitten in der Nacht weglaufen.` },
        { en: `The phone rang in the middle of the night.`, de: `Mitten in der Nacht klingelte das Telefon.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 9,
    pos: "형",
    de: {
      headword: `peinlich`,
      meaning: `창피한, 민망한`,
      examples: [
        { de: `Es wäre peinlich, wenn alle davon wüssten.`, ko: `다들 알면 창피할 거야.` },
        { de: `Das ist mir furchtbar peinlich.`, ko: `그건 나한테 정말 창피해.` },
      ],
    },
    en: {
      headword: `embarrassing`,
      meaning: [`peinlich`],
      examples: [
        { en: `It would be embarrassing if everyone knew.`, de: `Es wäre peinlich, wenn alle davon wüssten.` },
        { en: `That's terribly embarrassing for me.`, de: `Das ist mir furchtbar peinlich.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 10,
    pos: "구",
    de: {
      headword: `sich von selbst erledigen`,
      meaning: `알아서 해결되다`,
      examples: [
        { de: `Es wird sich irgendwann von selbst erledigen.`, ko: `언젠가 알아서 해결될 거야.` },
        { de: `Das Problem erledigt sich oft von selbst.`, ko: `그 문제는 자주 알아서 해결된다.` },
      ],
    },
    en: {
      headword: `resolve itself`,
      meaning: [`sich von selbst erledigen`],
      examples: [
        { en: `It will resolve itself somehow.`, de: `Es wird sich irgendwann von selbst erledigen.` },
        { en: `The problem often resolves itself.`, de: `Das Problem erledigt sich oft von selbst.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 11,
    pos: "구",
    de: {
      headword: `sowieso nichts ändern können`,
      meaning: `어차피 바꿀 수 없다`,
      examples: [
        { de: `Ändern können wir sowieso nichts.`, ko: `어차피 우리는 바꿀 수 없어.` },
        { de: `Dagegen können wir sowieso nichts machen.`, ko: `어차피 그건 어쩔 수 없어.` },
      ],
    },
    en: {
      headword: `can't change it anyway`,
      meaning: [`sowieso nichts ändern können`],
      examples: [
        { en: `We can't change it anyway.`, de: `Ändern können wir sowieso nichts.` },
        { en: `There's nothing we can do about it anyway.`, de: `Dagegen können wir sowieso nichts machen.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 12,
    pos: "동",
    de: {
      headword: `ausnutzen`,
      meaning: `이용하다, 착취하다`,
      examples: [
        { de: `Er ist zu klug, um sich ausnutzen zu lassen.`, ko: `그는 이용당하기엔 너무 똑똑해.` },
        { de: `Lass dich nicht ausnutzen!`, ko: `이용당하지 마!` },
      ],
    },
    en: {
      headword: `take advantage of / exploit`,
      meaning: [`ausnutzen`],
      examples: [
        { en: `He's too smart to let himself be exploited.`, de: `Er ist zu klug, um sich ausnutzen zu lassen.` },
        { en: `Don't let yourself be taken advantage of!`, de: `Lass dich nicht ausnutzen!` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 13,
    pos: "명",
    de: {
      headword: `das Mitleid`,
      meaning: `동정, 측은함`,
      examples: [
        { de: `Du denkst, ich mach das aus Mitleid?`, ko: `동정해서 그러는 줄 알아?` },
        { de: `Aus Mitleid habe ich ihm geholfen.`, ko: `동정심에 그를 도와줬다.` },
      ],
    },
    en: {
      headword: `pity / compassion`,
      meaning: [`das Mitleid`],
      examples: [
        { en: `You think I'm doing this out of pity?`, de: `Du denkst, ich mach das aus Mitleid?` },
        { en: `I helped him out of pity.`, de: `Aus Mitleid habe ich ihm geholfen.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 14,
    pos: "명",
    de: {
      headword: `der Glückspilz`,
      meaning: `행운아`,
      examples: [
        { de: `Ich bin ein Glückspilz.`, ko: `난 행운아야.` },
        { de: `Du bist echt ein Glückspilz!`, ko: `너 진짜 행운아다!` },
      ],
    },
    en: {
      headword: `lucky devil / lucky person`,
      meaning: [`der Glückspilz`],
      examples: [
        { en: `I'm a lucky devil.`, de: `Ich bin ein Glückspilz.` },
        { en: `You're such a lucky person!`, de: `Du bist echt ein Glückspilz!` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 15,
    pos: "형",
    de: {
      headword: `übrig`,
      meaning: `남은`,
      examples: [
        { de: `…übrig gebliebene Milch.`, ko: `남은 가루우유.` },
        { de: `Ist noch Pizza übrig?`, ko: `피자 남은 거 있어?` },
      ],
    },
    en: {
      headword: `left over`,
      meaning: [`übrig`],
      examples: [
        { en: `…leftover milk.`, de: `…übrig gebliebene Milch.` },
        { en: `Is there any pizza left?`, de: `Ist noch Pizza übrig?` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 16,
    pos: "구",
    de: {
      headword: `den Grund nennen`,
      meaning: `이유를 대다`,
      examples: [
        { de: `Nenn mir doch endlich den Grund.`, ko: `이제 좀 이유를 말해 봐.` },
        { de: `Kannst du den Grund dafür nennen?`, ko: `그 이유를 말할 수 있어?` },
      ],
    },
    en: {
      headword: `give the reason`,
      meaning: [`den Grund nennen`],
      examples: [
        { en: `Just tell me the reason already.`, de: `Nenn mir doch endlich den Grund.` },
        { en: `Can you give a reason for that?`, de: `Kannst du den Grund dafür nennen?` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 17,
    pos: "구",
    de: {
      headword: `sich vorbereiten auf`,
      meaning: `~에 대비하다, 준비하다`,
      examples: [
        { de: `Ich habe mich darauf vorbereitet, seit ich 14 war.`, ko: `14살 때부터 그걸 준비했어.` },
        { de: `Bereite dich gut auf die Prüfung vor.`, ko: `시험 잘 준비해.` },
      ],
    },
    en: {
      headword: `prepare for`,
      meaning: [`sich vorbereiten auf`],
      examples: [
        { en: `I've been preparing for this since I was 14.`, de: `Ich habe mich darauf vorbereitet, seit ich 14 war.` },
        { en: `Prepare well for the exam.`, de: `Bereite dich gut auf die Prüfung vor.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 18,
    pos: "명",
    de: {
      headword: `die erste Liebe`,
      meaning: `첫사랑`,
      examples: [
        { de: `Sie erinnern mich an meine erste Liebe.`, ko: `첫사랑이 생각나네요.` },
        { de: `Die erste Liebe vergisst man nie.`, ko: `첫사랑은 절대 안 잊어.` },
      ],
    },
    en: {
      headword: `first love`,
      meaning: [`die erste Liebe`],
      examples: [
        { en: `They remind me of my first love.`, de: `Sie erinnern mich an meine erste Liebe.` },
        { en: `You never forget your first love.`, de: `Die erste Liebe vergisst man nie.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 19,
    pos: "형",
    de: {
      headword: `ohnmächtig`,
      meaning: `기절한`,
      examples: [
        { de: `…dass man von den Kopfschmerzen fast ohnmächtig wird.`, ko: `머리가 아파 거의 기절할 지경이다.` },
        { de: `Sie ist ohnmächtig geworden.`, ko: `그녀는 기절했다.` },
      ],
    },
    en: {
      headword: `unconscious / fainting`,
      meaning: [`ohnmächtig`],
      examples: [
        { en: `…so that you almost faint from the headache.`, de: `…dass man von den Kopfschmerzen fast ohnmächtig wird.` },
        { en: `She fainted.`, de: `Sie ist ohnmächtig geworden.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 20,
    pos: "동",
    de: {
      headword: `entsorgen`,
      meaning: `버리다, 처리하다`,
      examples: [
        { de: `Kannst du dieses Ding hier nicht endlich entsorgen?`, ko: `이거 좀 버리든가 치우든가 해.` },
        { de: `Alte Batterien muss man richtig entsorgen.`, ko: `폐건전지는 제대로 버려야 한다.` },
      ],
    },
    en: {
      headword: `dispose of / throw away`,
      meaning: [`entsorgen`],
      examples: [
        { en: `Can't you finally dispose of this thing?`, de: `Kannst du dieses Ding hier nicht endlich entsorgen?` },
        { en: `Old batteries must be disposed of properly.`, de: `Alte Batterien muss man richtig entsorgen.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 21,
    pos: "동",
    de: {
      headword: `sich widmen`,
      meaning: `몰두하다, 바치다`,
      examples: [
        { de: `…hätte ich mich noch mehr der Liebe gewidmet.`, ko: `사랑에 더 진하게 살아 봤을 텐데.` },
        { de: `Sie widmet sich ganz ihrer Arbeit.`, ko: `그녀는 일에 온전히 몰두한다.` },
      ],
    },
    en: {
      headword: `devote oneself to`,
      meaning: [`sich widmen`],
      examples: [
        { en: `…I would have devoted myself more to love.`, de: `…hätte ich mich noch mehr der Liebe gewidmet.` },
        { en: `She devotes herself entirely to her work.`, de: `Sie widmet sich ganz ihrer Arbeit.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 22,
    pos: "형",
    de: {
      headword: `launisch`,
      meaning: `변덕스러운`,
      examples: [
        { de: `Warum ist der Frühling so launisch?`, ko: `봄은 왜 그렇게 변덕스러울까?` },
        { de: `Er ist heute wieder launisch.`, ko: `그는 오늘 또 변덕스러워.` },
      ],
    },
    en: {
      headword: `moody / fickle`,
      meaning: [`launisch`],
      examples: [
        { en: `Why is spring so fickle?`, de: `Warum ist der Frühling so launisch?` },
        { en: `He's moody again today.`, de: `Er ist heute wieder launisch.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 23,
    pos: "부",
    de: {
      headword: `moralisch`,
      meaning: `도덕적으로`,
      examples: [
        { de: `Ich bin moralisch gesehen eine Jungfrau.`, ko: `도의적으로는 처녀라고요.` },
        { de: `Moralisch gesehen ist das falsch.`, ko: `도덕적으로 보면 그건 틀렸다.` },
      ],
    },
    en: {
      headword: `morally`,
      meaning: [`moralisch`],
      examples: [
        { en: `Morally speaking, I'm a virgin.`, de: `Ich bin moralisch gesehen eine Jungfrau.` },
        { en: `Morally speaking, that's wrong.`, de: `Moralisch gesehen ist das falsch.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 24,
    pos: "구",
    de: {
      headword: `Rücksicht nehmen auf`,
      meaning: `~을 배려하다`,
      examples: [
        { de: `Wieso soll ich auf die Kinder Rücksicht nehmen?`, ko: `왜 그 아이들까지 배려해야 하는데?` },
        { de: `Nimm bitte Rücksicht auf die Nachbarn.`, ko: `이웃을 좀 배려해 줘.` },
      ],
    },
    en: {
      headword: `be considerate of / take into account`,
      meaning: [`Rücksicht nehmen auf`],
      examples: [
        { en: `Why should I make allowances for the children?`, de: `Wieso soll ich auf die Kinder Rücksicht nehmen?` },
        { en: `Please be considerate of the neighbors.`, de: `Nimm bitte Rücksicht auf die Nachbarn.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 25,
    pos: "구",
    de: {
      headword: `das Gesicht wahren`,
      meaning: `체면을 지키다`,
      examples: [
        { de: `Willst du nach außen hin dein Gesicht wahren?`, ko: `겉으로 체면 차리려는 거야?` },
        { de: `Er wollte nur sein Gesicht wahren.`, ko: `그는 체면만 지키려 했다.` },
      ],
    },
    en: {
      headword: `save face`,
      meaning: [`das Gesicht wahren`],
      examples: [
        { en: `Do you want to save face outwardly?`, de: `Willst du nach außen hin dein Gesicht wahren?` },
        { en: `He only wanted to save face.`, de: `Er wollte nur sein Gesicht wahren.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 26,
    pos: "동",
    de: {
      headword: `hinzuverdienen`,
      meaning: `부수입을 벌다`,
      examples: [
        { de: `…wenigstens in der Fabrik für uns was hinzuverdienen.`, ko: `공장에서라도 보탬이 되게 돈을 벌든지.` },
        { de: `Viele Studenten verdienen abends hinzu.`, ko: `많은 학생들이 저녁에 부업으로 번다.` },
      ],
    },
    en: {
      headword: `earn extra`,
      meaning: [`hinzuverdienen`],
      examples: [
        { en: `…at least earn something extra for us in the factory.`, de: `…wenigstens in der Fabrik für uns was hinzuverdienen.` },
        { en: `Many students earn extra money in the evenings.`, de: `Viele Studenten verdienen abends hinzu.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 27,
    pos: "구",
    de: {
      headword: `Geld übrig haben`,
      meaning: `여윳돈이 있다`,
      examples: [
        { de: `Hast du vielleicht Geld übrig?`, ko: `혹시 여윳돈 있어?` },
        { de: `Ich habe gerade kein Geld übrig.`, ko: `지금은 여윳돈이 없어.` },
      ],
    },
    en: {
      headword: `have money to spare`,
      meaning: [`Geld übrig haben`],
      examples: [
        { en: `Do you maybe have money to spare?`, de: `Hast du vielleicht Geld übrig?` },
        { en: `I don't have any spare money right now.`, de: `Ich habe gerade kein Geld übrig.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 28,
    pos: "동",
    de: {
      headword: `protestieren`,
      meaning: `항의하다`,
      examples: [
        { de: `Habt ihr da gar nicht protestiert?`, ko: `그때 항의도 안 했어?` },
        { de: `Die Bürger protestieren gegen die Maßnahme.`, ko: `시민들이 그 조치에 항의한다.` },
      ],
    },
    en: {
      headword: `protest`,
      meaning: [`protestieren`],
      examples: [
        { en: `Didn't you protest at all?`, de: `Habt ihr da gar nicht protestiert?` },
        { en: `Citizens are protesting against the measure.`, de: `Die Bürger protestieren gegen die Maßnahme.` },
      ],
    },
  }),
  makePair({
    day: DAY4,
    slot: 29,
    pos: "구",
    de: {
      headword: `jemanden auf seine Seite ziehen`,
      meaning: `자기 편으로 끌어들이다`,
      examples: [
        { de: `Sie versucht, sie jetzt schon auf ihre Seite zu ziehen.`, ko: `벌써 자기 편 만들려고 하네.` },
        { de: `Er wollte die Kollegen auf seine Seite ziehen.`, ko: `그는 동료들을 자기 편으로 끌어들이려 했다.` },
      ],
    },
    en: {
      headword: `win someone over`,
      meaning: [`jemanden auf seine Seite ziehen`],
      examples: [
        { en: `She's already trying to win them over to her side.`, de: `Sie versucht, sie jetzt schon auf ihre Seite zu ziehen.` },
        { en: `He wanted to win the colleagues over to his side.`, de: `Er wollte die Kollegen auf seine Seite ziehen.` },
      ],
    },
  })
];

const DAY5 = 5;
const DATE5 = "day-05";
const TOPIC5 = "2화 · 가출 · 부산 · 배신";
const day05Pairs = [
  makePair({
    day: DAY5,
    slot: 0,
    pos: "동",
    de: {
      headword: `einschleimen`,
      meaning: `아부하다, 비위를 맞추다`,
      examples: [
        { de: `Warum muss ich mich bei ihr einschleimen?`, ko: `왜 그 애 비위까지 맞춰야 해?` },
        { de: `Hör auf, dich beim Chef einzuschleimen.`, ko: `상사한테 아부하지 마.` },
      ],
    },
    en: {
      headword: `suck up / butter up`,
      meaning: [`einschleimen`],
      examples: [
        { en: `Why do I have to suck up to her?`, de: `Warum muss ich mich bei ihr einschleimen?` },
        { en: `Stop sucking up to the boss.`, de: `Hör auf, dich beim Chef einzuschleimen.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 1,
    pos: "동",
    de: {
      headword: `hintergehen`,
      meaning: `배신하다, 속이다`,
      examples: [
        { de: `…würdest mich nicht hintergehen.`, ko: `날 속이지 않을 거라고 했잖아.` },
        { de: `Er hat seine Freunde hintergangen.`, ko: `그는 친구들을 배신했다.` },
      ],
    },
    en: {
      headword: `deceive / double-cross`,
      meaning: [`hintergehen`],
      examples: [
        { en: `…you wouldn't deceive me.`, de: `…würdest mich nicht hintergehen.` },
        { en: `He double-crossed his friends.`, de: `Er hat seine Freunde hintergangen.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 2,
    pos: "동",
    de: {
      headword: `versprechen`,
      meaning: `약속하다`,
      examples: [
        { de: `Du hast es versprochen.`, ko: `약속했잖아.` },
        { de: `Versprich mir, dass du vorsichtig bist.`, ko: `조심하겠다고 약속해 줘.` },
      ],
    },
    en: {
      headword: `promise`,
      meaning: [`versprechen`],
      examples: [
        { en: `You promised.`, de: `Du hast es versprochen.` },
        { en: `Promise me you'll be careful.`, de: `Versprich mir, dass du vorsichtig bist.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 3,
    pos: "구",
    de: {
      headword: `ganz allein dastehen`,
      meaning: `홀로 남겨지다`,
      examples: [
        { de: `Das heißt, du stehst ganz allein da.`, ko: `결국 너 혼자라는 거야.` },
        { de: `Nach der Trennung stand sie ganz allein da.`, ko: `헤어진 뒤 그녀는 완전히 홀로였다.` },
      ],
    },
    en: {
      headword: `be left all alone`,
      meaning: [`ganz allein dastehen`],
      examples: [
        { en: `That means you're left all alone.`, de: `Das heißt, du stehst ganz allein da.` },
        { en: `After the breakup she was left all alone.`, de: `Nach der Trennung stand sie ganz allein da.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 4,
    pos: "동",
    de: {
      headword: `klarkommen`,
      meaning: `해내다, 어떻게든 버티다`,
      examples: [
        { de: `Du musst alleine klarkommen.`, ko: `너 혼자 헤쳐나가야 해.` },
        { de: `Kommst du ohne Hilfe klar?`, ko: `도움 없이 괜찮아?` },
      ],
    },
    en: {
      headword: `manage / get by`,
      meaning: [`klarkommen`],
      examples: [
        { en: `You have to manage on your own.`, de: `Du musst alleine klarkommen.` },
        { en: `Can you manage without help?`, de: `Kommst du ohne Hilfe klar?` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 5,
    pos: "명",
    de: {
      headword: `das Festland`,
      meaning: `육지, 본토`,
      examples: [
        { de: `Außerdem willst du doch unbedingt aufs Festland.`, ko: `게다가 너는 육지에 안달 아니야.` },
        { de: `Vom Festland aus sieht die Insel klein aus.`, ko: `육지에서 보면 섬이 작아 보인다.` },
      ],
    },
    en: {
      headword: `mainland`,
      meaning: [`das Festland`],
      examples: [
        { en: `Besides, you desperately want to go to the mainland.`, de: `Außerdem willst du doch unbedingt aufs Festland.` },
        { en: `From the mainland the island looks small.`, de: `Vom Festland aus sieht die Insel klein aus.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 6,
    pos: "형",
    de: {
      headword: `willkommen`,
      meaning: `환영받는`,
      examples: [
        { de: `Du wirst bei niemandem willkommen sein.`, ko: `아무도 널 반기지 않을 거야.` },
        { de: `Ihr seid hier immer willkommen.`, ko: `너희는 여기 언제나 환영이야.` },
      ],
    },
    en: {
      headword: `welcome`,
      meaning: [`willkommen`],
      examples: [
        { en: `You won't be welcome anywhere.`, de: `Du wirst bei niemandem willkommen sein.` },
        { en: `You're always welcome here.`, de: `Ihr seid hier immer willkommen.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 7,
    pos: "명",
    de: {
      headword: `die Chance`,
      meaning: `기회`,
      examples: [
        { de: `Das hier ist unsere einzige Chance.`, ko: `이게 우리 유일한 기회야.` },
        { de: `Nutze die Chance, solange du sie hast.`, ko: `기회가 있을 때 잡아.` },
      ],
    },
    en: {
      headword: `chance / opportunity`,
      meaning: [`die Chance`],
      examples: [
        { en: `This is our only chance.`, de: `Das hier ist unsere einzige Chance.` },
        { en: `Take the chance while you have it.`, de: `Nutze die Chance, solange du sie hast.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 8,
    pos: "구",
    de: {
      headword: `kein Zurück mehr`,
      meaning: `되돌릴 수 없음`,
      examples: [
        { de: `…gibt es für uns beide kein Zurück mehr.`, ko: `우리 둘에게는 더 이상 돌아갈 길이 없어.` },
        { de: `Ab jetzt gibt es kein Zurück mehr.`, ko: `이제부터는 되돌릴 수 없어.` },
      ],
    },
    en: {
      headword: `no turning back`,
      meaning: [`kein Zurück mehr`],
      examples: [
        { en: `…there's no turning back for either of us.`, de: `…gibt es für uns beide kein Zurück mehr.` },
        { en: `From now on there's no turning back.`, de: `Ab jetzt gibt es kein Zurück mehr.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 9,
    pos: "동",
    de: {
      headword: `vereinen`,
      meaning: `합치다, 결합하다`,
      examples: [
        { de: `Wenn wir jetzt dein Leben und mein Leben vereinen…`, ko: `이제 네 인생과 내 인생을 합치면…` },
        { de: `Die beiden Firmen wurden vereint.`, ko: `두 회사가 합병되었다.` },
      ],
    },
    en: {
      headword: `unite / join`,
      meaning: [`vereinen`],
      examples: [
        { en: `If we unite your life and my life now…`, de: `Wenn wir jetzt dein Leben und mein Leben vereinen…` },
        { en: `The two companies were united.`, de: `Die beiden Firmen wurden vereint.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 10,
    pos: "구",
    de: {
      headword: `sich trauen`,
      meaning: `감히 ~하다, 배짱이 있다`,
      examples: [
        { de: `Traust du dich doch nicht, dann sag es jetzt.`, ko: `쫄리면 지금 말해.` },
        { de: `Ich traue mich nicht, ihn anzurufen.`, ko: `그에게 전화할 용기가 안 나.` },
      ],
    },
    en: {
      headword: `dare`,
      meaning: [`sich trauen`],
      examples: [
        { en: `If you don't dare, say so now.`, de: `Traust du dich doch nicht, dann sag es jetzt.` },
        { en: `I don't dare call him.`, de: `Ich traue mich nicht, ihn anzurufen.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 11,
    pos: "동",
    de: {
      headword: `aufhalten`,
      meaning: `막다, 지체시키다`,
      examples: [
        { de: `Wer kann schon den Frühling aufhalten?`, ko: `쳐들어오는 봄을 누가 막겠어?` },
        { de: `Nichts kann uns aufhalten.`, ko: `그 무엇도 우리를 막을 수 없어.` },
      ],
    },
    en: {
      headword: `stop / hold back`,
      meaning: [`aufhalten`],
      examples: [
        { en: `Who can stop spring from coming?`, de: `Wer kann schon den Frühling aufhalten?` },
        { en: `Nothing can stop us.`, de: `Nichts kann uns aufhalten.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 12,
    pos: "형",
    de: {
      headword: `minderjährig`,
      meaning: `미성년의`,
      examples: [
        { de: `Ihr seid minderjährig, nicht?`, ko: `너희 미성년자지?` },
        { de: `Minderjährige dürfen das nicht kaufen.`, ko: `미성년자는 그걸 살 수 없다.` },
      ],
    },
    en: {
      headword: `underage / minor`,
      meaning: [`minderjährig`],
      examples: [
        { en: `You're underage, right?`, de: `Ihr seid minderjährig, nicht?` },
        { en: `Minors are not allowed to buy that.`, de: `Minderjährige dürfen das nicht kaufen.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 13,
    pos: "명",
    de: {
      headword: `der Ausreißer`,
      meaning: `가출한 사람`,
      examples: [
        { de: `Ihr beide seid Ausreißer.`, ko: `너희 둘 가출이지.` },
        { de: `Die Polizei sucht den Ausreißer.`, ko: `경찰이 가출자를 찾고 있다.` },
      ],
    },
    en: {
      headword: `runaway`,
      meaning: [`der Ausreißer`],
      examples: [
        { en: `You two are runaways.`, de: `Ihr beide seid Ausreißer.` },
        { en: `The police are looking for the runaway.`, de: `Die Polizei sucht den Ausreißer.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 14,
    pos: "형",
    de: {
      headword: `dreist`,
      meaning: `뻔뻔한, 당돌한`,
      examples: [
        { de: `Ihr Kinder heutzutage seid wirklich so dreist.`, ko: `요즘 애들은 정말 뻔뻔하다.` },
        { de: `Das war eine dreiste Lüge.`, ko: `그건 뻔뻔한 거짓말이었어.` },
      ],
    },
    en: {
      headword: `cheeky / bold`,
      meaning: [`dreist`],
      examples: [
        { en: `You kids these days are really cheeky.`, de: `Ihr Kinder heutzutage seid wirklich so dreist.` },
        { en: `That was a bold-faced lie.`, de: `Das war eine dreiste Lüge.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 15,
    pos: "구",
    de: {
      headword: `über Bord werfen`,
      meaning: `바다에 던져 버리다; (비유) 포기하다`,
      examples: [
        { de: `Dann werfen Sie uns über Bord.`, ko: `그럼 우릴 바다에 던져 버리세요.` },
        { de: `Wirf deine Pläne nicht einfach über Bord.`, ko: `계획을 그냥 포기하지 마.` },
      ],
    },
    en: {
      headword: `throw overboard`,
      meaning: [`über Bord werfen`],
      examples: [
        { en: `Then throw us overboard.`, de: `Dann werfen Sie uns über Bord.` },
        { en: `Don't just throw your plans overboard.`, de: `Wirf deine Pläne nicht einfach über Bord.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 16,
    pos: "형",
    de: {
      headword: `herablassend`,
      meaning: `거만한, 낮춰 보는`,
      examples: [
        { de: `Warum behandeln Sie uns so herablassend?`, ko: `왜 우리를 그렇게 낮춰 보세요?` },
        { de: `Sein Ton war herablassend.`, ko: `그의 말투가 거만했다.` },
      ],
    },
    en: {
      headword: `condescending`,
      meaning: [`herablassend`],
      examples: [
        { en: `Why are you treating us so condescendingly?`, de: `Warum behandeln Sie uns so herablassend?` },
        { en: `His tone was condescending.`, de: `Sein Ton war herablassend.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 17,
    pos: "명",
    de: {
      headword: `der Diebstahl`,
      meaning: `절도, 도난`,
      examples: [
        { de: `Ärgern Sie sich nicht zu sehr über den Diebstahl.`, ko: `도난 때문에 너무 화내지 마세요.` },
        { de: `Diebstahl wird angezeigt.`, ko: `절도는 고발된다.` },
      ],
    },
    en: {
      headword: `theft`,
      meaning: [`der Diebstahl`],
      examples: [
        { en: `Don't get too angry about the theft.`, de: `Ärgern Sie sich nicht zu sehr über den Diebstahl.` },
        { en: `Theft will be reported.`, de: `Diebstahl wird angezeigt.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 18,
    pos: "형",
    de: {
      headword: `frisch vermählt`,
      meaning: `신혼의`,
      examples: [
        { de: `Frisch vermählt, ja?`, ko: `신혼부부죠?` },
        { de: `Das frisch vermählte Paar lächelte.`, ko: `신혼부부가 미소 지었다.` },
      ],
    },
    en: {
      headword: `newlywed`,
      meaning: [`frisch vermählt`],
      examples: [
        { en: `Newlyweds, right?`, de: `Frisch vermählt, ja?` },
        { en: `The newlywed couple was smiling.`, de: `Das frisch vermählte Paar lächelte.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 19,
    pos: "명",
    de: {
      headword: `die Hochzeitsreise`,
      meaning: `신혼여행`,
      examples: [
        { de: `Sind Sie auf Hochzeitsreise?`, ko: `신혼여행 중이세요?` },
        { de: `Sie planen eine Hochzeitsreise nach Italien.`, ko: `그들은 이탈리아 신혼여행을 계획한다.` },
      ],
    },
    en: {
      headword: `honeymoon`,
      meaning: [`die Hochzeitsreise`],
      examples: [
        { en: `Are you on your honeymoon?`, de: `Sind Sie auf Hochzeitsreise?` },
        { en: `They're planning a honeymoon in Italy.`, de: `Sie planen eine Hochzeitsreise nach Italien.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 20,
    pos: "명",
    de: {
      headword: `die Wohlfahrt`,
      meaning: `자선, 복지`,
      examples: [
        { de: `Sind wir die Wohlfahrt?`, ko: `우리가 자선단체야?` },
        { de: `Das ist keine Wohlfahrtseinrichtung.`, ko: `여긴 복지시설이 아니야.` },
      ],
    },
    en: {
      headword: `charity / welfare`,
      meaning: [`die Wohlfahrt`],
      examples: [
        { en: `Are we a charity?`, de: `Sind wir die Wohlfahrt?` },
        { en: `This is not a welfare institution.`, de: `Das ist keine Wohlfahrtseinrichtung.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 21,
    pos: "동",
    de: {
      headword: `widersprechen`,
      meaning: `반박하다, 거스르다`,
      examples: [
        { de: `Du traust dich nicht, ihr zu widersprechen.`, ko: `할머니한테 대들 배짱이 없잖아.` },
        { de: `Ich muss dir leider widersprechen.`, ko: `유감이지만 반박해야겠어.` },
      ],
    },
    en: {
      headword: `contradict / talk back`,
      meaning: [`widersprechen`],
      examples: [
        { en: `You don't dare contradict her.`, de: `Du traust dich nicht, ihr zu widersprechen.` },
        { en: `I'm afraid I have to contradict you.`, de: `Ich muss dir leider widersprechen.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 22,
    pos: "형",
    de: {
      headword: `ungehobelt`,
      meaning: `무뚝뚝한, 세련되지 못한`,
      examples: [
        { de: `…den ungehobeltsten Kerl von ganz Jeju…`, ko: `제주에서 제일 멋대가리 없는 놈…` },
        { de: `Er wirkt ungehobelt, ist aber herzlich.`, ko: `무뚝뚝해 보여도 마음은 따뜻하다.` },
      ],
    },
    en: {
      headword: `rough / uncouth`,
      meaning: [`ungehobelt`],
      examples: [
        { en: `…the most uncouth guy on all of Jeju…`, de: `…den ungehobeltsten Kerl von ganz Jeju…` },
        { en: `He seems rough but is warm-hearted.`, de: `Er wirkt ungehobelt, ist aber herzlich.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 23,
    pos: "구",
    de: {
      headword: `hart wie Stahl`,
      meaning: `강철처럼 단단한`,
      examples: [
        { de: `Du bist Stahl. Hart wie Stahl.`, ko: `너는 무쇠야. 강철처럼 단단해.` },
        { de: `Seine Disziplin ist hart wie Stahl.`, ko: `그의 규율은 강철처럼 단단하다.` },
      ],
    },
    en: {
      headword: `hard as steel`,
      meaning: [`hart wie Stahl`],
      examples: [
        { en: `You're steel. Hard as steel.`, de: `Du bist Stahl. Hart wie Stahl.` },
        { en: `His discipline is hard as steel.`, de: `Seine Disziplin ist hart wie Stahl.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 24,
    pos: "명",
    de: {
      headword: `der Abstand`,
      meaning: `거리, 간격`,
      examples: [
        { de: `Hält man da soviel Abstand?`, ko: `그렇게 거리를 두고 자?` },
        { de: `Bitte halten Sie Abstand.`, ko: `거리를 유지해 주세요.` },
      ],
    },
    en: {
      headword: `distance / gap`,
      meaning: [`der Abstand`],
      examples: [
        { en: `Do people keep that much distance?`, de: `Hält man da soviel Abstand?` },
        { en: `Please keep your distance.`, de: `Bitte halten Sie Abstand.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 25,
    pos: "부",
    de: {
      headword: `angeblich`,
      meaning: `reportedly, 소문에`,
      examples: [
        { de: `Angeblich haben sie auf dem Schiff sogar…`, ko: `소문에 배에서도 아예…` },
        { de: `Er ist angeblich krank.`, ko: `그는 아프다고 한다.` },
      ],
    },
    en: {
      headword: `supposedly / allegedly`,
      meaning: [`angeblich`],
      examples: [
        { en: `Supposedly they even… on the ship.`, de: `Angeblich haben sie auf dem Schiff sogar…` },
        { en: `He's supposedly sick.`, de: `Er ist angeblich krank.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 26,
    pos: "구",
    de: {
      headword: `keinen Magen füllen`,
      meaning: `배를 채우지 못하다 (실속 없음)`,
      examples: [
        { de: `Romantik füllt keinen Magen.`, ko: `운치가 밥 먹여 주냐.` },
        { de: `Schöne Worte füllen keinen Magen.`, ko: `예쁜 말로 배는 안 차.` },
      ],
    },
    en: {
      headword: `doesn't fill a stomach`,
      meaning: [`keinen Magen füllen`],
      examples: [
        { en: `Romance doesn't fill a stomach.`, de: `Romantik füllt keinen Magen.` },
        { en: `Pretty words don't fill a stomach.`, de: `Schöne Worte füllen keinen Magen.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 27,
    pos: "동",
    de: {
      headword: `aufspüren`,
      meaning: `찾아내다, 추적하다`,
      examples: [
        { de: `Wie wollt ihr sie denn aufspüren?`, ko: `그걸 어디 가서 찾을 건데?` },
        { de: `Die Polizei hat den Dieb aufgespürt.`, ko: `경찰이 도둑을 찾아냈다.` },
      ],
    },
    en: {
      headword: `track down / locate`,
      meaning: [`aufspüren`],
      examples: [
        { en: `How do you plan to track them down?`, de: `Wie wollt ihr sie denn aufspüren?` },
        { en: `The police tracked down the thief.`, de: `Die Polizei hat den Dieb aufgespürt.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 28,
    pos: "명",
    de: {
      headword: `die Spezialität`,
      meaning: `특산물, 전문`,
      examples: [
        { de: `Hier, das ist eine Spezialität.`, ko: `이게 여기 특산이야.` },
        { de: `Pasta ist seine Spezialität.`, ko: `파스타가 그의 특기다.` },
      ],
    },
    en: {
      headword: `specialty`,
      meaning: [`die Spezialität`],
      examples: [
        { en: `Here, this is a specialty.`, de: `Hier, das ist eine Spezialität.` },
        { en: `Pasta is his specialty.`, de: `Pasta ist seine Spezialität.` },
      ],
    },
  }),
  makePair({
    day: DAY5,
    slot: 29,
    pos: "동",
    de: {
      headword: `bestohlen werden`,
      meaning: `도난당하다`,
      examples: [
        { de: `Hier werden Leute bestohlen.`, ko: `여기서 사람들 소매치기당해.` },
        { de: `Wir wurden im Zug bestohlen.`, ko: `기차에서 소매치기를 당했다.` },
      ],
    },
    en: {
      headword: `be robbed / have things stolen`,
      meaning: [`bestohlen werden`],
      examples: [
        { en: `People get robbed here.`, de: `Hier werden Leute bestohlen.` },
        { en: `We were robbed on the train.`, de: `Wir wurden im Zug bestohlen.` },
      ],
    },
  })
];

const poksakDaySources = [
  { day: DAY1, date: DATE1, topic: TOPIC1, pairs: day01Pairs },
  { day: DAY2, date: DATE2, topic: TOPIC2, pairs: day02Pairs },
  { day: DAY3, date: DATE3, topic: TOPIC3, pairs: day03Pairs },
  { day: DAY4, date: DATE4, topic: TOPIC4, pairs: day04Pairs },
  { day: DAY5, date: DATE5, topic: TOPIC5, pairs: day05Pairs },
];

export const poksakVocabDays = buildChainedDays(poksakDaySources);

const poksakByMode = {
  "de-ko": poksakVocabDays.map((d) => d.forMode("de-ko")),
  "en-de": poksakVocabDays.map((d) => d.forMode("en-de")),
};

export function listPoksakDaysForMode(modeId) {
  const list = poksakByMode[modeId] || [];
  return [...list].sort((a, b) => (a.day || 0) - (b.day || 0));
}

export function findPoksakDayByDate(modeId, date) {
  const list = poksakByMode[modeId] || [];
  return list.find((d) => d.date === date) || list[0] || null;
}
