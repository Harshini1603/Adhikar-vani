// Turns what people actually say (Telugu, Hindi, English, or a mix) into answers.
// Speech recognisers return text in different scripts and spellings, so every
// matcher accepts native script, common romanised spellings, and English.

const TELUGU_DIGITS = "౦౧౨౩౪౫౬౭౮౯";
const DEVANAGARI_DIGITS = "०१२३४५६७८९";

export function normalize(text) {
  if (!text) return "";
  let s = String(text).toLowerCase();
  s = s.replace(/[౦-౯]/g, (d) => String(TELUGU_DIGITS.indexOf(d)));
  s = s.replace(/[०-९]/g, (d) => String(DEVANAGARI_DIGITS.indexOf(d)));
  s = s.replace(/[.,!?;:"'()।॥]/g, " ");
  return s.replace(/\s+/g, " ").trim();
}

function words(s) {
  return normalize(s).split(" ").filter(Boolean);
}

// Match a keyword: romanised/English keywords must match whole words (so "no"
// does not match "november"); Indic-script keywords match as prefixes of a word,
// because Telugu and Hindi attach suffixes ("లేదండి", "నహీం").
function hasKeyword(text, keyword) {
  const s = normalize(text);
  const k = normalize(keyword);
  if (!k) return false;
  if (/^[a-z0-9 ]+$/.test(k)) {
    return new RegExp(`(^|\\s)${k.replace(/[-]/g, "\\-")}(\\s|$)`).test(s);
  }
  if (k.includes(" ")) return s.includes(k);
  return words(s).some((w) => w.startsWith(k));
}

export function matchesAny(text, keywords) {
  return keywords.some((k) => hasKeyword(text, k));
}

// ---------- yes / no ----------
const NO = [
  "no", "nope", "not", "wrong", "incorrect", "nahi", "nahin", "nai", "na", "kaadu", "kadu", "ledu", "ledhu", "vaddu",
  "కాదు", "కాద", "లేదు", "లేద", "లేవు", "వద్దు", "తప్పు", "నో",
  "नहीं", "नही", "नहि", "ना", "गलत", "ग़लत", "नो",
];
const YES = [
  "yes", "yeah", "yep", "yup", "ya", "ok", "okay", "correct", "right", "sure", "agree", "haan", "han", "ha", "haa", "ji", "avunu", "avnu", "aunu", "sare", "undi",
  "అవును", "అవున", "అవ్ను", "ఔను", "సరే", "హా", "ఉంది", "కరెక్ట్", "ఎస్", "ఓకే",
  "हाँ", "हां", "हा", "जी", "ठीक", "सही", "बिल्कुल", "यस", "ओके",
];

/** @returns {true|false|null} */
export function parseYesNo(text) {
  const s = normalize(text);
  if (!s) return null;
  if (matchesAny(s, NO)) return false;
  if (matchesAny(s, YES)) return true;
  return null;
}

// ---------- numbers ----------
const UNITS = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
  // Telugu
  "ఒకటి": 1, "ఒక": 1, "రెండు": 2, "మూడు": 3, "నాలుగు": 4, "ఐదు": 5, "అయిదు": 5, "ఆరు": 6, "ఏడు": 7, "ఎనిమిది": 8, "తొమ్మిది": 9,
  okati: 1, rendu: 2, moodu: 3, mudu: 3, nalugu: 4, aidu: 5, aaru: 6, edu: 7, enimidi: 8, tommidi: 9,
  // Hindi
  "एक": 1, "दो": 2, "तीन": 3, "चार": 4, "पांच": 5, "पाँच": 5, "छह": 6, "छः": 6, "सात": 7, "आठ": 8, "नौ": 9,
  ek: 1, do: 2, teen: 3, char: 4, paanch: 5, panch: 5, chhah: 6, saat: 7, aath: 8, nau: 9,
};
const TENS = {
  ten: 10, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100,
  // Telugu (with common spelling variants)
  "పది": 10, "ఇరవై": 20, "ముప్పై": 30, "ముప్ఫై": 30, "నలభై": 40, "నలబై": 40, "యాభై": 50, "యాబై": 50,
  "అరవై": 60, "డెబ్బై": 70, "డెబ్భై": 70, "ఎనభై": 80, "ఎనబై": 80, "తొంభై": 90, "తొంబై": 90, "వంద": 100,
  padi: 10, iravai: 20, muppai: 30, nalabai: 40, yabai: 50, aravai: 60, debbai: 70, enabai: 80, tombai: 90, vanda: 100,
  // Hindi
  "दस": 10, "बीस": 20, "तीस": 30, "चालीस": 40, "पचास": 50, "साठ": 60, "सत्तर": 70, "अस्सी": 80, "नब्बे": 90, "सौ": 100,
  das: 10, bees: 20, tees: 30, chalis: 40, pachas: 50, saath: 60, sath: 60, sattar: 70, assi: 80, nabbe: 90, sau: 100,
};
// Common Hindi ages that are single irregular words.
const HINDI_WHOLE = {
  "पैंसठ": 65, "पैंसठ": 65, "पचपन": 55, "पैंतालीस": 45, "पचहत्तर": 75, "पचासी": 85, "बासठ": 62, "बहत्तर": 72, "बयासी": 82,
  "इकसठ": 61, "तिरसठ": 63, "चौंसठ": 64, "छियासठ": 66, "सड़सठ": 67, "अड़सठ": 68, "उनहत्तर": 69, "इकहत्तर": 71, "तिहत्तर": 73,
  "चौहत्तर": 74, "छिहत्तर": 76, "सतहत्तर": 77, "अठहत्तर": 78, "उन्यासी": 79, "इक्यासी": 81, "तिरासी": 83, "चौरासी": 84,
  painsath: 65, pachpan: 55, pachattar: 75, pachasi: 85, bahattar: 72,
};

/** Extracts the first number spoken, from digits or number words. @returns {number|null} */
export function parseNumber(text) {
  const s = normalize(text);
  if (!s) return null;
  const digits = s.match(/\d+/);
  if (digits) return parseInt(digits[0], 10);
  const ws = s.split(" ");
  for (let i = 0; i < ws.length; i++) {
    const w = ws[i];
    if (HINDI_WHOLE[w] != null) return HINDI_WHOLE[w];
    const tens = TENS[w] ?? Object.entries(TENS).find(([k]) => /[^\x00-\x7f]/.test(k) && w.startsWith(k))?.[1];
    if (tens != null) {
      const next = ws[i + 1];
      const unit = next != null ? UNITS[next] ?? Object.entries(UNITS).find(([k]) => /[^\x00-\x7f]/.test(k) && next.startsWith(k))?.[1] : undefined;
      return unit != null && unit < 10 && tens < 100 ? tens + unit : tens;
    }
    if (UNITS[w] != null) return UNITS[w];
  }
  return null;
}

/** An age between 1 and 120, or null. */
export function parseAge(text) {
  const n = parseNumber(text);
  return n != null && n >= 1 && n <= 120 ? n : null;
}

// ---------- choices ----------
const ORDINALS = [
  ["1", "one", "first", "okati", "ఒకటి", "మొదటి", "ek", "एक", "पहला"],
  ["2", "two", "second", "rendu", "రెండు", "రెండో", "do", "दो", "दूसरा"],
  ["3", "three", "third", "moodu", "మూడు", "మూడో", "teen", "तीन", "तीसरा"],
  ["4", "four", "fourth", "nalugu", "నాలుగు", "char", "चार", "चौथा"],
];

/**
 * options: [{ value, keywords: [...] }]. Keywords are checked first; then
 * "one / two / three" picks by position. @returns value or null.
 */
export function parseChoice(text, options) {
  const s = normalize(text);
  if (!s) return null;
  for (const o of options) if (matchesAny(s, o.keywords)) return o.value;
  for (let i = 0; i < options.length && i < ORDINALS.length; i++) {
    if (matchesAny(s, ORDINALS[i])) return options[i].value;
  }
  return null;
}

// ---------- answer option sets ----------
export const LANGUAGE_OPTIONS = [
  { value: "te", keywords: ["telugu", "తెలుగు", "तेलुगु", "తెలుగులో"] },
  { value: "hi", keywords: ["hindi", "हिंदी", "हिन्दी", "హిందీ", "indi"] },
  { value: "en", keywords: ["english", "inglish", "ఇంగ్లీష్", "ఇంగ్లిష్", "अंग्रेज़ी", "अंग्रेजी", "इंग्लिश"] },
];

export const MENU_OPTIONS = [
  { value: "schemes", keywords: ["scheme", "schemes", "pathakam", "pathakalu", "yojana", "పథక", "స్కీమ్", "योजना", "योजनाएं", "स्कीम", "check"] },
  { value: "life", keywords: ["life", "certificate", "jeevan", "pramaan", "జీవన", "ప్రమాణ", "లైఫ్", "సర్టిఫికెట్", "जीवन", "प्रमाण", "लाइफ", "सर्टिफिकेट"] },
  { value: "death", keywords: ["death", "died", "dead", "passed", "maranam", "chanipoyaru", "మరణ", "చనిపో", "చనిపోయ", "మృతి", "मृत्यु", "मौत", "गुज़र", "गुजर", "डेथ"] },
];

export const GENDER_OPTIONS = [
  { value: "f", keywords: ["woman", "women", "female", "lady", "aadavaallu", "stree", "mahila", "ఆడ", "స్త్రీ", "మహిళ", "అమ్మాయి", "ఆడది", "औरत", "महिला", "स्त्री", "लेडीज़"] },
  { value: "m", keywords: ["man", "men", "male", "gents", "magavaallu", "purush", "aadmi", "మగ", "పురుష", "అబ్బాయి", "मर्द", "पुरुष", "आदमी"] },
  { value: "o", keywords: ["transgender", "other", "third", "ట్రాన్స్", "ఇతర", "ट्रांसजेंडर", "अन्य"] },
];

export const WORK_OPTIONS = [
  { value: "farmer", keywords: ["farmer", "farming", "agriculture", "kisan", "rythu", "raithu", "vyavasayam", "రైతు", "రైతుని", "వ్యవసాయ", "సేద్యం", "किसान", "खेती", "किसानी"] },
  { value: "worker", keywords: ["worker", "labour", "labor", "daily", "wage", "coolie", "cooli", "kooli", "mazdoor", "majdoor", "కూలి", "కూలీ", "కార్మిక", "मज़दूर", "मजदूर", "दिहाड़ी", "मजदूरी"] },
  { value: "other", keywords: ["other", "nothing", "none", "retired", "home", "house", "housewife", "vere", "emi ledu", "వేరే", "ఏమీ", "ఇంట్లో", "రిటైర్", "गृहिणी", "कुछ नहीं", "घर", "रिटायर", "अन्य", "दूसरा"] },
];

export const RATION_OPTIONS = [
  { value: "aay", keywords: ["antyodaya", "antodaya", "aay", "అంత్యోదయ", "అంత్యోదయా", "अंत्योदय", "अन्त्योदय"] },
  { value: "bpl", keywords: ["white", "bpl", "food security", "tella", "safed", "తెల్ల", "తెలుపు", "ఆహార భద్రత", "బియ్యం కార్డు", "सफेद", "सफ़ेद", "बीपीएल", "पीला"] },
  { value: "apl", keywords: ["pink", "apl", "other card", "గులాబీ", "పింక్", "గులాబి", "गुलाबी", "एपीएल"] },
  { value: "none", keywords: ["no card", "none", "don't have", "dont have", "ledu", "లేదు", "లేవు", "కార్డు లేదు", "नहीं", "नहीं है", "कोई नहीं"] },
];

export const STATE_OPTIONS = [
  { value: "TS", keywords: ["telangana", "telengana", "hyderabad", "తెలంగాణ", "తెలంగాణా", "హైదరాబాద్", "तेलंगाना", "हैदराबाद"] },
  { value: "AP", keywords: ["andhra", "andhra pradesh", "ap", "amaravati", "vizag", "vijayawada", "ఆంధ్ర", "ఆంధ్రప్రదేశ్", "అమరావతి", "విజయవాడ", "విశాఖ", "आंध्र", "आन्ध्र"] },
  {
    value: "OTHER",
    keywords: [
      "other", "karnataka", "tamil", "kerala", "maharashtra", "bihar", "uttar", "rajasthan", "gujarat", "odisha", "orissa", "bengal", "punjab", "haryana", "delhi", "madhya", "jharkhand", "chhattisgarh", "assam",
      "వేరే", "ఇతర", "కర్ణాటక", "తమిళ", "మహారాష్ట్ర", "ఒడిశా",
      "दूसरा", "अन्य", "बिहार", "उत्तर", "राजस्थान", "मध्य", "महाराष्ट्र", "गुजरात", "झारखंड", "दिल्ली", "पंजाब", "हरियाणा", "बंगाल", "कर्नाटक", "ओडिशा", "छत्तीसगढ़", "असम",
    ],
  },
];

/**
 * Disability answer: returns a percentage (0 for "no"), or -1 for "yes" without
 * a number (the app then asks for the percentage), or null if not understood.
 */
export function parseDisability(text) {
  const n = parseNumber(text);
  if (n != null && n >= 0 && n <= 100) return n;
  const yn = parseYesNo(text);
  if (yn === false) return 0;
  if (yn === true) return -1;
  return null;
}

// ---------- global voice commands ----------
export const REPEAT_WORDS = ["repeat", "again", "once more", "malli", "malla", "మళ్ళీ", "మళ్లీ", "ఇంకోసారి", "dobara", "phir se", "दोबारा", "फिर से", "दुबारा"];
export const MENU_WORDS = ["menu", "main menu", "start again", "restart", "home", "మెనూ", "మొదటి నుంచి", "मेनू", "शुरू से"];

export function isRepeat(text) {
  return matchesAny(text, REPEAT_WORDS);
}
export function isMenu(text) {
  return matchesAny(text, MENU_WORDS);
}
