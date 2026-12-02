/** Latein · 2. KA — Karteikarten (Latein → Form · Deutsch)
 *  Vokabelliste für die 2. KA (zusätzlich zu L. 22) · Klasse 8a · Nov. 2026
 */

export const LATIN_VOCAB_KA2_BOOK_ID = "book-latin-vocab-ka2";

/** @param {string} form @param {string} meaning */
const back = (form, meaning) => `${form}\n\n${meaning}`;

/** @param {string} id @param {string} term @param {string} form @param {string} meaning */
const card = (id, term, form, meaning) => ({
  id,
  term,
  explanationDe: back(form, meaning),
});

export const latinVocabKa2Cards = [
  // —— A–I ——
  card(
    "card-latin-ka2-alius",
    "alius",
    "alia, aliud (Gen. alterīus, Dat. aliī)",
    "ein anderer",
  ),
  card("card-latin-ka2-animus", "animus", "animī m.", "Geist, Gemüt, Herz; Mut"),
  card("card-latin-ka2-audire", "audīre", "audiō, audīvī", "hören, zuhören"),
  card("card-latin-ka2-avaritia", "avāritia", "avāritiae f.", "Habgier, Geiz"),
  card("card-latin-ka2-censere", "cēnsēre", "cēnseō", "denken, meinen"),
  card("card-latin-ka2-clamare", "clāmāre", "clāmō", "rufen"),
  card("card-latin-ka2-cogitare", "cōgitāre", "cōgitō", "denken"),
  card(
    "card-latin-ka2-cognoscere",
    "cognōscere",
    "cognōscō, cognōvī, cognitum",
    "erfahren, in Erfahrung bringen, erkennen, kennenlernen",
  ),
  card(
    "card-latin-ka2-constituere",
    "cōnstituere",
    "cōnstituō, cōnstituī, cōnstitūtum",
    "beschließen",
  ),
  card("card-latin-ka2-cum", "cum", "Präp. + Abl.", "mit, zusammen mit"),
  card("card-latin-ka2-cur", "cūr?", "—", "warum?"),
  card("card-latin-ka2-de", "dē", "Präp. + Abl.", "um, über"),
  card("card-latin-ka2-dicere", "dīcere", "dīcō, dīxī, dictum", "sagen, nennen"),
  card("card-latin-ka2-divitiae", "dīvitiae", "dīvitiārum f. Pl.", "Reichtum"),
  card(
    "card-latin-ka2-dubitare",
    "dubitāre",
    "dubitō + Inf.",
    "zögern (etw. zu tun)",
  ),
  card("card-latin-ka2-errare", "errāre", "errō", "irren, sich irren"),
  card(
    "card-latin-ka2-error",
    "error",
    "errōris m.",
    "Irrfahrt; Irrtum, Fehler",
  ),
  card("card-latin-ka2-esse", "esse", "sum, fuī", "sein"),
  card("card-latin-ka2-felix", "fēlīx", "Gen. fēlīcis", "glücklich"),
  card(
    "card-latin-ka2-fortunae",
    "fortūnae",
    "fortūnārum f. Pl.",
    "Vermögen, Reichtümer",
  ),
  card(
    "card-latin-ka2-gravis",
    "gravis",
    "gravis m./f., grave n.",
    "ernst, charakterfest",
  ),
  card(
    "card-latin-ka2-hic",
    "hic",
    "hic m., haec f., hoc n. (Dem.-Pron.)",
    "dieser, der hier",
  ),
  card("card-latin-ka2-homo", "homō", "hominis m.", "Mensch, Mann"),
  card("card-latin-ka2-improbus", "improbus", "-a, -um", "schlecht, böse"),
  card("card-latin-ka2-in", "in", "Präp. + Abl.", "in, an, auf, bei"),
  card("card-latin-ka2-intellegere", "intellegere", "intellegō", "bemerken"),
  card(
    "card-latin-ka2-is",
    "is",
    "is m., ea f., id n. (Dem.-Pron.)",
    "dieser, der(jenige)",
  ),
  card("card-latin-ka2-ita", "ita", "Adv.", "so"),
  card("card-latin-ka2-iustus", "iūstus", "-a, -um", "gerecht"),

  // —— L–V ——
  card("card-latin-ka2-libertas", "lībertās", "lībertātis f.", "Freiheit"),
  card("card-latin-ka2-luxuria", "lūxuria", "lūxuriae f.", "Genusssucht"),
  card("card-latin-ka2-modus", "modus", "modī m.", "Art, Weise"),
  card("card-latin-ka2-mors", "mors", "mortis f.", "Tod"),
  card("card-latin-ka2-multi", "multī", "-ae, -a Pl.", "viele"),
  card("card-latin-ka2-narrare", "nārrāre", "nārrō, nārrāvī", "erzählen"),
  card("card-latin-ka2-nescire", "nescīre", "nesciō", "nicht wissen"),
  card("card-latin-ka2-nonnulli", "nōnnūllī", "-ae, -a Pl.", "einige, manche"),
  card(
    "card-latin-ka2-nullus",
    "nūllus",
    "-a, -um (Gen. nūllīus, Dat. nūllī)",
    "keiner",
  ),
  card(
    "card-latin-ka2-omnis",
    "omnis",
    "omne",
    "jeder, ganz (Singular), alle (Plural)",
  ),
  card("card-latin-ka2-placere", "placēre", "placeō", "gefallen, Spaß machen"),
  card(
    "card-latin-ka2-praeclarus",
    "praeclārus",
    "-a, -um",
    "ausgezeichnet, berühmt",
  ),
  card("card-latin-ka2-probus", "probus", "-a, -um", "anständig, tüchtig, gut"),
  card("card-latin-ka2-prudens", "prūdēns", "Gen. prūdentis", "klug"),
  card("card-latin-ka2-putare", "putāre", "putō", "glauben, meinen"),
  card(
    "card-latin-ka2-qui",
    "quī",
    "quae, quod (Rel.-Pron.)",
    "der/welcher, die/welche, das/welches",
  ),
  card(
    "card-latin-ka2-relinquere",
    "relinquere",
    "relinquō, relīquī, relictum",
    "zurücklassen, verlassen",
  ),
  card("card-latin-ka2-res", "rēs", "reī f.", "Sache, Vorfall"),
  card("card-latin-ka2-rex", "rēx", "rēgis m.", "König"),
  card(
    "card-latin-ka2-sapere",
    "sapere",
    "sapiō",
    "Verstand gebrauchen, Verstand haben",
  ),
  card("card-latin-ka2-sed", "sed", "Konj.", "aber, sondern"),
  card("card-latin-ka2-sine", "sine", "Präp. + Abl.", "ohne"),
  card(
    "card-latin-ka2-spectare",
    "spectāre",
    "spectō",
    "anschauen, betrachten, sehen",
  ),
  card("card-latin-ka2-spes", "spēs", "speī f.", "Hoffnung"),
  card("card-latin-ka2-venire", "venīre", "veniō, vēnī", "kommen"),
  card("card-latin-ka2-vir", "vir", "virī m.", "Mann"),
  card(
    "card-latin-ka2-virtus",
    "virtūs",
    "virtūtis f.",
    "Tapferkeit, Tugend",
  ),
  card("card-latin-ka2-vita", "vīta", "vītae f.", "Leben"),
  card("card-latin-ka2-vivere", "vīvere", "vīvō, vīxī", "leben"),
  card("card-latin-ka2-vobis", "vōbīs", "Dat./Abl. von vōs", "euch"),
  card(
    "card-latin-ka2-vocare",
    "vocāre",
    "vocō, vocāvī, vocātum",
    "rufen, nennen",
  ),
  card(
    "card-latin-ka2-voluptas",
    "voluptās",
    "voluptātis f.",
    "Vergnügen, Vergnügung",
  ),
  card("card-latin-ka2-vos", "vōs", "—", "ihr/euch"),
];

export const latinVocabKa2Sections = [
  {
    id: "section-latin-ka2-a-i",
    title: "A–I",
    cardIds: [
      "card-latin-ka2-alius",
      "card-latin-ka2-animus",
      "card-latin-ka2-audire",
      "card-latin-ka2-avaritia",
      "card-latin-ka2-censere",
      "card-latin-ka2-clamare",
      "card-latin-ka2-cogitare",
      "card-latin-ka2-cognoscere",
      "card-latin-ka2-constituere",
      "card-latin-ka2-cum",
      "card-latin-ka2-cur",
      "card-latin-ka2-de",
      "card-latin-ka2-dicere",
      "card-latin-ka2-divitiae",
      "card-latin-ka2-dubitare",
      "card-latin-ka2-errare",
      "card-latin-ka2-error",
      "card-latin-ka2-esse",
      "card-latin-ka2-felix",
      "card-latin-ka2-fortunae",
      "card-latin-ka2-gravis",
      "card-latin-ka2-hic",
      "card-latin-ka2-homo",
      "card-latin-ka2-improbus",
      "card-latin-ka2-in",
      "card-latin-ka2-intellegere",
      "card-latin-ka2-is",
      "card-latin-ka2-ita",
      "card-latin-ka2-iustus",
    ],
  },
  {
    id: "section-latin-ka2-l-v",
    title: "L–V",
    cardIds: [
      "card-latin-ka2-libertas",
      "card-latin-ka2-luxuria",
      "card-latin-ka2-modus",
      "card-latin-ka2-mors",
      "card-latin-ka2-multi",
      "card-latin-ka2-narrare",
      "card-latin-ka2-nescire",
      "card-latin-ka2-nonnulli",
      "card-latin-ka2-nullus",
      "card-latin-ka2-omnis",
      "card-latin-ka2-placere",
      "card-latin-ka2-praeclarus",
      "card-latin-ka2-probus",
      "card-latin-ka2-prudens",
      "card-latin-ka2-putare",
      "card-latin-ka2-qui",
      "card-latin-ka2-relinquere",
      "card-latin-ka2-res",
      "card-latin-ka2-rex",
      "card-latin-ka2-sapere",
      "card-latin-ka2-sed",
      "card-latin-ka2-sine",
      "card-latin-ka2-spectare",
      "card-latin-ka2-spes",
      "card-latin-ka2-venire",
      "card-latin-ka2-vir",
      "card-latin-ka2-virtus",
      "card-latin-ka2-vita",
      "card-latin-ka2-vivere",
      "card-latin-ka2-vobis",
      "card-latin-ka2-vocare",
      "card-latin-ka2-voluptas",
      "card-latin-ka2-vos",
    ],
  },
];

export const LATIN_VOCAB_KA2_CARD_IDS = latinVocabKa2Sections.flatMap(
  (s) => s.cardIds,
);

export const orderedLatinVocabKa2Cards = LATIN_VOCAB_KA2_CARD_IDS.map(
  (id) => latinVocabKa2Cards.find((c) => c.id === id),
).filter(Boolean);

export const getLatinVocabKa2CardById = (cardId) =>
  latinVocabKa2Cards.find((c) => c.id === cardId) || null;
