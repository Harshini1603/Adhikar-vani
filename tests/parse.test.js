import { test } from "node:test";
import assert from "node:assert/strict";
import * as P from "../js/parse.js";

test("yes / no in three languages and mixed speech", () => {
  for (const s of ["yes", "Avunu", "అవును", "అవునండి", "హా", "haan ji", "हाँ", "जी हां", "ok correct", "हाँ, नाम सही है"]) assert.equal(P.parseYesNo(s), true, s);
  for (const s of ["no", "ledu", "లేదు", "లేదండి", "కాదు", "nahi", "नहीं", "not correct", "తప్పు"]) assert.equal(P.parseYesNo(s), false, s);
  assert.equal(P.parseYesNo("november"), null);
  assert.equal(P.parseYesNo("नाम"), null, "short Hindi 'ना' must not match inside other words");
});

test("numbers, ages and amounts", () => {
  const cases = {
    "72": 72, "నా వయసు 68 సంవత్సరాలు": 68, "౭౨": 72, "७२": 72, "seventy two years": 72, "డెబ్బై రెండు": 72,
    "अरवई": null, "सत्तर साल": 70, "पैंसठ": 65, "60 thousand": 60000, "₹60,000": 60000, "1.5 lakh": 150000,
    "డెబ్బై వేలు": 70000, "2 lakh 50 thousand": 250000, "twenty five thousand": 25000, "डेढ़ लाख": 150000, "ఒకటిన్నర లక్ష": 150000,
  };
  for (const [s, v] of Object.entries(cases)) assert.equal(P.parseNumber(s), v, s);
  assert.equal(P.parseAge("500"), null);
  assert.equal(P.parseIncome("no income"), 0);
  assert.equal(P.parseIncome("50"), null, "50 rupees a year is not a real yearly income");
  assert.equal(P.parseIncome("యాభై వేలు"), 50000);
});

test("Aadhaar and OTP digits by voice", () => {
  assert.equal(P.parseAadhaar("1234 5678 9012"), "123456789012");
  assert.equal(P.parseAadhaar("one two three four five six seven eight nine zero one two"), "123456789012");
  assert.equal(P.parseAadhaar("1234 5678"), null);
  assert.equal(P.parseOtp("1 2 3 4 5 6"), "123456");
  assert.equal(P.parseOtp("ఒకటి రెండు మూడు నాలుగు ఐదు ఆరు"), "123456");
  assert.equal(P.parseOtp("double one 2 3 4 5"), "112345");
  assert.equal(P.groupAadhaar("123456789012"), "1234 5678 9012");
  assert.equal(P.spokenDigits("12345678"), "1 2 3 4, 5 6 7 8");
});

test("state from state names, cities and districts", () => {
  assert.deepEqual(P.parseState("తెలంగాణ"), { state: "TS", viaPlace: null });
  assert.deepEqual(P.parseState("I live in Hyderabad"), { state: "TS", viaPlace: "hyderabad" });
  assert.deepEqual(P.parseState("మాది గుంటూరు"), { state: "AP", viaPlace: "గుంటూరు" });
  assert.equal(P.parseState("पटना").state, "BR");
  assert.equal(P.parseState("Mysore").state, "KA");
  assert.equal(P.parseState("Tamil Nadu").state, "OTHER");
  assert.equal(P.parseState("blah"), null);
});

test("choices understood by meaning", () => {
  assert.equal(P.parseChoice("Telugu", P.LANGUAGE_OPTIONS), "te");
  assert.equal(P.parseChoice("what happened to my pension", P.INTENT_OPTIONS), "status");
  assert.equal(P.parseChoice("my husband died", P.INTENT_OPTIONS), "death");
  assert.equal(P.parseChoice("నా పథకాలు", P.INTENT_OPTIONS), "schemes");
  assert.equal(P.parseChoice("జీవన ప్రమాణ పత్రం", P.INTENT_OPTIONS), "life");
  assert.equal(P.parseChoice("నేను రైతుని", P.WORK_OPTIONS), "farmer");
  assert.equal(P.parseChoice("मजदूर", P.WORK_OPTIONS), "worker");
  assert.equal(P.parseChoice("తెల్ల రేషన్ కార్డు", P.CARD_OPTIONS), "bpl");
  assert.equal(P.parseChoice("antyodaya card", P.CARD_OPTIONS), "aay");
  assert.equal(P.parseChoice("no card", P.CARD_OPTIONS), "none");
  assert.equal(P.parseChoice("నేను స్త్రీని", P.GENDER_OPTIONS), "f");
  assert.equal(P.parseChoice("widow", P.WIDOW_DIS_OPTIONS), "widow");
  assert.equal(P.parseChoice("రెండూ", P.WIDOW_DIS_OPTIONS), "both");
});

test("land answers", () => {
  assert.equal(P.parseLand("2 acres"), 2);
  assert.equal(P.parseLand("రెండు ఎకరాలు"), 2);
  assert.equal(P.parseLand("లేదు"), 0);
  assert.equal(P.parseLand("yes I have"), -1);
});

test("commands and off-topic questions", () => {
  assert.ok(P.isRepeat("మళ్ళీ చెప్పండి"));
  assert.ok(P.isRepeat("दोबारा"));
  assert.ok(P.isMenu("menu"));
  assert.ok(P.isNext("తర్వాత"));
  assert.ok(P.isApply("I want to apply"));
  assert.ok(P.isApply("दरखास्त") === false);
  assert.ok(P.isHuman("talk to a human"));
  assert.ok(P.isQuestion("how do I get a ration card"));
  assert.ok(!P.isQuestion("72"));
});
