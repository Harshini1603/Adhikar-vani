import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { findSchemes, docsFor, checklist, matchRules, validateDb } from "../js/eligibility.js";

const db = JSON.parse(readFileSync(new URL("../data/schemes.json", import.meta.url)));
const ids = (p) => findSchemes(db, p).map((s) => s.id);
const base = { state: "TS", age: 35, gender: "m", income: 300000, card: "apl", occupation: "other", land: 0, widow: false, disability: 0 };

test("scheme database is complete and valid", () => {
  assert.deepEqual(validateDb(db), []);
  for (const st of ["TS", "AP", "BR", "KA"]) assert.ok(db.schemes.filter((s) => s.state === st).length >= 4, st);
});

test("demo persona: Telangana widow, 72, white card, daily wage, no land", () => {
  const p = { ...base, age: 72, gender: "f", widow: true, income: 60000, card: "bpl", occupation: "worker" };
  const r = ids(p);
  for (const id of ["ts_aasara", "ts_aarogyasri", "ts_mahalakshmi", "pmjay_vay_vandana"]) assert.ok(r.includes(id), id);
  assert.ok(!r.includes("pmjay"), "70+ get Vay Vandana instead");
  assert.ok(!r.includes("nsap_widow"), "central widow pension is paid through Aasara");
  assert.ok(!r.some((id) => /^(ap|br|ka)_/.test(id)));
  assert.ok(r.indexOf("ts_aasara") < r.indexOf("pmjay_vay_vandana"), "state schemes first");
  assert.ok(docsFor(db.schemes.find((s) => s.id === "ts_aasara"), p).includes("spouseDeath"));
});

test("Bihar young farmer with 2 acres", () => {
  const r = ids({ ...base, state: "BR", age: 38, occupation: "farmer", land: 2, income: 90000, card: "bpl" });
  for (const id of ["pmkisan", "pmkmy", "pmjay", "pmsby"]) assert.ok(r.includes(id), id);
  assert.ok(!r.includes("br_vridhjan"));
});

test("Karnataka woman 66 with pink card", () => {
  const r = ids({ ...base, state: "KA", age: 66, gender: "f", card: "apl" });
  assert.ok(r.includes("ka_gruha_lakshmi"));
  assert.ok(r.includes("ka_shakti"));
  assert.ok(!r.includes("ka_sandhya_suraksha"), "needs BPL card");
});

test("Andhra elder and other-state elder", () => {
  assert.ok(ids({ ...base, state: "AP", age: 64, card: "bpl" }).includes("ap_ntr_bharosa"));
  const other = ids({ ...base, state: "OTHER", age: 64, card: "aay" });
  assert.ok(other.includes("nsap_old_age"));
  assert.ok(!other.some((id) => /^(ts|ap|br|ka)_/.test(id)));
});

test("thresholds", () => {
  assert.ok(ids({ ...base, card: "bpl", disability: 40 }).includes("ts_aasara"));
  assert.ok(!ids({ ...base, card: "bpl", disability: 30 }).includes("ts_aasara"));
  assert.ok(ids({ ...base, card: "bpl", age: 57 }).includes("ts_aasara"));
  assert.ok(!ids({ ...base, card: "bpl", age: 56 }).includes("ts_aasara"));
  assert.ok(!ids({ ...base, state: "BR", gender: "f", widow: true, income: 90000 }).includes("br_laxmibai"));
  assert.ok(ids({ ...base, card: "none", income: 80000 }).includes("nfsa_ration"));
  assert.ok(!ids({ ...base, occupation: "farmer", land: 0 }).includes("pmkisan"));
});

test("rule engine basics", () => {
  assert.ok(matchRules({}, base));
  assert.ok(matchRules({ anyOf: [{ minAge: 90 }, { gender: "m" }] }, base));
  assert.ok(!matchRules({ anyOf: [{ minAge: 90 }, { gender: "f" }] }, base));
});

test("checklist is de-duplicated", () => {
  const p = { ...base, age: 72, gender: "f", widow: true, card: "bpl", disability: 50 };
  const docs = checklist(findSchemes(db, p), p);
  assert.equal(new Set(docs).size, docs.length);
  assert.ok(docs.includes("disability"));
});
