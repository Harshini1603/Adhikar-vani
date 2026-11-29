// Adhikar Vani: the voice conversation.
// Every step follows one loop: speak -> listen -> understand -> read back -> confirm.

import { STRINGS, SPEECH_LANG, LANG_LABEL, setLang, t, pick, inr } from "./i18n.js";
import { findSchemes, docsFor, validateDb } from "./eligibility.js";
import * as P from "./parse.js";
import { speak, stopSpeaking, listen, stopListening, finishListening, isListening, canListen, canSpeak, hasVoice } from "./voice.js";
import { DEMO_OTP, mockAadhaarProfile, STATE_NAMES, CENTRES, nearestCentre, makeRef } from "./mock.js";

const $ = (s) => document.querySelector(s);
const ui = {
  landing: $("#landing"), app: $("#app"), dock: $("#dock"),
  say: $("#say"), sub: $("#say-sub"), heard: $("#heard"), heardText: $("#heard-text"),
  panel: $("#panel"), options: $("#options"), history: $("#history"),
  progress: $("#progress"), progressLabel: $("#progress-label"), progressFill: $("#progress-fill"),
  mic: $("#mic"), status: $("#status"), repeatBtn: $("#repeat-btn"), humanBtn: $("#human-btn"),
  kbdBtn: $("#kbd-btn"), form: $("#type-form"), input: $("#type-input"), sendBtn: $("#type-send"),
  banner: $("#banner"), langChip: $("#lang-chip"), homeBtn: $("#home-btn"), disclaimer: $("#disclaimer"),
  help: $("#help-dialog"), helpCentre: $("#help-centre"),
};

let db = null;
let lang = "en";
let micBlocked = !canListen;
let autoListen = true;
let pending = null; // resolver of the current input wait
let lastLine = null; // last spoken line, for the Repeat button
let person = null; // the session profile: in memory only, gone on reload
let listenOverride = null; // recogniser language for the next listen only
// Offline: the app still works (it is saved on the phone by sw.js), but the browser's
// speech recogniser needs internet, so answers are tapped or typed until it returns.
let offline = typeof navigator !== "undefined" && navigator.onLine === false;
const canHear = () => !micBlocked && !offline;

/** Thrown to jump to another flow (or to the menu when flow is null). */
class GoTo extends Error {
  constructor(flow = null) {
    super("goto");
    this.flow = flow;
  }
}

// ================================================================ rendering

function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : String(c));
  return el;
}

function setState(kind) {
  document.body.dataset.state = kind;
  ui.mic.classList.toggle("live", kind === "listening");
  ui.status.textContent =
    kind === "listening" ? t("tapToStop") : kind === "speaking" ? t("speaking") : offline ? t("offlineShort") : micBlocked ? "" : t("tapToSpeak");
  ui.mic.setAttribute("aria-label", kind === "listening" ? t("tapToStop") : t("tapToSpeak"));
}

function addHistory(who, text) {
  ui.history.append(h("li", { class: who }, text));
}

function showHeard(text, interim = false) {
  ui.heard.hidden = !text;
  ui.heard.classList.toggle("interim", interim);
  ui.heardText.textContent = text;
}

/** Show a line in big text (with an English subtitle) and speak it. */
async function sayText(text, en) {
  lastLine = { text, en };
  ui.say.textContent = text;
  ui.sub.textContent = lang === "en" || !en || en === text ? "" : en;
  addHistory("bot", text);
  setState("speaking");
  await speak(text, SPEECH_LANG[lang]);
  setState("idle");
}

function say(key, vars = {}, enVars = vars) {
  return sayText(t(key, vars), t(key, enVars, "en"));
}

/** Localised value + its English twin, for placeholders. */
const both = (obj) => [pick(obj), obj?.en ?? ""];

function setPanel(...nodes) {
  ui.panel.replaceChildren(...nodes.flat().filter(Boolean));
}
function addPanel(...nodes) {
  ui.panel.append(...nodes.flat().filter(Boolean));
}

function setProgress(i, n = 6) {
  if (!i) {
    ui.progress.hidden = true;
    return;
  }
  ui.progress.hidden = false;
  ui.progressLabel.textContent = t("questionOf", { i, n });
  ui.progressFill.style.width = `${(i / n) * 100}%`;
}

function showBanner(text) {
  ui.banner.textContent = text;
  ui.banner.hidden = false;
}

function renderOptions(options, reveal) {
  ui.options.replaceChildren();
  ui.options.classList.toggle("reveal", !!reveal);
  if (!reveal) return;
  for (const o of options) {
    ui.options.append(h("button", { class: "option", type: "button", onclick: () => resolveInput({ tap: o.value, label: o.label }) }, o.label));
  }
}

// ================================================================ input

function resolveInput(r) {
  if (!pending) return;
  const p = pending;
  pending = null;
  document.body.dataset.waiting = "0";
  stopListening();
  stopSpeaking();
  p(r);
}

function startListening() {
  if (!canHear() || !pending) return;
  setState("listening");
  showHeard("");
  // One retry can listen in Indian English, for people who answer in English (see ask()).
  const recogniserLang = listenOverride || SPEECH_LANG[lang];
  listenOverride = null;
  listen(recogniserLang, { onInterim: (txt) => showHeard(txt, true) }).then((r) => {
    if (r.error === "aborted") return;
    setState("idle");
    resolveInput(r);
  });
}

/** Wait for one answer: voice (auto-started), a tapped option, or typed text. */
function waitForInput(options, reveal) {
  renderOptions(options, reveal);
  return new Promise((resolve) => {
    pending = resolve;
    document.body.dataset.waiting = "1";
    if (autoListen) startListening();
    else setState("idle");
  }).finally(() => renderOptions([], false));
}

ui.mic.addEventListener("click", () => {
  if (isListening()) return finishListening(); // tap to stop
  stopSpeaking();
  if (offline) {
    if (!navigator.onLine) return showBanner(t("offlineMode"));
    offline = false; // the speech service failed earlier but the phone is online: try again
  }
  if (micBlocked && canListen) micBlocked = false; // let the person retry after allowing the mic
  autoListen = true;
  if (pending) startListening();
});
ui.repeatBtn.addEventListener("click", () => {
  if (pending) resolveInput({ cmd: "repeat" });
  else if (lastLine) {
    stopSpeaking();
    speak(lastLine.text, SPEECH_LANG[lang]);
  }
});
ui.humanBtn.addEventListener("click", () => {
  if (pending) resolveInput({ cmd: "human" });
  else openHelp();
});
ui.kbdBtn.addEventListener("click", () => {
  ui.form.hidden = !ui.form.hidden;
  if (!ui.form.hidden) ui.input.focus();
});
ui.form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = ui.input.value.trim();
  if (!text) return;
  ui.input.value = "";
  resolveInput({ text, alternatives: [text], confidence: 1, typed: true });
});
ui.homeBtn.addEventListener("click", () => {
  stopSpeaking();
  stopListening();
  location.href = location.pathname;
});

/**
 * Ask one thing and keep going until there is a usable answer.
 *  key/vars/enVars or text/enText  what to say
 *  prompt          custom prompt function (overrides key/text)
 *  options         tap answers [{label, value}], shown after the first failed try or silence (or at once if reveal)
 *  parse(text)     -> value, or null if not understood
 *  confirmLabel(v) -> {text, en} to read back, or null to skip
 *  confirm         'always' | 'low' (only when the recogniser was unsure) | 'never'
 */
async function ask({ key, vars, enVars, text, enText, prompt, options = [], parse, confirmLabel, confirm = "low", reveal = false, globals = true }) {
  const speakPrompt = prompt || (() => (key ? say(key, vars, enVars) : sayText(text, enText)));
  let promptLine = null;
  const doPrompt = async () => {
    await speakPrompt();
    promptLine = { say: ui.say.textContent, sub: ui.sub.textContent };
  };
  // After "sorry, I didn't catch that", put the question back on screen.
  const restorePrompt = () => {
    if (!promptLine) return;
    ui.say.textContent = promptLine.say;
    ui.sub.textContent = promptLine.sub;
  };
  await doPrompt();
  let fails = 0;
  let silences = 0;
  let revealed = reveal || micBlocked || offline;
  for (;;) {
    const r = await waitForInput(options, revealed || micBlocked || offline);

    if (r.cmd === "refresh") { revealed = revealed || offline; continue; } // went offline: show tap answers
    if (r.cmd === "repeat") { await doPrompt(); continue; }
    if (r.cmd === "human") { await openHelp(); await doPrompt(); continue; }
    if (r.tap !== undefined) {
      addHistory("user", r.label);
      showHeard(r.label);
      return r.tap;
    }

    if (r.error) {
      if (r.error === "network") {
        goOffline();
        revealed = true;
        continue;
      }
      if (["not-allowed", "service-not-allowed", "audio-capture", "unsupported"].includes(r.error)) {
        micBlocked = true;
        showBanner(canListen ? t("micBlocked") : t("noRecognition"));
        revealed = true;
        setState("idle");
        continue;
      }
      // Silence: one gentle prompt (and show the tap answers, so nobody is stuck), then
      // wait for the mic button.
      silences++;
      if (silences === 1) {
        revealed = true;
        await say("silence");
      } else {
        autoListen = false;
        revealed = true;
        await say("tapToContinue");
      }
      restorePrompt();
      continue;
    }

    showHeard(r.text);
    addHistory("user", r.text);
    if (!r.typed) autoListen = true; // someone typing has no working mic: don't keep re-opening it
    if (globals && P.isRepeat(r.text)) { await doPrompt(); continue; }
    if (globals && P.isMenu(r.text)) throw new GoTo(null);
    if (globals && P.isHuman(r.text)) { await openHelp(); await doPrompt(); continue; }

    let value = null;
    for (const alt of r.alternatives?.length ? r.alternatives : [r.text]) {
      value = parse(alt);
      if (value != null) break;
    }
    if (value == null) {
      fails++;
      // Code-mixed fallback: if a Telugu / Hindi answer was not understood, listen once in
      // Indian English, which catches people who reply fully in English.
      if (lang !== "en" && fails === 1 && !r.typed) listenOverride = SPEECH_LANG.en;
      if (P.isQuestion(r.text)) await say("dontKnow");
      else await say("notCaught");
      // Show tap answers after the first misunderstanding, not the second.
      if (!revealed && options.length) {
        revealed = true;
        await say("showOptions");
      }
      restorePrompt();
      continue;
    }

    const unsure = !r.typed && r.confidence > 0 && r.confidence < 0.6;
    const label = confirmLabel ? confirmLabel(value) : null;
    if (label && (confirm === "always" || (confirm === "low" && unsure))) {
      const ok = await askYesNo("confirm", { value: label.text }, { value: label.en });
      if (!ok) {
        await say("askAgain");
        await doPrompt();
        continue;
      }
    }
    return value;
  }
}

function yesNo(yesLabel = t("yes"), noLabel = t("no")) {
  return [{ label: yesLabel, value: true }, { label: noLabel, value: false }];
}

function askYesNo(key, vars = {}, enVars = vars, extra = {}) {
  return ask({ key, vars, enVars, options: yesNo(), parse: P.parseYesNo, confirm: "never", ...extra });
}

/** "Say menu or repeat" step at the end of a flow. Other intents jump straight there. */
async function waitMenu(replay, key = "backToMenu") {
  for (;;) {
    const v = await ask({
      key,
      options: [{ label: t("repeat"), value: "repeat" }, { label: t("home"), value: "menu" }],
      reveal: true,
      globals: false,
      parse: (s) => (P.isRepeat(s) ? "repeat" : P.isMenu(s) ? "menu" : P.parseChoice(s, P.INTENT_OPTIONS, { ordinals: false })),
    });
    if (v === "menu") throw new GoTo(null);
    if (v === "repeat") {
      if (replay) await replay();
      continue;
    }
    throw new GoTo(v);
  }
}

async function openHelp() {
  const centre = nearestCentre(person?.state, person?.district);
  ui.helpCentre.textContent = pick(centre);
  if (!ui.help.open) ui.help.showModal();
  await say("humanSpoken", { centre: pick(centre) }, { centre: centre.en });
}

// ================================================================ cards

function schemeCard(s, i) {
  const src = /^https?:/.test(s.source)
    ? h("a", { href: s.source, target: "_blank", rel: "noopener" }, s.source.replace(/^https?:\/\//, ""))
    : s.source;
  return h("article", { class: "card scheme", id: `scheme-${i}` },
    h("span", { class: "tick", "aria-hidden": "true" }, "✓"),
    h("div", { class: "scheme-body" },
      h("div", { class: "scheme-tags" },
        h("span", { class: `tag ${s.level}` }, s.level === "state" ? pick(STATE_NAMES[s.state]) : t("central")),
        h("span", { class: "tag" }, `#${i + 1}`)),
      h("h3", {}, pick(s.name)),
      lang !== "en" ? h("p", { class: "sub" }, s.name.en) : null,
      h("p", { class: "benefit" }, pick(s.benefit)),
      s.note ? h("p", { class: "note" }, "ℹ️ ", pick(s.note)) : null,
      h("p", { class: "where" }, "📍 ", pick(s.where)),
      h("p", { class: "src" }, `${t("source")}: `, src),
      h("div", { class: "scheme-actions" },
        h("button", { class: "primary-btn", type: "button", onclick: () => resolveInput({ tap: { apply: i }, label: `${t("apply")}: ${pick(s.name)}` }) }, `${t("apply")} →`))));
}

function refCard(ref, title) {
  return h("article", { class: "card ref-card" },
    h("p", { class: "meta" }, title || t("reference")),
    h("p", { class: "ref-code" }, ref),
    h("p", { class: "meta" }, `${t("demo")} · ${new Date().toLocaleDateString("en-IN")}`));
}

function profileCard(p, last4) {
  return h("article", { class: "card profile-card" },
    h("span", { class: "avatar" }, p.name?.[0] || "?"),
    h("div", {},
      h("h3", {}, p.name),
      h("p", { class: "meta" }, `${p.age} · ${p.gender === "f" ? t("woman") : t("man")} · ${pick(STATE_NAMES[p.state])}`),
      last4 ? h("p", { class: "meta mono" }, `XXXX XXXX ${last4}`) : null),
    h("span", { class: "badge demo" }, "✓ ", t("verified")));
}

function answersCard() {
  const p = person;
  const chips = [];
  const chip = (label) => chips.push(h("span", { class: "answer-chip" }, label));
  if (p.state) chip(pick(STATE_NAMES[p.state]));
  if (p.age != null) chip(t("ageValue", { n: p.age }));
  if (p.income != null) chip(`₹${inr(p.income)}`);
  if (p.card) chip({ bpl: t("cardBpl"), aay: t("cardAay"), apl: t("cardApl"), none: t("cardNone") }[p.card]);
  if (p.occupation) chip({ farmer: t("workFarmer"), worker: t("workWorker"), other: t("workOther") }[p.occupation]);
  if (p.land != null) chip(p.land > 0 ? t("acresValue", { n: p.land }) : t("landNone"));
  if (p.widow) chip(t("optWidow"));
  if (p.disability > 0) chip(t("pctValue", { n: p.disability }));
  return h("article", { class: "card" }, h("div", { class: "answers" }, chips));
}

function refreshAnswers() {
  const existing = ui.panel.querySelector(".answers")?.closest(".card");
  const fresh = answersCard();
  if (existing) existing.replaceWith(fresh);
  else addPanel(fresh);
}

// Speak reference numbers letter by letter: "A V, T S, 4 8 2 9 1 3".
const spokenRef = (ref) => ref.split("-").map((part) => part.split("").join(" ")).join(", ");

// ================================================================ storage (application status only)
// Only the scheme id, reference number and date are kept on this device, never personal details.
const APPS_KEY = "adhikar-vani.applications";
function loadApps() {
  try {
    return JSON.parse(localStorage.getItem(APPS_KEY) || "[]");
  } catch {
    return [];
  }
}
function saveApp(app) {
  try {
    localStorage.setItem(APPS_KEY, JSON.stringify([app, ...loadApps()].slice(0, 10)));
  } catch {}
}

// ================================================================ flows

async function chooseLanguage() {
  const order = ["en", "te", "hi"];
  const prompt = async () => {
    for (const l of order) {
      ui.say.textContent = STRINGS.chooseLang[l];
      ui.sub.textContent = "";
      addHistory("bot", STRINGS.chooseLang[l]);
      setState("speaking");
      await speak(STRINGS.chooseLang[l], SPEECH_LANG[l]);
    }
    ui.say.textContent = STRINGS.chooseLang.en;
    ui.sub.textContent = `${STRINGS.chooseLang.te}  ·  ${STRINGS.chooseLang.hi}`;
    setState("idle");
  };
  // The Indian-English recogniser handles "Telugu" / "Hindi" said in any accent.
  return ask({
    prompt,
    options: [{ label: "తెలుగు", value: "te" }, { label: "हिंदी", value: "hi" }, { label: "English", value: "en" }],
    reveal: true,
    globals: false,
    parse: (s) => P.parseChoice(s, P.LANGUAGE_OPTIONS, { ordinals: false }),
  });
}

function applyLanguage(l) {
  lang = l;
  setLang(l);
  document.documentElement.lang = l;
  ui.langChip.textContent = LANG_LABEL[l];
  ui.langChip.hidden = false;
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n);
  ui.input.placeholder = t("typeHere");
  ui.sendBtn.textContent = t("send");
  ui.disclaimer.textContent = t("disclaimer");
  $("#history-wrap summary").textContent = { en: "Conversation", te: "సంభాషణ", hi: "बातचीत" }[l];
  // Show every notice that applies (one must not hide the other).
  const notices = [];
  if (!canListen) notices.push(t("noRecognition"));
  if (canSpeak && l !== "en" && !hasVoice(SPEECH_LANG[l])) notices.push(t("noVoice"));
  if (notices.length) showBanner(notices.join(" "));
  setState("idle");
}

async function menu() {
  setProgress(null);
  showHeard("");
  const tiles = [
    ["schemes", "🧾", "optSchemes"],
    ["status", "📍", "optStatus"],
    ["life", "🙂", "optLife"],
    ["death", "🕯️", "optDeath"],
  ];
  setPanel(h("div", { class: "menu-grid" },
    tiles.map(([v, ico, k]) => h("button", { class: "menu-tile", type: "button", onclick: () => resolveInput({ tap: v, label: t(k) }) }, h("span", { class: "mi" }, ico), t(k)))));
  // Words first ("what happened to my pension" -> status), then "one / two" in screen order.
  const byPosition = tiles.map(([v]) => ({ value: v, keywords: [] }));
  return ask({
    key: "menu",
    globals: false,
    parse: (s) => P.parseChoice(s, P.INTENT_OPTIONS, { ordinals: false }) ?? P.parseChoice(s, byPosition),
  });
}

// ---------------------------------------------------------------- identity

async function identify() {
  person = {};
  setPanel();
  const agreed = await askYesNo("consent");
  if (agreed) {
    let partial = 0;
    const aadhaar = await ask({
      key: "askAadhaar",
      parse: (s) => {
        const d = P.digitsFrom(s);
        if (d.length === 12) return d;
        partial = d.length;
        return null;
      },
      confirmLabel: (d) => ({ text: P.spokenDigits(d), en: P.spokenDigits(d) }),
      confirm: "always",
      prompt: async () => {
        if (partial > 0 && partial !== 12) {
          const n = partial;
          partial = 0;
          await say("aadhaarDigits", { n });
        } else await say("askAadhaar");
      },
    });
    const last4 = aadhaar.slice(-4);
    const profile = mockAadhaarProfile(aadhaar); // the number itself is not kept

    setPanel(h("article", { class: "card otp-card" },
      h("div", { class: "otp-label" }, t("demoOtp")),
      h("div", { class: "otp-code" }, DEMO_OTP)));
    let wrong = false;
    for (;;) {
      const otp = await ask({ key: wrong ? "otpWrong" : "otpSent", parse: P.parseOtp });
      if (otp === DEMO_OTP) break;
      wrong = true;
    }
    Object.assign(person, profile, { verified: true });
    setPanel(profileCard(person, last4));
    await say("verifiedSpoken", { name: person.name });

    const [stLocal, stEn] = both(STATE_NAMES[person.state]);
    const sameState = await askYesNo("confirmState", { state: stLocal }, { state: stEn });
    if (!sameState) await askStateFlow();
  } else {
    await say("noConsent");
    await askStateFlow();
    person.gender = await ask({
      key: "askGender",
      options: [{ label: t("woman"), value: "f" }, { label: t("man"), value: "m" }, { label: t("otherGender"), value: "o" }],
      parse: (s) => P.parseChoice(s, P.GENDER_OPTIONS),
    });
  }
}

async function askStateFlow() {
  const codes = ["TS", "AP", "BR", "KA", "OTHER"];
  for (;;) {
    const r = await ask({
      key: "askState",
      options: codes.map((c) => ({ label: pick(STATE_NAMES[c]), value: { state: c, tapped: true } })),
      parse: P.parseState,
    });
    if (r.tapped) {
      person.state = r.state;
      person.district = null;
      return;
    }
    const [stLocal, stEn] = both(STATE_NAMES[r.state]);
    const ok = r.viaPlace
      ? await askYesNo("placeInState", { place: r.viaPlace, state: stLocal }, { place: r.viaPlace, state: stEn })
      : await askYesNo("confirmState", { state: stLocal }, { state: stEn });
    if (ok) {
      person.state = r.state;
      person.district = r.viaPlace && CENTRES[r.viaPlace] ? r.viaPlace : null;
      return;
    }
    await say("askAgain");
  }
}

// ---------------------------------------------------------------- six questions

async function sixQuestions() {
  await say("startQuestions");
  refreshAnswers();

  // 1. Age
  setProgress(1);
  let age = null;
  if (person.age && person.verified) {
    if (await askYesNo("q1Confirm", { age: person.age })) age = person.age;
  }
  if (age == null) {
    age = await ask({
      key: "q1Ask",
      parse: P.parseAge,
      confirmLabel: (n) => ({ text: t("ageValue", { n }), en: t("ageValue", { n }, "en") }),
      confirm: "always",
    });
  }
  person.age = age;
  refreshAnswers();

  // 2. Yearly family income (always read back)
  setProgress(2);
  person.income = await ask({
    key: "q2",
    options: [
      { label: t("inc1"), value: 75000 },
      { label: t("inc2"), value: 200000 },
      { label: t("inc3"), value: 400000 },
      { label: t("inc4"), value: 600000 },
    ],
    parse: P.parseIncome,
    confirmLabel: (v) => ({ text: t("incomeValue", { amount: inr(v) }), en: t("incomeValue", { amount: inr(v) }, "en") }),
    confirm: "always",
  });
  refreshAnswers();

  // 3. Ration card
  setProgress(3);
  const cardLabel = (v, l) => t({ bpl: "cardBpl", aay: "cardAay", apl: "cardApl", none: "cardNone" }[v], {}, l);
  person.card = await ask({
    key: "q3",
    options: ["bpl", "aay", "apl", "none"].map((v) => ({ label: cardLabel(v), value: v })),
    parse: (s) => P.parseChoice(s, P.CARD_OPTIONS),
    confirmLabel: (v) => ({ text: cardLabel(v), en: cardLabel(v, "en") }),
  });
  refreshAnswers();

  // 4. Work
  setProgress(4);
  const workLabel = (v, l) => t({ farmer: "workFarmer", worker: "workWorker", other: "workOther" }[v], {}, l);
  person.occupation = await ask({
    key: "q4",
    options: ["farmer", "worker", "other"].map((v) => ({ label: workLabel(v), value: v })),
    parse: (s) => P.parseChoice(s, P.WORK_OPTIONS),
    confirmLabel: (v) => ({ text: workLabel(v), en: workLabel(v, "en") }),
  });
  refreshAnswers();

  // 5. Farm land (acres are always read back)
  setProgress(5);
  const acres = (n) => ({ text: t("acresValue", { n }), en: t("acresValue", { n }, "en") });
  let land = await ask({
    key: "q5",
    options: [
      { label: t("landNone"), value: 0 },
      { label: t("land1"), value: 2 },
      { label: t("land2"), value: 4 },
      { label: t("land3"), value: 6 },
    ],
    parse: P.parseLand,
    confirmLabel: (n) => (n > 0 ? acres(n) : null),
    confirm: "always",
  });
  if (land === -1) {
    land = await ask({
      key: "q5Acres",
      parse: (s) => {
        const n = P.parseNumber(s);
        return n != null && n > 0 && n <= 500 ? n : null;
      },
      confirmLabel: acres,
      confirm: "always",
    });
  }
  person.land = land;
  refreshAnswers();

  // 6. Widow / disability
  setProgress(6);
  person.widow = false;
  person.disability = 0;
  let needPct = false;
  if (person.gender === "f") {
    const v = await ask({
      key: "q6",
      options: [
        { label: t("optWidow"), value: "widow" },
        { label: t("optDisability"), value: "disability" },
        { label: t("optBoth"), value: "both" },
        { label: t("optNeither"), value: "none" },
      ],
      parse: (s) => {
        const n = P.parseNumber(s);
        if (n != null && n >= 10 && n <= 100) return { pct: n };
        const choice = P.parseChoice(s, P.WIDOW_DIS_OPTIONS, { ordinals: false });
        // "I am not a widow" / "వితంతువును కాదు": a plain negative means neither.
        if (choice === "widow" && P.parseYesNo(s) === false) return "none";
        return choice;
      },
    });
    if (typeof v === "object") person.disability = v.pct;
    else {
      person.widow = v === "widow" || v === "both";
      needPct = v === "disability" || v === "both";
    }
  } else {
    const v = await ask({
      key: "q6Male",
      options: [{ label: t("optNeither"), value: 0 }, { label: t("dis40"), value: 50 }, { label: t("dis80"), value: 80 }],
      parse: P.parseDisability,
    });
    if (v === -1) needPct = true;
    else person.disability = v;
  }
  if (needPct) {
    person.disability = await ask({
      key: "q6Pct",
      options: [{ label: t("dis40"), value: 50 }, { label: t("dis80"), value: 80 }],
      parse: (s) => {
        const n = P.parseNumber(s);
        return n != null && n > 0 && n <= 100 ? n : null;
      },
      confirmLabel: (n) => ({ text: t("pctValue", { n }), en: t("pctValue", { n }, "en") }),
      confirm: "always",
    });
  }
  refreshAnswers();
  setProgress(null);
}

// ---------------------------------------------------------------- results

async function schemesFlow() {
  if (!person?.state) await identify();
  else setPanel(person.verified ? profileCard(person) : null);
  await sixQuestions();
  await say("checking");

  const list = findSchemes(db, person);
  const head = h("div", { class: "results-head" }, h("h2", {}, `✓ ${t("mayGet")}: ${list.length}`), h("span", { class: "badge demo" }, t("sample")));
  setPanel(answersCard(), list.length ? head : null, list.map(schemeCard));
  if (!list.length) {
    await say("resultsNone");
    return waitMenu();
  }
  await say("resultsCount", { n: list.length });

  const readScheme = async (i) => {
    for (const c of ui.panel.querySelectorAll(".scheme")) c.classList.remove("current");
    const card = $(`#scheme-${i}`);
    card?.classList.add("current");
    card?.scrollIntoView({ behavior: "smooth", block: "center" });
    const s = list[i];
    await sayText(
      t("schemeRead", { i: i + 1, name: pick(s.name), benefit: pick(s.benefit) }),
      t("schemeRead", { i: i + 1, name: s.name.en, benefit: s.benefit.en }, "en"));
  };
  const navParse = (s) => (P.isApply(s) ? "apply" : P.isNext(s) ? "next" : P.isRepeat(s) ? "repeat" : P.isMenu(s) ? "menu" : null);

  for (let i = 0; i < list.length; ) {
    await readScheme(i);
    const nav = await ask({
      key: "schemeNav",
      options: [{ label: `${t("next")} →`, value: "next" }, { label: t("repeat"), value: "repeat" }, { label: t("apply"), value: "apply" }],
      reveal: true,
      globals: false,
      parse: navParse,
    });
    if (nav === "menu") throw new GoTo(null);
    if (nav?.apply != null) return applyFlow(list[nav.apply]);
    if (nav === "apply") return applyFlow(list[i]);
    if (nav === "next") i++;
  }

  for (const c of ui.panel.querySelectorAll(".scheme")) c.classList.remove("current");
  for (;;) {
    const v = await ask({
      key: "schemesDone",
      options: [{ label: t("repeat"), value: "repeat" }, { label: t("home"), value: "menu" }],
      reveal: true,
      globals: false,
      parse: (s) => {
        if (P.isApply(s)) {
          const n = P.parseNumber(s);
          return n >= 1 && n <= list.length ? { apply: n - 1 } : "apply";
        }
        return P.isRepeat(s) ? "repeat" : P.isMenu(s) ? "menu" : null;
      },
    });
    if (v === "menu") throw new GoTo(null);
    if (v?.apply != null) return applyFlow(list[v.apply]);
    if (v === "apply") {
      const n = await ask({ key: "whichScheme", parse: (s) => { const x = P.parseNumber(s); return x >= 1 && x <= list.length ? x : null; } });
      return applyFlow(list[n - 1]);
    }
    for (let i = 0; i < list.length; i++) await readScheme(i);
  }
}

// ---------------------------------------------------------------- apply guide

async function applyFlow(s) {
  const [nameLocal, nameEn] = both(s.name);
  const keys = docsFor(s, person);
  const items = keys.map((k) =>
    h("li", { "data-doc": k }, h("span", { class: "state-ico" }, "·"), h("span", {}, pick(db.documents[k]), h("span", { class: "where" }))));
  setPanel(
    h("article", { class: "card" }, h("h3", {}, `${t("apply")}: ${nameLocal}`), h("p", { class: "meta" }, t("documents")), h("ul", { class: "checklist" }, items)));
  $("#panel .card")?.scrollIntoView({ behavior: "smooth", block: "start" });
  await say("applyStart", { scheme: nameLocal }, { scheme: nameEn });

  const missing = [];
  for (const [i, k] of keys.entries()) {
    const li = items[i];
    li.classList.add("asking");
    const [docLocal, docEn] = both(db.documents[k]);
    const has = await ask({ key: "docAsk", vars: { doc: docLocal }, enVars: { doc: docEn }, options: yesNo(t("have"), t("dontHave")), parse: P.parseYesNo });
    li.classList.remove("asking");
    li.classList.add(has ? "have" : "missing");
    li.querySelector(".state-ico").textContent = has ? "✓" : "!";
    if (!has) {
      missing.push(k);
      li.querySelector(".where").textContent = `→ ${pick(db.documents[k].where)}`;
    }
  }

  if (missing.length) {
    await say("docsMissing", { n: missing.length });
    for (const k of missing) {
      const d = db.documents[k];
      await sayText(t("docWhere", { doc: pick(d), where: pick(d.where) }), t("docWhere", { doc: d.en, where: d.where.en }, "en"));
    }
  } else {
    await say("docsAllReady");
  }

  const centre = nearestCentre(person.state, person.district);
  addPanel(h("article", { class: "card" }, h("p", { class: "meta" }, `📍 ${t("goTo")}`), h("h3", {}, pick(centre))));
  await say("goCentre", { centre: pick(centre) }, { centre: centre.en });

  const ref = makeRef(person.state === "OTHER" ? "IN" : person.state || "IN");
  saveApp({ scheme: s.id, ref, at: Date.now() });
  const rc = refCard(ref);
  addPanel(rc);
  rc.scrollIntoView({ behavior: "smooth", block: "center" });
  await say("appRef", { ref: spokenRef(ref) });
  return waitMenu(() => say("appRef", { ref: spokenRef(ref) }), "afterApply");
}

// ---------------------------------------------------------------- security helpers

/** Demo OTP check (a real build sends the OTP by SMS). Three wrong tries end the flow. */
async function verifyOtp(key = "secureOtp") {
  addPanel(h("article", { class: "card otp-card" },
    h("div", { class: "otp-label" }, `🔒 ${t("demoOtp")}`),
    h("div", { class: "otp-code" }, DEMO_OTP)));
  for (let tries = 0; tries < 3; tries++) {
    const otp = await ask({ key: tries ? "otpWrong" : key, parse: P.parseOtp });
    if (otp === DEMO_OTP) {
      ui.panel.querySelector(".otp-card")?.remove();
      await say("otpOk");
      return true;
    }
  }
  await say("otpLocked");
  throw new GoTo(null);
}

// Limit death reports per device: at most 2 in 24 hours (stops mass false reports from one phone).
const REPORTS_KEY = "adhikar-vani.deathReports";
function recentReports() {
  try {
    const day = Date.now() - 24 * 60 * 60 * 1000;
    return JSON.parse(localStorage.getItem(REPORTS_KEY) || "[]").filter((at) => at > day);
  } catch {
    return [];
  }
}
function recordReport() {
  try {
    localStorage.setItem(REPORTS_KEY, JSON.stringify([...recentReports(), Date.now()]));
  } catch {}
}

// ---------------------------------------------------------------- status

async function statusFlow() {
  const apps = loadApps();
  if (!apps.length) {
    setPanel();
    if (await askYesNo("statusNone")) throw new GoTo("schemes");
    throw new GoTo(null);
  }
  // Status is personal: verify the caller first, unless Aadhaar was verified in this session.
  if (!person?.verified) {
    setPanel();
    await verifyOtp("secureOtp");
  }
  const app = apps[0];
  const s = db.schemes.find((x) => x.id === app.scheme);
  const [nameLocal, nameEn] = both(s?.name || { en: app.scheme });
  // Demo timeline: "under review" two minutes after submitting.
  const review = Date.now() - app.at > 2 * 60 * 1000;
  setPanel(
    h("article", { class: "card" },
      h("h3", {}, nameLocal),
      h("p", { class: "meta mono" }, `${t("reference")}: ${app.ref}`),
      h("ol", { class: "timeline" },
        h("li", { class: "done" }, h("span", { class: "dot" }, "✓"), h("b", {}, t("stSubmitted")), h("span", { class: "meta" }, new Date(app.at).toLocaleDateString("en-IN"))),
        h("li", { class: review ? "now" : "" }, h("span", { class: "dot" }, review ? "…" : ""), h("b", {}, t("stReview"))),
        h("li", {}, h("span", { class: "dot" }), h("b", {}, t("stApproved"))))));
  const stKey = review ? "stReviewSpoken" : "stSubmittedSpoken";
  const read = () => say("statusRead", { scheme: nameLocal, ref: spokenRef(app.ref), status: t(stKey) }, { scheme: nameEn, ref: spokenRef(app.ref), status: t(stKey, {}, "en") });
  await read();
  if (s?.pension || (person?.age ?? 0) >= 60) {
    if (await askYesNo("pensionReminder")) await faceScanGuide();
  }
  return waitMenu(read);
}

// ---------------------------------------------------------------- life certificate

async function faceScanGuide() {
  const keys = ["face1", "face2", "face3", "face4"];
  const lis = keys.map((k, i) => h("li", {}, h("span", { class: "n" }, String(i + 1)), h("span", {}, t(k).replace(/^[^.।]+[.।]\s*/, ""))));
  setPanel(h("article", { class: "card" }, h("h3", {}, "🙂 Jeevan Pramaan"), h("ol", { class: "steps-list" }, lis)));
  for (const [i, k] of keys.entries()) {
    lis.forEach((li) => li.classList.remove("active"));
    lis[i].classList.add("active");
    await say(k);
  }
  lis.forEach((li) => li.classList.remove("active"));
}

async function lifeFlow() {
  setPanel();
  const run = async () => {
    await say("lifeIntro");
    if (await askYesNo("lifeAskPhone")) {
      await faceScanGuide();
    } else if (await askYesNo("lifeNoPhone")) {
      const ref = makeRef("LC");
      addPanel(refCard(ref));
      await say("doorstepDone", { ref: spokenRef(ref) });
    }
    await say("lifeState");
  };
  await run();
  return waitMenu(run);
}

// ---------------------------------------------------------------- death reporting

const SPOUSE_WORDS = ["wife", "husband", "spouse", "patni", "pati", "భార్య", "భర్త", "पत्नी", "पति", "घरवाली", "घरवाला"];

async function deathFlow() {
  setPanel(h("article", { class: "card" },
    h("h3", {}, `🕯️ ${t("optDeath")}`),
    h("ul", { class: "checklist" }, ["deathCertDoc", "pensionIdDoc", "theirAadhaarDoc"].map((k) => h("li", {}, h("span", { class: "state-ico" }, "·"), t(k))))));
  if (recentReports().length >= 2) {
    await say("deathLimit");
    return waitMenu();
  }
  await say("deathIntro");
  await say("deathDocs");
  const free = (s) => (s && s.trim().length >= 2 ? s.trim() : null);
  for (;;) {
    const name = await ask({ key: "deathName", parse: free, confirmLabel: (v) => ({ text: v, en: v }), confirm: "always" });
    const relation = await ask({ key: "deathRelation", parse: free });
    const when = await ask({ key: "deathWhen", parse: free });
    if (!(await askYesNo("deathConfirm", { name, when, relation }))) {
      await say("deathCancelled");
      continue;
    }
    // Certificate number: read back so a misheard digit is caught.
    const cert = await ask({
      key: "deathCertAsk",
      options: [{ label: t("no"), value: "none" }],
      parse: (x) => {
        const d = P.digitsFrom(x);
        if (d.length >= 4) return x.replace(/[^\p{L}\p{N}/ -]/gu, "").trim();
        return P.parseYesNo(x) === false ? "none" : null;
      },
      confirmLabel: (v) => {
        if (v === "none") return null;
        const spoken = v.replace(/\s+/g, "").split("").join(" ");
        return { text: spoken, en: spoken };
      },
      confirm: "always",
    });
    // The person reporting must verify their own mobile: no anonymous reports.
    await verifyOtp("reporterOtp");
    recordReport();

    const ref = makeRef("DR");
    const hasCert = cert !== "none";
    const step = (cls, dot, key, extra) => h("li", { class: cls }, h("span", { class: "dot" }, dot), h("b", {}, t(key)), extra ? h("span", { class: "meta" }, extra) : null);
    const rc = refCard(ref, `${t("optDeath")} · ${name}`);
    const sg = h("article", { class: "card" },
      h("h3", {}, `🛡️ ${t("sgTitle")}`),
      h("ol", { class: "timeline" },
        step("done", "✓", "sgReported", ref),
        hasCert ? step("now", "…", "sgCert", cert) : step("now", "!", "sgCertWaiting"),
        step("", "", "sgSms"),
        step("", "", "sgObjection"),
        step("", "", "sgStopped")));
    addPanel(rc, sg);
    rc.scrollIntoView({ behavior: "smooth", block: "center" });
    const done = async () => {
      await say("deathDone", { ref: spokenRef(ref) });
      await say("deathSafeguard");
      if (!hasCert) await say("deathNoCert");
      if (P.matchesAny(relation, SPOUSE_WORDS)) await say("deathSpouse");
    };
    await done();
    return waitMenu(done);
  }
}

const FLOWS = { schemes: schemesFlow, status: statusFlow, life: lifeFlow, death: deathFlow };

// ================================================================ offline + install

function goOffline() {
  offline = true;
  stopListening();
  showBanner(`${t("offlineMode")} ${t("offlineVoiceTip")}`);
  ui.form.hidden = false; // free-text answers (names, dates) need the keyboard offline
  setState("idle");
  if (pending) resolveInput({ cmd: "refresh" });
}

function goOnline() {
  if (!offline) return;
  offline = false;
  showBanner(t("backOnline"));
  autoListen = true;
  setState("idle");
  if (pending) startListening();
}

window.addEventListener("offline", goOffline);
window.addEventListener("online", goOnline);

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("sw.js");
      const reg = await navigator.serviceWorker.ready;
      // Save the fonts already loaded on this first visit, so Telugu and Hindi text looks right offline.
      const fonts = performance.getEntriesByType("resource").map((e) => e.name).filter((u) => u.includes("fonts.g"));
      reg.active?.postMessage({ type: "cache-urls", urls: fonts });
    } catch {}
  });
}

let installPrompt = null;
const installBtn = $("#install-btn");
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
  installBtn.hidden = false;
});
installBtn?.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice.catch(() => {});
  installPrompt = null;
  installBtn.hidden = true;
});

// ================================================================ start

async function loadDb() {
  const res = await fetch("data/schemes.json");
  const data = await res.json();
  const problems = validateDb(data);
  if (problems.length) console.warn("Scheme data problems:", problems);
  return data;
}

async function startApp(chosen) {
  document.body.dataset.view = "app";
  ui.landing.hidden = true;
  ui.app.hidden = false;
  ui.dock.hidden = false;
  ui.homeBtn.hidden = false;
  window.scrollTo(0, 0);
  setState("idle");
  db = db || (await loadDb());
  if (!canListen) showBanner(STRINGS.noRecognition.en);
  if (offline) goOffline();
  const l = chosen || (await chooseLanguage());
  applyLanguage(l);
  if (offline) goOffline(); // repeat the offline notice in the chosen language
  await say("welcome");
  await say("freeWarning");
  let next = null;
  for (;;) {
    try {
      const flow = next || (await menu());
      next = null;
      await FLOWS[flow]();
    } catch (e) {
      if (e instanceof GoTo) next = e.flow;
      else {
        console.error(e);
        await say("notCaught");
      }
    }
  }
}

// A tap is needed before the browser allows sound and the microphone.
for (const tile of document.querySelectorAll(".lang-tile")) {
  tile.addEventListener("click", () => startApp(tile.dataset.lang));
}
$("#start-voice").addEventListener("click", () => startApp(null));
ui.banner.addEventListener("click", () => (ui.banner.hidden = true));
