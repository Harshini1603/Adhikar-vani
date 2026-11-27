import { test } from "node:test";
import assert from "node:assert/strict";
import { findSchemes, documentChecklist, SCHEMES, DOCUMENTS } from "../js/schemes.js";

const ids = (p) => findSchemes(p).map((s) => s.id);
const base = { state: "TS", age: 35, gender: "m", widowed: false, disability: 0, work: "other", ration: "apl" };

test("every scheme has all three languages and known documents", () => {
  for (const s of SCHEMES) {
    for (const f of ["name", "benefit", "where"]) for (const l of ["en", "te", "hi"]) assert.ok(s[f][l], `${s.id}.${f}.${l}`);
    for (const d of s.docs) assert.ok(DOCUMENTS[d], `${s.id} doc ${d}`);
  }
});

test("Telangana widow aged 62 with a white card", () => {
  const p = { ...base, age: 62, gender: "f", widowed: true, ration: "bpl" };
  const r = ids(p);
  assert.ok(r.includes("ts_aasara"));
  assert.ok(r.includes("ts_aarogyasri"));
  assert.ok(r.includes("ts_mahalakshmi"));
  assert.ok(r.includes("pmjay"));
  assert.ok(!r.includes("pmjay_vay_vandana"));
  assert.ok(!r.includes("ignwps"), "central widow pension is paid via Aasara in Telangana");
  assert.ok(!r.some((id) => id.startsWith("ap_")));
  assert.ok(documentChecklist(findSchemes(p), p).includes("spouseDeath"));
  assert.equal(r.indexOf("ts_aasara") < r.indexOf("pmjay"), true, "state schemes listed first");
});

test("everyone 70+ gets Vay Vandana regardless of income", () => {
  assert.ok(ids({ ...base, age: 74, ration: "apl" }).includes("pmjay_vay_vandana"));
  assert.ok(!ids({ ...base, age: 74, ration: "apl" }).includes("ts_aasara"));
});

test("Andhra farmer", () => {
  const r = ids({ ...base, state: "AP", work: "farmer", age: 30 });
  assert.ok(r.includes("ap_annadata_sukhibhava"));
  assert.ok(r.includes("pmkisan"));
  assert.ok(r.includes("pmkmy"));
  assert.ok(!r.includes("ts_rythu_bharosa"));
});

test("other state: central pensions appear", () => {
  const r = ids({ ...base, state: "OTHER", age: 66, gender: "f", widowed: true, ration: "aay" });
  assert.ok(r.includes("ignoaps"));
  assert.ok(r.includes("ignwps"));
  assert.ok(!r.some((id) => id.startsWith("ts_") || id.startsWith("ap_")));
});

test("disability thresholds", () => {
  assert.ok(ids({ ...base, disability: 40, ration: "bpl" }).includes("ts_aasara"));
  assert.ok(!ids({ ...base, disability: 30, ration: "bpl" }).includes("ts_aasara"));
  assert.ok(ids({ ...base, state: "OTHER", disability: 80, ration: "bpl" }).includes("igndps"));
  assert.ok(!ids({ ...base, state: "OTHER", disability: 60, ration: "bpl" }).includes("igndps"));
});

test("no ration card suggests applying for one", () => {
  assert.ok(ids({ ...base, ration: "none" }).includes("nfsa_ration"));
});

test("document checklist is de-duplicated", () => {
  const p = { ...base, age: 72, gender: "f", widowed: true, ration: "bpl", disability: 50 };
  const docs = documentChecklist(findSchemes(p), p);
  assert.equal(new Set(docs).size, docs.length);
  assert.ok(docs.includes("disability"));
});
