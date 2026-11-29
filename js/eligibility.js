// Generic, data-driven eligibility engine. All scheme rules live in data/schemes.json.
//
// profile = {
//   state: 'TS'|'AP'|'BR'|'KA'|'OTHER', age: number, gender: 'f'|'m'|'o',
//   income: number (yearly family income, rupees), card: 'bpl'|'aay'|'apl'|'none',
//   occupation: 'farmer'|'worker'|'other', land: number (acres),
//   widow: boolean, disability: number (percent, 0 = none)
// }

/** True if a single rule group matches the profile. Unknown keys are ignored. */
export function matchRules(rules = {}, p) {
  if (rules.states && !rules.states.includes(p.state)) return false;
  if (rules.minAge != null && !(p.age >= rules.minAge)) return false;
  if (rules.maxAge != null && !(p.age <= rules.maxAge)) return false;
  if (rules.maxIncome != null && !(p.income <= rules.maxIncome)) return false;
  if (rules.cards && !rules.cards.includes(p.card)) return false;
  if (rules.occupations && !rules.occupations.includes(p.occupation)) return false;
  if (rules.gender && p.gender !== rules.gender) return false;
  if (rules.widow && !p.widow) return false;
  if (rules.minDisability != null && !((p.disability || 0) >= rules.minDisability)) return false;
  if (rules.minLand != null && !((p.land || 0) >= rules.minLand)) return false;
  if (rules.maxLand != null && !((p.land || 0) <= rules.maxLand)) return false;
  if (rules.anyOf && !rules.anyOf.some((g) => matchRules(g, p))) return false;
  return true;
}

/** Schemes the profile may be eligible for: state schemes first, then central. */
export function findSchemes(db, profile) {
  const hits = db.schemes.filter((s) => matchRules(s.rules, profile));
  return [...hits.filter((s) => s.level === "state"), ...hits.filter((s) => s.level !== "state")];
}

/** Documents needed for one scheme, including the widow / disability extras. */
export function docsFor(scheme, profile) {
  const keys = [...scheme.docs];
  if (profile.widow && scheme.widowDocs) keys.push(...scheme.widowDocs);
  if ((profile.disability || 0) >= 40 && scheme.disabilityDocs) keys.push(...scheme.disabilityDocs);
  return [...new Set(keys)];
}

/** One de-duplicated checklist for several schemes. */
export function checklist(schemes, profile) {
  return [...new Set(schemes.flatMap((s) => docsFor(s, profile)))];
}

/** Sanity checks used by the tests and at load time. Returns a list of problems. */
export function validateDb(db) {
  const problems = [];
  const ids = new Set();
  for (const s of db.schemes) {
    if (ids.has(s.id)) problems.push(`duplicate id ${s.id}`);
    ids.add(s.id);
    for (const f of ["name", "benefit", "where"]) {
      for (const l of ["en", "te", "hi"]) if (!s[f]?.[l]) problems.push(`${s.id}: missing ${f}.${l}`);
    }
    for (const d of [...s.docs, ...(s.widowDocs || []), ...(s.disabilityDocs || [])]) {
      if (!db.documents[d]) problems.push(`${s.id}: unknown document ${d}`);
    }
    if (!s.rules) problems.push(`${s.id}: no rules`);
    if (s.note) for (const l of ["en", "te", "hi"]) if (!s.note[l]) problems.push(`${s.id}: missing note.${l}`);
    if (!("lastChecked" in s)) problems.push(`${s.id}: missing lastChecked`);
  }
  return problems;
}
