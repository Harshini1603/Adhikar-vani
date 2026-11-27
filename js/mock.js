// DEMO-ONLY data. Nothing here calls a real government service.
// The Aadhaar step is simulated: the number is held in memory only long enough to
// pick a sample profile, and is never stored or sent anywhere.

export const DEMO_OTP = "123456";

// Sample profiles chosen by the last digit of the spoken Aadhaar number, so the
// demo can show different states. These are fictional people.
const PROFILES = [
  { name: "Lakshmamma", age: 72, gender: "f", state: "TS", district: "warangal" },
  { name: "Lakshmamma", age: 72, gender: "f", state: "TS", district: "warangal" },
  { name: "Lakshmamma", age: 72, gender: "f", state: "TS", district: "warangal" },
  { name: "Lakshmamma", age: 72, gender: "f", state: "TS", district: "warangal" },
  { name: "Ramesh Kumar", age: 38, gender: "m", state: "BR", district: "gaya" },
  { name: "Ramesh Kumar", age: 38, gender: "m", state: "BR", district: "gaya" },
  { name: "Venkata Rao", age: 64, gender: "m", state: "AP", district: "guntur" },
  { name: "Venkata Rao", age: 64, gender: "m", state: "AP", district: "guntur" },
  { name: "Savitramma", age: 66, gender: "f", state: "KA", district: "mysuru" },
  { name: "Savitramma", age: 66, gender: "f", state: "KA", district: "mysuru" },
];

export function mockAadhaarProfile(aadhaar12) {
  const last = Number(String(aadhaar12).slice(-1)) || 0;
  return { ...PROFILES[last] };
}

export const STATE_NAMES = {
  TS: { en: "Telangana", te: "తెలంగాణ", hi: "तेलंगाना" },
  AP: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్", hi: "आंध्र प्रदेश" },
  BR: { en: "Bihar", te: "బీహార్", hi: "बिहार" },
  KA: { en: "Karnataka", te: "కర్ణాటక", hi: "कर्नाटक" },
  OTHER: { en: "another state", te: "వేరే రాష్ట్రం", hi: "कोई और राज्य" },
};

// Sample service centres by district (illustrative names, not a real directory).
export const CENTRES = {
  warangal: { en: "Mee Seva centre, Hanamkonda", te: "మీ సేవ కేంద్రం, హనుమకొండ", hi: "मी सेवा केंद्र, हनमकोंडा" },
  hyderabad: { en: "Mee Seva centre, Secunderabad", te: "మీ సేవ కేంద్రం, సికింద్రాబాద్", hi: "मी सेवा केंद्र, सिकंदराबाद" },
  guntur: { en: "Ward secretariat, Guntur", te: "వార్డు సచివాలయం, గుంటూరు", hi: "वार्ड सचिवालय, गुंटूर" },
  vijayawada: { en: "Ward secretariat, Vijayawada", te: "వార్డు సచివాలయం, విజయవాడ", hi: "वार्ड सचिवालय, विजयवाड़ा" },
  gaya: { en: "Block office RTPS counter, Gaya", te: "బ్లాక్ కార్యాలయం RTPS కౌంటర్, గయ", hi: "प्रखंड कार्यालय RTPS काउंटर, गया" },
  patna: { en: "Block office RTPS counter, Patna Sadar", te: "బ్లాక్ కార్యాలయం RTPS కౌంటర్, పాట్నా", hi: "प्रखंड कार्यालय RTPS काउंटर, पटना सदर" },
  mysuru: { en: "Grama One centre, Mysuru", te: "గ్రామ వన్ కేంద్రం, మైసూరు", hi: "ग्राम वन केंद्र, मैसूरु" },
  bengaluru: { en: "Bangalore One centre, Jayanagar", te: "బెంగళూరు వన్ కేంద్రం, జయనగర్", hi: "बेंगलुरु वन केंद्र, जयनगर" },
};
const STATE_DEFAULT_DISTRICT = { TS: "hyderabad", AP: "vijayawada", BR: "patna", KA: "bengaluru" };

export function nearestCentre(state, district) {
  const c = CENTRES[district] || CENTRES[STATE_DEFAULT_DISTRICT[state]];
  return c || { en: "your nearest Common Service Centre", te: "మీ దగ్గరి కామన్ సర్వీస్ సెంటర్", hi: "आपका नज़दीकी कॉमन सर्विस सेंटर" };
}

/** Readable reference number, e.g. AV-TS-482913. */
export function makeRef(prefix) {
  return `AV-${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
}
