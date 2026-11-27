import { STRINGS, SPEECH_LANG, setLang, t, pick } from "./i18n.js";
import { findSchemes, documentChecklist, DOCUMENTS, DATA_AS_OF } from "./schemes.js";
import {
  parseYesNo, parseAge, parseNumber, parseChoice, parseDisability, isRepeat, isMenu, matchesAny,
  LANGUAGE_OPTIONS, MENU_OPTIONS, GENDER_OPTIONS, WORK_OPTIONS, RATION_OPTIONS, STATE_OPTIONS,
} from "./parse.js";
import { speak, stopSpeaking, listen, stopListening, canListen, canSpeak, hasVoice } from "./voice.js";

const $ = (s) => document.querySelector(s);
const ui = {
  start: $("#start"),
  startBtn: $("#start-btn"),
  convo: $("#convo"),
  log: $("#log"),
  status: $("#status"),
  options: $("#options"),
  mic: $("#mic"),
  form: $("#type-form"),
  input: $("#type-input"),
  sendBtn: $("#type-send"),
  banner: $("#banner"),
  langChip: $("#lang-chip"),
  disclaimer: $("#disclaimer"),
};

let lang = "en";
let micBlocked = !canListen;
let pending = null; // resolver for the current input wait

class GoMenu extends Error {}

// ---------------------------------------------------------------- rendering

function setStatus(kind) {
  ui.status.dataset.kind = kind;
  ui.status.textContent = kind === "listening" ? t("listening") : kind === "speaking" ? t("speaking") : micBlocked ? "" : t("tapMic");
  ui.mic.classList.toggle("live", kind === "listening");
}

function addBubble(who, text, sub) {
  const b = document.createElement("div");
  b.className = `bubble ${who}`;
  const main = document.createElement("p");
  main.textContent = text;
  b.appendChild(main);
  if (sub && sub !== text) {
    const s = document.createElement("p");
    s.className = "sub";
    s.textContent = sub;
    b.appendChild(s);
  }
  ui.log.appendChild(b);
  b.scrollIntoView({ behavior: "smooth", block: "end" });
  return b;
}

function addBlock(el) {
  ui.log.appendChild(el);
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Show a line (with English subtitle for judges / helpers) and speak it. */
async function sayText(text, enText) {
  addBubble("bot", text, lang === "en" ? null : enText);
  setStatus("speaking");
  await speak(text, SPEECH_LANG[lang]);
  setStatus("idle");
}

function say(key, vars) {
  return sayText(t(key, vars), t(key, vars, "en"));
}

function showBanner(text) {
  ui.banner.textContent = text;
  ui.banner.hidden = false;
}

function renderOptions(options) {
  ui.options.innerHTML = "";
  for (const o of options) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.textContent = o.label;
    btn.addEventListener("click", () => resolveInput({ tap: o.value, label: o.label }));
    ui.options.appendChild(btn);
  }
}

// ---------------------------------------------------------------- input

function resolveInput(r) {
  if (!pending) return;
  const p = pending;
  pending = null;
  stopListening();
  stopSpeaking();
  p(r);
}

function startListening() {
  if (micBlocked || !pending) return;
  setStatus("listening");
  listen(SPEECH_LANG[lang]).then((r) => {
    if (r.error === "aborted") return;
    setStatus("idle");
    resolveInput(r);
  });
}

/** Wait for one answer: voice (auto-started), a tapped option, or typed text. */
function waitForInput(options = [], auto = true) {
  renderOptions(options);
  return new Promise((resolve) => {
    pending = resolve;
    if (auto) startListening();
    else setStatus("idle");
  }).finally(() => renderOptions([]));
}

ui.mic.addEventListener("click", () => {
  stopSpeaking();
  if (micBlocked) {
    micBlocked = !canListen;
    if (micBlocked) return;
  }
  startListening();
});

ui.form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = ui.input.value.trim();
  if (!text) return;
  ui.input.value = "";
  resolveInput({ text, alternatives: [text], confidence: 1, typed: true });
});

/**
 * Ask a question and keep trying until we get a usable answer.
 *  key / vars    – what to say
 *  options       – tappable answers [{label, value}]
 *  parse(text)   – returns the value, or null if not understood
 *  confirmLabel  – if given, read the value back ("I heard 72 years, right?")
 *  confirm       – 'always' | 'low' (only when the recogniser was unsure) | 'never'
 */
async function ask({ key, vars, text, enText, options = [], parse, confirmLabel, confirm = "low", globals = true }) {
  const prompt = () => (key ? say(key, vars) : sayText(text, enText));
  await prompt();
  let fails = 0;
  for (;;) {
    // After repeated silence, stop nagging: wait for the mic button, a tap or typing.
    const r = await waitForInput(options, fails < 3);

    if (r.tap !== undefined) {
      addBubble("user", r.label);
      return r.tap;
    }

    if (r.error) {
      if (r.error === "not-allowed" || r.error === "service-not-allowed" || r.error === "unsupported" || r.error === "audio-capture") {
        micBlocked = true;
        if (r.error !== "unsupported") showBanner(t("noRecognition"));
        setStatus("idle");
        continue; // wait for tap / typing
      }
      fails++;
      await say(fails >= 3 ? "tapHint" : "noSpeech");
      if (fails === 2) await say("tapHint");
      if (fails < 3) await prompt();
      continue;
    }

    addBubble("user", r.text);
    if (globals && isRepeat(r.text)) {
      await prompt();
      continue;
    }
    if (globals && isMenu(r.text)) throw new GoMenu();

    let value = null;
    for (const alt of r.alternatives?.length ? r.alternatives : [r.text]) {
      value = parse(alt);
      if (value != null) break;
    }
    if (value == null) {
      fails++;
      await say("notCaught");
      if (fails >= 2) await say("tapHint");
      await prompt();
      continue;
    }

    const unsure = !r.typed && r.confidence > 0 && r.confidence < 0.6;
    if (confirmLabel && (confirm === "always" || (confirm === "low" && unsure))) {
      const ok = await askYesNo("confirm", { value: confirmLabel(value) }, { value: confirmLabel(value, "en") });
      if (!ok) {
        await say("askAgain");
        await prompt();
        continue;
      }
    }
    return value;
  }
}

function yesNoOptions() {
  return [
    { label: t("yes"), value: true },
    { label: t("no"), value: false },
  ];
}

function askYesNo(key, vars, enVars) {
  return ask({
    text: t(key, vars),
    enText: t(key, enVars ?? vars, "en"),
    options: yesNoOptions(),
    parse: parseYesNo,
    confirm: "never",
  });
}

// ---------------------------------------------------------------- flows

async function chooseLanguage() {
  const order = ["en", "te", "hi"];
  ui.convo.hidden = false;
  for (const l of order) {
    addBubble("bot", STRINGS.chooseLang[l]);
    setStatus("speaking");
    await speak(STRINGS.chooseLang[l], SPEECH_LANG[l]);
  }
  setStatus("idle");
  const options = [
    { label: "తెలుగు", value: "te" },
    { label: "हिंदी", value: "hi" },
    { label: "English", value: "en" },
  ];
  // Listen with the Indian-English recogniser: it handles "Telugu" / "Hindi" said in any accent.
  for (let fails = 0; ; fails++) {
    renderOptions(options);
    const r = await new Promise((resolve) => {
      pending = resolve;
      if (!micBlocked) {
        setStatus("listening");
        listen("en-IN").then((x) => {
          if (x.error === "aborted") return;
          setStatus("idle");
          resolveInput(x);
        });
      }
    });
    renderOptions([]);
    if (r.tap) {
      addBubble("user", r.label);
      return r.tap;
    }
    if (r.error && ["not-allowed", "service-not-allowed", "audio-capture"].includes(r.error)) {
      micBlocked = true;
      showBanner(t("noRecognition", {}, "en"));
      continue;
    }
    if (r.text) {
      addBubble("user", r.text);
      const v = (r.alternatives || [r.text]).map((a) => parseChoice(a, LANGUAGE_OPTIONS)).find(Boolean);
      if (v) return v;
    }
    const retry = STRINGS.chooseLang.en;
    addBubble("bot", retry);
    await speak(retry, "en-IN");
  }
}

function applyLanguage(l) {
  lang = l;
  setLang(l);
  document.documentElement.lang = l;
  ui.langChip.textContent = { te: "తెలుగు", hi: "हिंदी", en: "English" }[l];
  ui.langChip.hidden = false;
  ui.input.placeholder = t("typeInstead");
  ui.sendBtn.textContent = t("send");
  ui.mic.setAttribute("aria-label", t("tapMic"));
  ui.disclaimer.textContent = t("disclaimer", { asOf: DATA_AS_OF });
  if (canSpeak && !hasVoice(SPEECH_LANG[l]) && l !== "en") showBanner(t("noVoice"));
  if (!canListen) showBanner(t("noRecognition"));
}

async function menu() {
  return ask({
    key: "menu",
    options: [
      { label: t("optSchemes"), value: "schemes" },
      { label: t("optLife"), value: "life" },
      { label: t("optDeath"), value: "death" },
    ],
    parse: (s) => parseChoice(s, MENU_OPTIONS),
    globals: false,
  });
}

const stateLabel = (v, l = lang) => t({ TS: "stateTS", AP: "stateAP", OTHER: "stateOther" }[v], {}, l);

async function schemesFlow() {
  const agreed = await askYesNo("consent");
  await say(agreed ? "aadhaarSim" : "noConsent");

  const state = await ask({
    key: "qState",
    options: ["TS", "AP", "OTHER"].map((v) => ({ label: stateLabel(v), value: v })),
    parse: (s) => parseChoice(s, STATE_OPTIONS),
    confirmLabel: stateLabel,
    confirm: "always",
  });

  const age = await ask({
    key: "qAge",
    parse: parseAge,
    confirmLabel: (n, l = lang) => t("ageValue", { n }, l),
    confirm: "always",
  });

  const gender = await ask({
    key: "qGender",
    options: [
      { label: t("woman"), value: "f" },
      { label: t("man"), value: "m" },
      { label: t("otherGender"), value: "o" },
    ],
    parse: (s) => parseChoice(s, GENDER_OPTIONS),
  });

  const widowed = await ask({ key: "qWidowed", options: yesNoOptions(), parse: parseYesNo });

  let disability = await ask({
    key: "qDisability",
    options: [
      { label: t("noDisability"), value: 0 },
      { label: t("dis40"), value: 40 },
      { label: t("dis80"), value: 80 },
    ],
    parse: parseDisability,
  });
  if (disability === -1) {
    disability = await ask({
      key: "qDisabilityPct",
      options: [
        { label: t("dis40"), value: 40 },
        { label: t("dis80"), value: 80 },
      ],
      parse: (s) => {
        const n = parseNumber(s);
        return n != null && n > 0 && n <= 100 ? n : null;
      },
      confirmLabel: (n, l = lang) => t("pctValue", { n }, l),
      confirm: "always",
    });
  }

  const work = await ask({
    key: "qWork",
    options: [
      { label: t("farmer"), value: "farmer" },
      { label: t("worker"), value: "worker" },
      { label: t("otherWork"), value: "other" },
    ],
    parse: (s) => parseChoice(s, WORK_OPTIONS),
  });

  const ration = await ask({
    key: "qRation",
    options: [
      { label: t("rationBpl"), value: "bpl" },
      { label: t("rationAay"), value: "aay" },
      { label: t("rationApl"), value: "apl" },
      { label: t("rationNone"), value: "none" },
    ],
    parse: (s) => parseChoice(s, RATION_OPTIONS),
  });

  const profile = { state, age, gender, widowed, disability, work, ration };
  const schemes = findSchemes(profile);
  const docs = documentChecklist(schemes, profile);
  renderResults(schemes, docs);
  const speakResults = async () => {
    if (!schemes.length) return say("resultsNone");
    await say("resultsIntro", { n: schemes.length });
    for (const [i, s] of schemes.entries()) {
      await sayText(
        `${t("schemeLine", { i: i + 1, name: pick(s.name), benefit: pick(s.benefit) })} ${t("whereLine", { where: pick(s.where) })}`,
        `${t("schemeLine", { i: i + 1, name: s.name.en, benefit: s.benefit.en }, "en")} ${t("whereLine", { where: s.where.en }, "en")}`
      );
    }
    await say("docsIntro", { list: docs.map((d) => pick(DOCUMENTS[d])).join(", ") });
  };
  await speakResults();
  await afterward(speakResults);
}

function renderResults(schemes, docs) {
  const wrap = document.createElement("section");
  wrap.className = "results";
  if (schemes.length) {
    const h = document.createElement("h2");
    h.textContent = `${t("mayBeEligible")} (${schemes.length})`;
    wrap.appendChild(h);
  }
  for (const s of schemes) {
    const card = document.createElement("article");
    card.className = `scheme ${s.level}`;
    const src = /^https?:/.test(s.source)
      ? `<a href="${s.source}" target="_blank" rel="noopener">${s.source.replace(/^https?:\/\//, "")}</a>`
      : escapeHtml(s.source);
    card.innerHTML = `
      <span class="tag">${escapeHtml(t(s.level === "state" ? "stateScheme" : "centralScheme"))}</span>
      <h3>${escapeHtml(pick(s.name))}</h3>
      ${lang !== "en" ? `<p class="sub">${escapeHtml(s.name.en)}</p>` : ""}
      <p>${escapeHtml(pick(s.benefit))}</p>
      <p class="where">📍 ${escapeHtml(pick(s.where))}</p>
      <p class="src">${escapeHtml(t("source"))}: ${src}</p>`;
    wrap.appendChild(card);
  }
  if (docs.length) {
    const d = document.createElement("article");
    d.className = "docs";
    d.innerHTML = `<h3>📄 ${escapeHtml(t("documents"))}</h3><ul>${docs
      .map((k) => `<li><label><input type="checkbox"> ${escapeHtml(pick(DOCUMENTS[k]))}</label></li>`)
      .join("")}</ul>`;
    wrap.appendChild(d);
  }
  addBlock(wrap);
}

async function afterward(replay) {
  for (;;) {
    const choice = await ask({
      key: "afterResults",
      options: [
        { label: t("repeat"), value: "repeat" },
        { label: t("menuBtn"), value: "menu" },
      ],
      parse: (s) => (isRepeat(s) ? "repeat" : isMenu(s) ? "menu" : null),
      globals: false,
    });
    if (choice === "menu") return;
    await replay();
  }
}

async function lifeFlow() {
  let doorstepRef = null;
  const run = async (interactive) => {
    await say("lifeIntro");
    const phone = interactive ? await askYesNo("lifeAskPhone") : run.phone;
    run.phone = phone;
    if (phone) {
      await say("lifePhoneSteps");
    } else {
      await say("lifeNoPhone");
      if (interactive) {
        if (await askYesNo("lifeAskDoorstep")) {
          doorstepRef = makeRef("LC");
          await say("lifeDoorstepDone", { ref: spaced(doorstepRef) });
        }
      } else if (doorstepRef) {
        await say("lifeDoorstepDone", { ref: spaced(doorstepRef) });
      }
    }
    await say("lifeState");
  };
  await run(true);
  await afterward(() => run(false));
}

const SPOUSE_WORDS = ["wife", "husband", "spouse", "bharya", "bharta", "patni", "pati", "భార్య", "భర్త", "पत्नी", "पति", "घरवाली", "घरवाला"];

async function deathFlow() {
  await say("deathIntro");
  for (;;) {
    const freeText = (s) => (s && s.trim().length >= 2 ? s.trim() : null);
    const name = await ask({ key: "deathName", parse: freeText, confirmLabel: (v) => v, confirm: "always" });
    const relation = await ask({ key: "deathRelation", parse: freeText });
    const when = await ask({ key: "deathWhen", parse: freeText });
    const ok = await askYesNo("deathConfirm", { name, when, relation });
    if (!ok) {
      await say("deathCancelled");
      continue;
    }
    const ref = makeRef("DR");
    const card = document.createElement("article");
    card.className = "docs";
    card.innerHTML = `<h3>🕯️ ${escapeHtml(t("optDeath"))}</h3>
      <ul><li>${escapeHtml(name)}</li><li>${escapeHtml(relation)}</li><li>${escapeHtml(when)}</li><li><strong>${ref}</strong> (demo)</li></ul>`;
    addBlock(card);
    const isSpouse = matchesAny(relation, SPOUSE_WORDS);
    const speakDone = async () => {
      await say("deathDone", { ref: spaced(ref) });
      if (isSpouse) await say("deathSpouse");
    };
    await speakDone();
    await afterward(speakDone);
    return;
  }
}

// ---------------------------------------------------------------- helpers

function makeRef(prefix) {
  return `AV-${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
}
// Read reference numbers digit by digit.
function spaced(ref) {
  return ref.replace(/-/g, " ").replace(/(\d)/g, "$1 ").trim();
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

// ---------------------------------------------------------------- main

async function main() {
  ui.start.hidden = true;
  if (!canListen) showBanner(STRINGS.noRecognition.en);
  const l = await chooseLanguage();
  applyLanguage(l);
  await say("welcome");
  for (;;) {
    try {
      const choice = await menu();
      if (choice === "schemes") await schemesFlow();
      else if (choice === "life") await lifeFlow();
      else if (choice === "death") await deathFlow();
    } catch (e) {
      if (!(e instanceof GoMenu)) {
        console.error(e);
        await say("notCaught");
      }
    }
  }
}

// A tap is required before the browser allows audio and microphone.
ui.startBtn.addEventListener("click", () => {
  main();
});
