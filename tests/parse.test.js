import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseYesNo, parseAge, parseNumber, parseChoice, parseDisability, isRepeat, isMenu,
  LANGUAGE_OPTIONS, MENU_OPTIONS, GENDER_OPTIONS, WORK_OPTIONS, RATION_OPTIONS, STATE_OPTIONS,
} from "../js/parse.js";

test("yes / no in three languages and mixed speech", () => {
  for (const s of ["yes", "Avunu", "అవును", "అవునండి", "హా", "haan ji", "हाँ", "जी हां", "ok correct"]) assert.equal(parseYesNo(s), true, s);
  for (const s of ["no", "ledu", "లేదు", "లేదండి", "కాదు", "nahi", "नहीं", "not correct", "తప్పు"]) assert.equal(parseYesNo(s), false, s);
  assert.equal(parseYesNo("november"), null);
  assert.equal(parseYesNo(""), null);
});

test("numbers from digits and number words", () => {
  assert.equal(parseNumber("72"), 72);
  assert.equal(parseNumber("నా వయసు 68 సంవత్సరాలు"), 68);
  assert.equal(parseNumber("౭౨"), 72); // Telugu digits
  assert.equal(parseNumber("७२"), 72); // Devanagari digits
  assert.equal(parseNumber("seventy two"), 72);
  assert.equal(parseNumber("డెబ్బై రెండు"), 72);
  assert.equal(parseNumber("అరవై"), 60);
  assert.equal(parseNumber("सत्तर साल"), 70);
  assert.equal(parseNumber("पैंसठ"), 65);
  assert.equal(parseNumber("no number here"), null);
});

test("age must be plausible", () => {
  assert.equal(parseAge("I am 65"), 65);
  assert.equal(parseAge("500"), null);
  assert.equal(parseAge("hello"), null);
});

test("choices", () => {
  assert.equal(parseChoice("Telugu", LANGUAGE_OPTIONS), "te");
  assert.equal(parseChoice("हिंदी", LANGUAGE_OPTIONS), "hi");
  assert.equal(parseChoice("check my schemes", MENU_OPTIONS), "schemes");
  assert.equal(parseChoice("నా పథకాలు చూడండి", MENU_OPTIONS), "schemes");
  assert.equal(parseChoice("life certificate", MENU_OPTIONS), "life");
  assert.equal(parseChoice("मृत्यु की सूचना", MENU_OPTIONS), "death");
  assert.equal(parseChoice("two", MENU_OPTIONS), "life");
  assert.equal(parseChoice("woman", GENDER_OPTIONS), "f");
  assert.equal(parseChoice("man", GENDER_OPTIONS), "m");
  assert.equal(parseChoice("నేను స్త్రీని", GENDER_OPTIONS), "f");
  assert.equal(parseChoice("నేను రైతుని", WORK_OPTIONS), "farmer");
  assert.equal(parseChoice("daily coolie", WORK_OPTIONS), "worker");
  assert.equal(parseChoice("मजदूर", WORK_OPTIONS), "worker");
  assert.equal(parseChoice("తెల్ల రేషన్ కార్డు", RATION_OPTIONS), "bpl");
  assert.equal(parseChoice("antyodaya card", RATION_OPTIONS), "aay");
  assert.equal(parseChoice("no card", RATION_OPTIONS), "none");
  assert.equal(parseChoice("తెలంగాణ", STATE_OPTIONS), "TS");
  assert.equal(parseChoice("Andhra Pradesh", STATE_OPTIONS), "AP");
  assert.equal(parseChoice("बिहार", STATE_OPTIONS), "OTHER");
  assert.equal(parseChoice("blah", STATE_OPTIONS), null);
});

test("disability answers", () => {
  assert.equal(parseDisability("no"), 0);
  assert.equal(parseDisability("80 percent"), 80);
  assert.equal(parseDisability("అవును ఉంది"), -1);
  assert.equal(parseDisability("hmm"), null);
});

test("global commands", () => {
  assert.ok(isRepeat("మళ్ళీ చెప్పండి"));
  assert.ok(isRepeat("दोबारा"));
  assert.ok(isMenu("menu"));
  assert.ok(!isMenu("seventy"));
});
