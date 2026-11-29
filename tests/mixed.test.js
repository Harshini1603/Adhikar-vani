// Code-mixed speech: two or more languages in one sentence, and English words that a
// Telugu / Hindi recogniser writes in Telugu / Devanagari script.
import { test } from "node:test";
import assert from "node:assert/strict";
import * as P from "../js/parse.js";

const cases = [
  // [function, input, expected]
  // yes / no
  ["yes", "ఎస్ అండి", true],
  ["yes", "యెస్ కరెక్ట్", true],
  ["yes", "avunandi correct", true],
  ["yes", "haan ji bilkul", true],
  ["yes", "येस सही है", true],
  ["yes", "ओके जी", true],
  ["no", "నో అండి", false],
  ["no", "kadhu sir", false],
  ["no", "नो नहीं", false],
  ["no", "रॉन्ग है", false],
  // numbers: English number words in Telugu / Devanagari script, and mixes
  ["num", "సెవెంటీ టూ", 72],
  ["num", "నా ఏజ్ సెవెంటీ టూ ఇయర్స్", 72],
  ["num", "सेवेंटी टू साल", 72],
  ["num", "mera age sattar hai", 70],
  ["num", "naa vayasu debbai", 70],
  ["num", "సిక్స్టీ థౌజండ్", 60000],
  ["num", "सिक्सटी थाउजेंड रुपये", 60000],
  ["num", "60 వేలు", 60000],
  ["num", "fifty వేలు", 50000],
  ["num", "2 లక్షలు", 200000],
  ["num", "ek lakh", 100000],
  ["num", "डेढ़ lakh", 150000],
  ["num", "teen hazaar", 3000],
  // Aadhaar / OTP digits said in English inside Telugu or Hindi
  ["otp", "వన్ టూ త్రీ ఫోర్ ఫైవ్ సిక్స్", "123456"],
  ["otp", "वन टू थ्री फोर फाइव सिक्स", "123456"],
  ["otp", "1 2 3 ఫోర్ ఐదు six", "123456"],
  // states
  ["state", "నేను హైద్రాబాద్ లో ఉంటాను", "TS"],
  ["state", "మాది ఏపీ", "AP"],
  ["state", "main Patna mein rehta hoon", "BR"],
  ["state", "బెంగుళూరు", "KA"],
  // cards
  ["card", "నాకు వైట్ కార్డ్ ఉంది", "bpl"],
  ["card", "mera white card hai", "bpl"],
  ["card", "व्हाइट कार्ड है", "bpl"],
  ["card", "naaku card ledu", "none"],
  ["card", "कोई card नहीं", "none"],
  // work
  ["work", "నేను ఫార్మర్ ని", "farmer"],
  ["work", "मैं फार्मर हूँ", "farmer"],
  ["work", "daily labour పని", "worker"],
  ["work", "मैं डेली मजदूरी करता हूँ", "worker"],
  // gender, widow
  ["gender", "లేడీ", "f"],
  ["widow", "నేను విడో ని", "widow"],
  ["widow", "मैं विडो हूँ", "widow"],
  // menu intents
  ["intent", "నా అప్లికేషన్ స్టేటస్ ఏంటి", "status"],
  ["intent", "मेरी एप्लीकेशन का क्या हुआ", "status"],
  ["intent", "naa husband chanipoyaru", "death"],
  ["intent", "స్కీమ్స్ చెక్ చేయండి", "schemes"],
  // land and income
  ["land", "రెండు ఎకరాల ల్యాండ్ ఉంది", 2],
  ["land", "2 acre zameen hai", 2],
  ["income", "నో ఇన్‌కమ్", 0],
  ["income", "income ledu", 0],
];

const run = {
  yes: (s) => P.parseYesNo(s),
  no: (s) => P.parseYesNo(s),
  num: (s) => P.parseNumber(s),
  otp: (s) => P.parseOtp(s),
  state: (s) => P.parseState(s)?.state ?? null,
  card: (s) => P.parseChoice(s, P.CARD_OPTIONS),
  work: (s) => P.parseChoice(s, P.WORK_OPTIONS),
  gender: (s) => P.parseChoice(s, P.GENDER_OPTIONS),
  widow: (s) => P.parseChoice(s, P.WIDOW_DIS_OPTIONS, { ordinals: false }),
  intent: (s) => P.parseChoice(s, P.INTENT_OPTIONS, { ordinals: false }),
  land: (s) => P.parseLand(s),
  income: (s) => P.parseIncome(s),
};

for (const [fn, input, expected] of cases) {
  test(`${fn}: ${input}`, () => assert.deepEqual(run[fn](input), expected));
}

test("commands in mixed speech", () => {
  assert.ok(P.isNext("నెక్స్ట్ ప్లీజ్"));
  assert.ok(P.isRepeat("ఒక్కసారి అగైన్"));
  assert.ok(P.isRepeat("fir se bolo"));
  assert.ok(P.isApply("నేను అప్లై చేస్తాను"));
  assert.ok(P.isApply("apply karna hai"));
  assert.ok(P.isMenu("मेन्यू"));
  assert.ok(P.isHuman("ఆఫీసర్ తో మాట్లాడాలి"));
});

test("invisible joiners and Hindi spelling variants do not matter", () => {
  assert.equal(P.parseYesNo("हाँ"), P.parseYesNo("हां"));
  assert.equal(P.parseLand("ज़मीन नहीं"), 0);
  assert.equal(P.parseLand("जमीन नहीं"), 0);
  assert.equal(P.parseIncome("ఇన్‌కమ్ లేదు"), 0);
  assert.equal(P.parseIncome("ఇన్కమ్ లేదు"), 0);
});
