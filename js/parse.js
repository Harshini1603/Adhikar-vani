// Turns what people actually say (Telugu, Hindi, English, or a mix) into answers.
// Speech recognisers return text in different scripts and spellings, so every
// matcher accepts native script, common romanised spellings, and English, and
// matches by meaning rather than exact words.

const TELUGU_DIGITS = "౦౧౨౩౪౫౬౭౮౯";
const DEVANAGARI_DIGITS = "०१२३४५६७८९";

export function normalize(text) {
  if (!text) return "";
  let s = String(text).toLowerCase();
  s = s.replace(/[౦-౯]/g, (d) => String(TELUGU_DIGITS.indexOf(d)));
  s = s.replace(/[०-९]/g, (d) => String(DEVANAGARI_DIGITS.indexOf(d)));
  s = s.replace(/(\d),(?=\d)/g, "$1"); // 60,000 -> 60000
  // Invisible joiners and Hindi spelling variants that recognisers output inconsistently.
  s = s.replace(/[\u200b-\u200d\ufeff]/g, "").replace(/\u093c/g, "").replace(/\u0901/g, "\u0902");
  s = s.replace(/[,!?;:"'()।॥\-–₹]/g, " ");
  s = s.replace(/\.(?!\d)/g, " "); // keep decimals like 1.5
  return s.replace(/\s+/g, " ").trim();
}

const isAscii = (k) => /^[a-z0-9 ]+$/.test(k);

// Romanised/English keywords must match whole words (so "no" does not match
// "november"). Indic-script keywords match as word prefixes, because Telugu and
// Hindi attach suffixes ("లేదండి", "నహీం"); very short ones must match exactly.
function hasKeyword(s, keyword) {
  const k = normalize(keyword);
  if (!k) return false;
  if (isAscii(k)) return new RegExp(`(^|\\s)${k}(\\s|$)`).test(s);
  if (k.includes(" ")) return s.includes(k);
  const ws = s.split(" ");
  return [...k].length <= 2 ? ws.includes(k) : ws.some((w) => w.startsWith(k));
}

export function matchesAny(text, keywords) {
  const s = normalize(text);
  return keywords.some((k) => hasKeyword(s, k));
}

// ---------------------------------------------------------------- yes / no
const NO = [
  "no", "nope", "not", "wrong", "incorrect", "nahi", "nahin", "nai", "kaadu", "kadu", "ledu", "ledhu", "vaddu",
  "కాదు", "కాద", "లేదు", "లేద", "లేవు", "వద్దు", "తప్పు", "నో",
  "नहीं", "नही", "नहि", "ना", "गलत", "ग़लत", "नो",
];
const YES = [
  "yes", "yeah", "yep", "yup", "ya", "ok", "okay", "correct", "right", "sure", "agree", "haan", "han", "ha", "haa", "ji", "avunu", "avnu", "aunu", "sare", "undi", "unnayi",
  "అవును", "అవున", "అవ్ను", "ఔను", "సరే", "హా", "ఉంది", "ఉన్నాయి", "కరెక్ట్", "ఎస్", "ఓకే",
  "हाँ", "हां", "हा", "जी", "ठीक", "सही", "बिल्कुल", "यस", "ओके",
];

/** @returns {true|false|null} */
// Phrases that contain a "no" word but mean yes / agreement.
const YES_PHRASES = ["no problem", "no issue", "no issues", "not a problem", "koi baat nahi", "कोई बात नहीं", "కోయీ బాత్ నహీ"];

export function parseYesNo(text) {
  const s = normalize(text);
  if (!s) return null;
  if (matchesAny(s, YES_PHRASES)) return true;
  if (matchesAny(s, NO)) return false;
  if (matchesAny(s, YES)) return true;
  return null;
}

// ---------------------------------------------------------------- numbers
const UNITS = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
  half: 0.5,
  "సున్నా": 0, "ఒకటి": 1, "ఒక": 1, "రెండు": 2, "మూడు": 3, "నాలుగు": 4, "ఐదు": 5, "అయిదు": 5, "ఆరు": 6, "ఏడు": 7, "ఎనిమిది": 8, "తొమ్మిది": 9, "అర": 0.5,
  sunna: 0, okati: 1, rendu: 2, moodu: 3, nalugu: 4, aidu: 5, enimidi: 8, tommidi: 9,
  "शून्य": 0, "एक": 1, "दो": 2, "तीन": 3, "चार": 4, "पांच": 5, "पाँच": 5, "छह": 6, "छः": 6, "सात": 7, "आठ": 8, "नौ": 9, "आधा": 0.5,
};
const TENS = {
  twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
  "పది": 10, "ఇరవై": 20, "ముప్పై": 30, "ముప్ఫై": 30, "నలభై": 40, "నలబై": 40, "యాభై": 50, "యాబై": 50,
  "అరవై": 60, "డెబ్బై": 70, "డెబ్భై": 70, "ఎనభై": 80, "ఎనబై": 80, "తొంభై": 90, "తొంబై": 90,
  "दस": 10, "बीस": 20, "तीस": 30, "चालीस": 40, "पचास": 50, "साठ": 60, "सत्तर": 70, "अस्सी": 80, "नब्बे": 90,
};
// Common Hindi numbers that are single irregular words.
const HINDI_WHOLE = {
  "पैंसठ": 65, "पचपन": 55, "पैंतालीस": 45, "पचहत्तर": 75, "पचासी": 85, "बासठ": 62, "बहत्तर": 72, "बयासी": 82,
  "इकसठ": 61, "तिरसठ": 63, "चौंसठ": 64, "छियासठ": 66, "सड़सठ": 67, "अड़सठ": 68, "उनहत्तर": 69, "इकहत्तर": 71, "तिहत्तर": 73,
  "चौहत्तर": 74, "छिहत्तर": 76, "सतहत्तर": 77, "अठहत्तर": 78, "उन्यासी": 79, "इक्यासी": 81, "तिरासी": 83, "चौरासी": 84,
  "पच्चीस": 25, "पैंतीस": 35, "अड़तीस": 38, "डेढ़": 1.5, "ढाई": 2.5,
};
const HUNDRED = { hundred: 100, "వంద": 100, "వందల": 100, "सौ": 100 };
const THOUSAND = { thousand: 1000, "వేలు": 1000, "వేల": 1000, "వెయ్యి": 1000, "హజార్": 1000, "हजार": 1000, "हज़ार": 1000, hazar: 1000, velu: 1000 };
const LAKH = { lakh: 100000, lakhs: 100000, lac: 100000, "లక్ష": 100000, "लाख": 100000 };

function lookup(map, w) {
  if (map[w] != null) return map[w];
  for (const [k, v] of Object.entries(map)) if (!isAscii(k) && [...k].length > 2 && w.startsWith(k)) return v;
  return null;
}

/**
 * Reads a spoken amount: "60000", "60 thousand", "డెబ్బై వేలు", "1.5 lakh",
 * "ఒకటిన్నర లక్ష", "डेढ़ लाख", "seventy two". Returns a number or null.
 */
export function parseNumber(text) {
  let s = normalize(text);
  if (!s) return null;
  s = s.replace(/ఒకటిన్నర/g, "1.5").replace(/రెండున్నర/g, "2.5");
  s = s.replace(/\band a half\b/g, "half"); // "one and a half lakh" -> "one half lakh"
  const ws = s.split(" ");
  let total = 0;
  let current = null;
  let seen = false;
  for (let i = 0; i < ws.length; i++) {
    const w = ws[i];
    // Filler "and" between number words: "hundred and five".
    if (w === "and" && seen) continue;
    // "one point five lakh": a spoken decimal digit after a number.
    if (w === "point" && current != null && ws[i + 1] != null) {
      const d = /^\d$/.test(ws[i + 1]) ? Number(ws[i + 1]) : lookup(UNITS, ws[i + 1]);
      if (d != null && d < 10) {
        current += d / 10;
        i++;
        continue;
      }
    }
    let v = null;
    const m = w.match(/^(\d+(?:\.\d+)?)(k|l)?$/) || w.match(/^(\d+(?:\.\d+)?)/);
    if (m) v = parseFloat(m[1]) * (m[2] === "k" ? 1000 : m[2] === "l" ? 100000 : 1);
    else if (HINDI_WHOLE[w] != null) v = HINDI_WHOLE[w];
    else {
      const tens = lookup(TENS, w);
      if (tens != null) {
        const unit = ws[i + 1] != null ? lookup(UNITS, ws[i + 1]) : null;
        if (unit != null && unit >= 1 && unit < 10) {
          v = tens + unit;
          i++;
        } else v = tens;
      } else {
        const u = lookup(UNITS, w);
        if (u != null) v = u;
      }
    }
    if (v != null) {
      // Keep adding while the new word is a smaller place value ("hundred" + "twenty",
      // "seventy" + "two", "one" + "half"); otherwise it is a second, separate number.
      const continues = v < 1 || (current % 100 === 0 && current >= 100 && v < 100) || (current >= 20 && current % 10 === 0 && v < 10);
      if (current != null && total === 0 && !continues) break;
      current = (current ?? 0) + v;
      seen = true;
      continue;
    }
    const mult = lookup(LAKH, w) ?? lookup(THOUSAND, w) ?? lookup(HUNDRED, w);
    if (mult != null) {
      if (mult === 100) current = (current ?? 1) * 100;
      else {
        total += (current ?? 1) * mult;
        current = null;
      }
      seen = true;
      continue;
    }
    if (seen && total === 0 && current != null) break; // stop after the first number
  }
  if (!seen) return null;
  return total + (current ?? 0);
}

/** An age between 1 and 120, or null. */
export function parseAge(text) {
  const n = parseNumber(text);
  return n != null && n >= 1 && n <= 120 ? Math.round(n) : null;
}

const MONTHLY_WORDS = ["per month", "a month", "monthly", "every month", "each month", "per mahina", "mahine", "हर महीने", "महीने", "महीना", "प्रति माह", "मासिक", "నెలకు", "ప్రతి నెల", "నెలవారీ", "nelaku"];

/** Yearly family income in rupees ("no income" -> 0), or null. */
export function parseIncome(text) {
  if (matchesAny(text, ["no income", "nothing", "zero", "ఏమీ లేదు", "ఆదాయం లేదు", "ఇన్‌కమ్ లేదు", "నో ఇన్‌కమ్", "कुछ नहीं", "इनकम नहीं", "नो इनकम", "income ledu", "income nahi", "कोई आय नहीं", "आय नहीं"])) return 0;
  let n = parseNumber(text);
  if (n == null) return null;
  // The question asks for yearly income; a monthly amount is converted.
  if (matchesAny(text, MONTHLY_WORDS)) n *= 12;
  // Below 1,000 a year is not a realistic yearly income: the unit was probably lost.
  if (n > 0 && n < 1000) return null;
  return Math.round(n);
}

/** Farm land in acres: "no" -> 0, "yes" without a number -> -1 (ask how many). */
export function parseLand(text) {
  if (matchesAny(text, ["no land", "భూమి లేదు", "ज़मीन नहीं", "जमीन नहीं"])) return 0;
  const n = parseNumber(text);
  if (n != null && n >= 0 && n <= 500) return n;
  const yn = parseYesNo(text);
  if (yn === false) return 0;
  if (yn === true) return -1;
  return null;
}

/**
 * Collects a digit string from speech: "1234 5678 9012", "one two three four",
 * "ఒకటి రెండు", "double five", "एक दो तीन". Returns digits only.
 */
export function digitsFrom(text) {
  const ws = normalize(text).replace(/\./g, " ").split(" ");
  let out = "";
  const digit = (w) => {
    if (/^\d$/.test(w)) return Number(w);
    const u = lookup(UNITS, w);
    return u != null && Number.isInteger(u) && u < 10 ? u : null;
  };
  for (let i = 0; i < ws.length; i++) {
    const w = ws[i];
    if (/^\d+$/.test(w)) {
      out += w;
      continue;
    }
    if ((w === "double" || w === "triple") && ws[i + 1] != null && digit(ws[i + 1]) != null) {
      out += String(digit(ws[i + 1])).repeat(w === "double" ? 2 : 3);
      i++;
      continue;
    }
    const d = digit(w);
    if (d != null) out += String(d);
  }
  return out;
}

export function parseAadhaar(text) {
  const d = digitsFrom(text);
  return d.length === 12 ? d : null;
}
export function parseOtp(text) {
  const d = digitsFrom(text);
  return d.length === 6 ? d : null;
}
/** "123456789012" -> "1234 5678 9012" */
export function groupAadhaar(d) {
  return d.replace(/(\d{4})(?=\d)/g, "$1 ");
}
/** Speakable digits in groups: "1 2 3 4, 5 6 7 8, 9 0 1 2" */
export function spokenDigits(d, group = 4) {
  const parts = [];
  for (let i = 0; i < d.length; i += group) parts.push(d.slice(i, i + group).split("").join(" "));
  return parts.join(", ");
}

// ---------------------------------------------------------------- choices
const ORDINALS = [
  ["1", "one", "first", "ఒకటి", "మొదటి", "एक", "पहला"],
  ["2", "two", "second", "రెండు", "రెండో", "दो", "दूसरा"],
  ["3", "three", "third", "మూడు", "మూడో", "तीन", "तीसरा"],
  ["4", "four", "fourth", "నాలుగు", "चार", "चौथा"],
];

/** options: [{ value, keywords }]. Keywords first; then "one / two" by position. */
export function parseChoice(text, options, { ordinals = true } = {}) {
  const s = normalize(text);
  if (!s) return null;
  for (const o of options) if (matchesAny(s, o.keywords)) return o.value;
  if (ordinals) {
    for (let i = 0; i < options.length && i < ORDINALS.length; i++) {
      if (matchesAny(s, ORDINALS[i])) return options[i].value;
    }
  }
  return null;
}

export const LANGUAGE_OPTIONS = [
  { value: "te", keywords: ["telugu", "telgu", "తెలుగు", "तेलुगु"] },
  { value: "hi", keywords: ["hindi", "indi", "हिंदी", "हिन्दी", "హిందీ"] },
  { value: "en", keywords: ["english", "inglish", "ఇంగ్లీష్", "ఇంగ్లిష్", "अंग्रेज़ी", "अंग्रेजी", "इंग्लिश"] },
];

// Main menu: understands free sentences like "what happened to my pension" or "my husband died".
export const INTENT_OPTIONS = [
  { value: "death", keywords: ["death", "died", "dead", "passed away", "expired", "maranam", "మరణ", "చనిపో", "మృతి", "కాలం చేశ", "मृत्यु", "मौत", "गुज़र", "गुजर", "देहांत", "निधन", "डेथ"] },
  { value: "status", keywords: ["status", "what happened", "my application", "track", "స్థితి", "స్టేటస్", "ఏమైంది", "स्थिति", "स्टेटस", "क्या हुआ"] },
  { value: "life", keywords: ["life", "certificate", "jeevan", "pramaan", "face scan", "జీవన", "ప్రమాణ", "లైఫ్", "సర్టిఫికెట్", "जीवन", "प्रमाण", "लाइफ", "सर्टिफिकेट"] },
  { value: "schemes", keywords: ["scheme", "schemes", "benefit", "benefits", "check", "eligible", "pension", "yojana", "పథక", "స్కీమ్", "పింఛ", "పెన్షన్", "योजना", "स्कीम", "पेंशन", "लाभ"] },
];

export const GENDER_OPTIONS = [
  { value: "f", keywords: ["woman", "women", "female", "lady", "mahila", "ఆడ", "స్త్రీ", "మహిళ", "అమ్మాయి", "औरत", "महिला", "स्त्री"] },
  { value: "m", keywords: ["man", "men", "male", "gents", "మగ", "పురుష", "అబ్బాయి", "मर्द", "पुरुष", "आदमी"] },
  { value: "o", keywords: ["transgender", "other", "third", "ట్రాన్స్", "ఇతర", "ट्रांसजेंडर", "अन्य"] },
];

export const WORK_OPTIONS = [
  { value: "farmer", keywords: ["farmer", "farming", "agriculture", "kisan", "rythu", "raithu", "రైతు", "వ్యవసాయ", "సేద్యం", "किसान", "खेती", "किसानी"] },
  { value: "worker", keywords: ["worker", "labour", "labor", "daily", "wage", "coolie", "cooli", "kooli", "mazdoor", "majdoor", "construction", "కూలి", "కూలీ", "కార్మిక", "मज़दूर", "मजदूर", "दिहाड़ी", "मजदूरी"] },
  { value: "other", keywords: ["other", "nothing", "none", "retired", "home", "house", "housewife", "వేరే", "ఏమీ", "ఇంట్లో", "గృహిణి", "రిటైర్", "गृहिणी", "कुछ नहीं", "घर", "रिटायर", "अन्य"] },
];

export const CARD_OPTIONS = [
  { value: "aay", keywords: ["antyodaya", "antodaya", "aay", "అంత్యోదయ", "अंत्योदय", "अन्त्योदय"] },
  { value: "bpl", keywords: ["white", "bpl", "food security", "tella", "safed", "yellow", "తెల్ల", "తెలుపు", "ఆహార భద్రత", "बीपीएल", "सफेद", "सफ़ेद", "पीला"] },
  { value: "apl", keywords: ["pink", "apl", "other card", "orange", "గులాబీ", "పింక్", "गुलाबी", "एपीएल"] },
  { value: "none", keywords: ["no card", "none", "don t have", "dont have", "ledu", "లేదు", "లేవు", "नहीं", "कोई नहीं"] },
];

export const WIDOW_DIS_OPTIONS = [
  { value: "both", keywords: ["both", "రెండూ", "दोनों"] },
  { value: "widow", keywords: ["widow", "vidhava", "husband died", "వితంతు", "విధవ", "భర్త చనిపో", "विधवा", "पति का देहांत"] },
  { value: "disability", keywords: ["disability", "disabled", "handicap", "certificate", "వికలాంగ", "వైకల్య", "సదరం", "विकलांग", "दिव्यांग"] },
  { value: "none", keywords: ["no", "none", "neither", "nothing", "లేదు", "ఏమీ", "కాదు", "नहीं", "कोई नहीं"] },
];

// States, with cities and districts so "Hyderabad" is understood as Telangana.
export const STATE_PLACES = {
  TS: ["telangana", "telengana", "hyderabad", "secunderabad", "warangal", "hanamkonda", "karimnagar", "nizamabad", "khammam", "nalgonda", "mahabubnagar", "adilabad", "siddipet",
    "తెలంగాణ", "హైదరాబాద్", "సికింద్రాబాద్", "వరంగల్", "హనుమకొండ", "కరీంనగర్", "నిజామాబాద్", "ఖమ్మం", "నల్గొండ", "నల్లగొండ", "మహబూబ్‌నగర్", "ఆదిలాబాద్", "సిద్దిపేట",
    "तेलंगाना", "हैदराबाद", "वारंगल"],
  AP: ["andhra", "andhra pradesh", "ap", "amaravati", "vizag", "visakhapatnam", "vijayawada", "guntur", "nellore", "tirupati", "kurnool", "kakinada", "rajahmundry", "anantapur", "kadapa", "ongole", "eluru",
    "ఆంధ్ర", "అమరావతి", "విశాఖ", "విజయవాడ", "గుంటూరు", "నెల్లూరు", "తిరుపతి", "కర్నూలు", "కాకినాడ", "రాజమండ్రి", "అనంతపురం", "కడప", "ఒంగోలు", "ఏలూరు",
    "आंध्र", "आन्ध्र", "विजयवाड़ा", "विशाखापत्तनम"],
  BR: ["bihar", "patna", "gaya", "muzaffarpur", "bhagalpur", "darbhanga", "purnia", "begusarai", "బీహార్", "బిహార్", "పాట్నా", "बिहार", "पटना", "मुजफ्फरपुर", "मुज़फ़्फ़रपुर", "भागलपुर", "दरभंगा", "पूर्णिया"],
  KA: ["karnataka", "bengaluru", "bangalore", "mysuru", "mysore", "hubli", "mangaluru", "mangalore", "belagavi", "belgaum", "kalaburagi", "ballari", "bellary", "raichur",
    "కర్ణాటక", "బెంగళూరు", "మైసూరు", "బళ్లారి", "రాయచూరు", "कर्नाटक", "बेंगलुरु", "बैंगलोर", "मैसूर"],
  OTHER: ["other", "another", "tamil", "kerala", "maharashtra", "mumbai", "uttar", "rajasthan", "gujarat", "odisha", "bengal", "kolkata", "punjab", "haryana", "delhi", "madhya", "jharkhand", "chhattisgarh", "assam", "chennai",
    "వేరే", "ఇతర", "తమిళ", "మహారాష్ట్ర", "ఒడిశా", "ముంబై", "చెన్నై",
    "दूसरा", "अन्य", "उत्तर", "राजस्थान", "मध्य", "महाराष्ट्र", "गुजरात", "झारखंड", "दिल्ली", "पंजाब", "हरियाणा", "बंगाल", "ओडिशा", "छत्तीसगढ़", "असम", "मुंबई"],
};
const STATE_NAME_WORDS = new Set(["telangana", "telengana", "తెలంగాణ", "तेलंगाना", "andhra", "andhra pradesh", "ap", "ఆంధ్ర", "आंध्र", "आन्ध्र", "bihar", "బీహార్", "బిహార్", "बिहार", "karnataka", "కర్ణాటక", "कर्नाटक"]);

/**
 * Returns { state, viaPlace } or null. viaPlace is the city or district heard when
 * the person named a place rather than a state, so the app can confirm the inference.
 */
export function parseState(text) {
  const s = normalize(text);
  if (!s) return null;
  for (const [code, places] of Object.entries(STATE_PLACES)) {
    for (const p of places) {
      if (hasKeyword(s, p)) {
        const viaPlace = STATE_NAME_WORDS.has(p) || code === "OTHER" ? null : p;
        return { state: code, viaPlace };
      }
    }
  }
  return null;
}

/** Disability: a percentage (0 for "no"), -1 for "yes" without a number, or null. */
export function parseDisability(text) {
  const n = parseNumber(text);
  if (n != null && n >= 0 && n <= 100) return n;
  const yn = parseYesNo(text);
  if (yn === false) return 0;
  if (yn === true) return -1;
  return null;
}

// ---------------------------------------------------------------- commands
const REPEAT_WORDS = ["repeat", "again", "once more", "say again", "malli", "మళ్ళీ", "మళ్లీ", "ఇంకోసారి", "రిపీట్", "dobara", "phir se", "दोबारा", "फिर से", "दुबारा", "रिपीट"];
const MENU_WORDS = ["menu", "main menu", "start again", "restart", "home", "go back", "మెనూ", "మొదటి నుంచి", "వెనక్కి", "मेनू", "शुरू से", "वापस"];
const NEXT_WORDS = ["next", "continue", "go on", "next one", "తర్వాత", "తరువాత", "నెక్స్ట్", "ముందుకు", "अगला", "आगे", "नेक्स्ट"];
const APPLY_WORDS = ["apply", "want to apply", "register", "దరఖాస్తు", "అప్లై", "కావాలి", "आवेदन", "अप्लाई", "चाहिए"];
const HUMAN_WORDS = ["human", "person", "helper", "agent", "officer", "talk to someone", "మనిషి", "అధికారి", "సహాయకుడు", "इंसान", "किसी से बात", "अधिकारी"];
const QUESTION_WORDS = ["what", "how", "why", "when", "where", "who", "which", "can you", "ఏమిటి", "ఎలా", "ఎందుకు", "ఎప్పుడు", "ఎక్కడ", "ఎవరు", "क्या", "कैसे", "क्यों", "कब", "कहाँ", "कहां", "कौन"];

export const isRepeat = (t) => matchesAny(t, REPEAT_WORDS);
export const isMenu = (t) => matchesAny(t, MENU_WORDS);
export const isNext = (t) => matchesAny(t, NEXT_WORDS);
export const isApply = (t) => matchesAny(t, APPLY_WORDS);
export const isHuman = (t) => matchesAny(t, HUMAN_WORDS);

/** Looks like an off-topic question: several words including a question word. */
export function isQuestion(text) {
  const s = normalize(text);
  return s.split(" ").length >= 3 && matchesAny(s, QUESTION_WORDS);
}


// ================================================================ code-mixed speech
// People in Bharat mix languages in one sentence: "నాకు white card ఉంది", "mera
// age seventy two hai", "naaku land ledu". A Telugu or Hindi recogniser also writes
// English words in Telugu / Devanagari script ("వైట్ కార్డ్", "व्हाइट कार्ड",
// "సిక్స్టీ థౌజండ్"). Everything below teaches the matchers those forms, so a
// sentence can mix two or three languages and still be understood.

const extend = (arr, more) => arr.push(...more);
const extendOption = (options, value, more) => options.find((o) => o.value === value).keywords.push(...more);

// yes / no
extend(YES, [
  "యెస్", "రైట్", "ఓకె", "సరి", "అవునండి", "ఉందండి", "కరెక్టే",
  "येस", "राइट", "करेक्ट", "ओक", "हांजी", "जी हां", "है जी",
  "haanji", "ha ji", "haan", "avunandi", "aunandi", "sari", "undhi", "hai", "theek", "thik", "sahi",
]);
extend(NO, [
  "నాట్", "రాంగ్", "కాదండి", "లేదండి",
  "नॉट", "रॉन्ग", "रांग", "नहीं जी",
  "kadhu", "kaadhu", "ledhu", "ledandi", "nahin ji", "galat", "nako",
]);

// English numbers written in Telugu / Devanagari script, and romanised Telugu / Hindi numbers.
Object.assign(UNITS, {
  "జీరో": 0, "వన్": 1, "టూ": 2, "త్రీ": 3, "ఫోర్": 4, "ఫైవ్": 5, "సిక్స్": 6, "సెవెన్": 7, "ఎయిట్": 8, "నైన్": 9, "టెన్": 10,
  "ज़ीरो": 0, "जीरो": 0, "वन": 1, "टू": 2, "थ्री": 3, "फोर": 4, "फ़ोर": 4, "फाइव": 5, "फ़ाइव": 5, "सिक्स": 6, "सेवन": 7, "एट": 8, "नाइन": 9, "टेन": 10,
  okati: 1, rendu: 2, moodu: 3, mudu: 3, nalugu: 4, aidu: 5, aaru: 6, enimidi: 8, tommidi: 9,
  ek: 1, teen: 3, paanch: 5, panch: 5, chhe: 6, saat: 7, aath: 8, nau: 9,
});
Object.assign(TENS, {
  "ట్వంటీ": 20, "ట్వెంటీ": 20, "థర్టీ": 30, "ఫోర్టీ": 40, "ఫార్టీ": 40, "ఫిఫ్టీ": 50, "సిక్స్టీ": 60, "సెవెంటీ": 70, "సెవెన్టీ": 70, "ఎయిటీ": 80, "ఎయిట్టీ": 80, "నైంటీ": 90,
  "ट्वेंटी": 20, "थर्टी": 30, "फोर्टी": 40, "फ़ोर्टी": 40, "फिफ्टी": 50, "फ़िफ़्टी": 50, "सिक्सटी": 60, "सिक्स्टी": 60, "सेवेंटी": 70, "सेवनटी": 70, "एटी": 80, "नाइंटी": 90,
  padi: 10, iravai: 20, muppai: 30, nalabai: 40, nalabhai: 40, yabhai: 50, yabai: 50, aravai: 60, debbai: 70, debbhai: 70, enabai: 80, enabhai: 80, tombai: 90,
  das: 10, bees: 20, tees: 30, chalis: 40, chaalis: 40, pachas: 50, pachaas: 50, saath: 60, sattar: 70, assi: 80, nabbe: 90,
});
Object.assign(HUNDRED, { "హండ్రెడ్": 100, "हंड्रेड": 100, vanda: 100, sau: 100 });
Object.assign(THOUSAND, { "థౌజండ్": 1000, "థౌసండ్": 1000, "థౌజెండ్": 1000, "थाउजेंड": 1000, "थाउज़ेंड": 1000, "थाउजंड": 1000, "थाउसेंड": 1000, veyyi: 1000, vela: 1000, hazaar: 1000, hajaar: 1000 });
Object.assign(LAKH, { "లాక్": 100000, "లాఖ్": 100000, "లాక్స్": 100000, "లక్షలు": 100000, "लैख": 100000, "लाख़": 100000, laksha: 100000, lakshalu: 100000, laakh: 100000 });

// answers
extendOption(GENDER_OPTIONS, "f", ["ఉమన్", "లేడీ", "ఫిమేల్", "वुमन", "लेडी", "फीमेल", "aadadi", "aada", "auratein"]);
extendOption(GENDER_OPTIONS, "m", ["మ్యాన్", "జెంట్స్", "మగవాడ", "मैन", "जेंट्स", "magavadu", "aadmi", "purush"]);
extendOption(WORK_OPTIONS, "farmer", ["ఫార్మర్", "ఫార్మింగ్", "అగ్రికల్చర్", "ఫార్మ్", "फार्मर", "फ़ार्मर", "फार्मिंग", "एग्रीकल्चर", "vyavasayam", "vyavasaayam", "kheti", "kisaan", "raitu"]);
extendOption(WORK_OPTIONS, "worker", ["లేబర్", "వర్కర్", "డైలీ", "వేజ్", "కన్స్ట్రక్షన్", "लेबर", "वर्कर", "डेली", "कंस्ट्रक्शन", "mazdoori", "majduri", "coolie pani", "kuli"]);
extendOption(WORK_OPTIONS, "other", ["హౌస్ వైఫ్", "హోమ్", "రిటైర్డ్", "నథింగ్", "हाउसवाइफ", "रिटायर्ड", "नथिंग", "intlo", "ghar par", "kuch nahi"]);
extendOption(CARD_OPTIONS, "aay", ["अंत्योदय", "antyoday", "anthyodaya"]);
extendOption(CARD_OPTIONS, "bpl", ["వైట్", "బీపీఎల్", "ఫుడ్ సెక్యూరిటీ", "व्हाइट", "वाइट", "बीपीएल", "tella card", "white card", "safed card"]);
extendOption(CARD_OPTIONS, "apl", ["ఆరెంజ్", "पिंक", "ऑरेंज", "gulabi", "gulaabi"]);
extendOption(CARD_OPTIONS, "none", ["నో కార్డ్", "కార్డ్ లేదు", "కార్డు లేదు", "नो कार्ड", "कार्ड नहीं", "card ledu", "card nahi", "koi card nahi"]);
extendOption(WIDOW_DIS_OPTIONS, "both", ["బోత్", "बोथ", "dono", "rendu kuda"]);
extendOption(WIDOW_DIS_OPTIONS, "widow", ["విడో", "విడోని", "विडो", "vidhava", "vidhwa", "vitantuvu"]);
extendOption(WIDOW_DIS_OPTIONS, "disability", ["డిసేబుల్", "డిసెబిలిటీ", "హ్యాండీక్యాప్", "डिसेबल", "डिसेबिलिटी", "हैंडीकैप", "viklang", "divyang", "vikalanga"]);
extendOption(WIDOW_DIS_OPTIONS, "none", ["నో", "నన్", "नो", "नन", "kuch nahi", "emi ledu", "nahi"]);
extendOption(INTENT_OPTIONS, "death", ["డెత్", "డెడ్", "చనిపోయారు", "डेड", "maranam", "chanipoyaru", "chanipoyindi", "mar gaye", "guzar gaye", "dehant"]);
extendOption(INTENT_OPTIONS, "status", ["అప్లికేషన్", "ట్రాక్", "एप्लीकेशन", "एप्लिकेशन", "ऐप्लिकेशन", "ट्रैक", "sthiti", "kya hua", "emaindi", "application"]);
extendOption(INTENT_OPTIONS, "life", ["జీవన్ ప్రమాణ్", "ఫేస్ స్కాన్", "जीवन प्रमाण", "फेस स्कैन", "jeevan pramaan", "zinda"]);
extendOption(INTENT_OPTIONS, "schemes", ["స్కీమ్స్", "బెనిఫిట్", "ఎలిజిబుల్", "चेक", "बेनिफिट", "एलिजिबल", "pathakalu", "pathakam", "yojanaen", "yojana"]);

// states (English names written in Telugu / Devanagari script)
STATE_PLACES.TS.push("తెలంగాణా", "హైద్రాబాద్", "तेलंगाणा", "हैद्राबाद", "हैदराबाद", "telangaana");
STATE_PLACES.AP.push("ఆంధ్రా", "ఏపీ", "एपी", "आंध्रा", "andhra pradesh", "aandhra");
STATE_PLACES.BR.push("बिहार", "biharr");
STATE_PLACES.KA.push("కర్ణాటకా", "బెంగుళూరు", "కర్నాటక", "कर्नाटका", "बंगलौर", "karnatak");
for (const w of ["తెలంగాణా", "ఆంధ్రా", "ఏపీ", "एपी", "आंध्रा", "कर्नाटका", "కర్ణాటకా", "కర్నాటక", "तेलंगाणा", "telangaana", "aandhra", "karnatak"]) STATE_NAME_WORDS.add(w);

// commands
extend(REPEAT_WORDS, ["అగైన్", "అగెయిన్", "वन्स मोर", "अगेन", "malli cheppu", "fir se", "phirse"]);
extend(MENU_WORDS, ["మెను", "హోమ్", "బ్యాక్", "मेन्यू", "मेनु", "होम", "बैक", "venakki", "wapas"]);
extend(NEXT_WORDS, ["తర్వాతది", "నెక్ట్స్", "కంటిన్యూ", "कंटिन्यू", "agla", "aage", "tarvata", "taruvata"]);
extend(APPLY_WORDS, ["అప్లయ్", "రిజిస్టర్", "अप्लाय", "रजिस्टर", "apply cheyali", "apply karna", "aavedan", "darakhastu"]);
extend(HUMAN_WORDS, ["హ్యూమన్", "ఆఫీసర్", "ఎవరైనా", "ह्यूमन", "ऑफिसर", "manishi", "insaan", "adhikari"]);
extend(QUESTION_WORDS, ["ఎలాగ", "ఏంటి", "वॉट", "हाउ", "ela", "enti", "kaise", "kyun", "kya"]);

// Number tables must use the same normalised spelling as recognised text (e.g. "डेढ़" -> "डेढ").
for (const table of [UNITS, TENS, HINDI_WHOLE, HUNDRED, THOUSAND, LAKH]) {
  for (const k of Object.keys(table)) {
    const nk = normalize(k);
    if (nk !== k) {
      table[nk] = table[k];
      delete table[k];
    }
  }
}
