// Thin wrapper around the browser's Web Speech API:
// speechSynthesis for talking, SpeechRecognition for listening.

const Recognition = typeof window !== "undefined" ? window.SpeechRecognition || window.webkitSpeechRecognition : null;

export const canListen = !!Recognition;
export const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;
// ?mute skips speech output (used by automated tests and silent demos).
const MUTE = typeof location !== "undefined" && new URLSearchParams(location.search).has("mute");

let voices = [];
function loadVoices() {
  if (!canSpeak) return;
  voices = window.speechSynthesis.getVoices();
}
if (canSpeak) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

/** Best installed voice for a BCP-47 tag like "te-IN", or null. */
export function voiceFor(lang) {
  loadVoices();
  const base = lang.split("-")[0];
  return (
    voices.find((v) => v.lang === lang && /google/i.test(v.name)) ||
    voices.find((v) => v.lang === lang) ||
    voices.find((v) => v.lang.replace("_", "-").startsWith(base)) ||
    null
  );
}

export function hasVoice(lang) {
  return !!voiceFor(lang);
}

// Chrome cuts off long utterances (~15 s), so speak sentence by sentence.
function chunks(text) {
  return text
    .split(/(?<=[.!?।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

let speakToken = 0;

/** Speak text and resolve when finished (or stopped). */
export function speak(text, lang, { rate = 0.92 } = {}) {
  if (!canSpeak || !text || MUTE) return Promise.resolve();
  const token = ++speakToken;
  window.speechSynthesis.cancel();
  const voice = voiceFor(lang);
  const parts = chunks(text);
  return new Promise((resolve) => {
    let i = 0;
    const next = () => {
      if (token !== speakToken || i >= parts.length) return resolve();
      const u = new SpeechSynthesisUtterance(parts[i++]);
      u.lang = lang;
      if (voice) u.voice = voice;
      u.rate = rate;
      // Safety net: some browsers never fire onend.
      const guard = setTimeout(next, 1500 + parts[i - 1].length * 120);
      u.onend = u.onerror = () => {
        clearTimeout(guard);
        next();
      };
      window.speechSynthesis.speak(u);
    };
    next();
  });
}

export function stopSpeaking() {
  speakToken++;
  if (canSpeak) window.speechSynthesis.cancel();
}

let active = null;

/**
 * Listen once. Resolves to { text, alternatives, confidence } or
 * { error: 'no-speech' | 'not-allowed' | ... }. Call stopListening() to abort.
 */
export function listen(lang, { timeoutMs = 8000, onInterim } = {}) {
  if (!Recognition) return Promise.resolve({ error: "unsupported" });
  stopListening();
  return new Promise((resolve) => {
    const rec = new Recognition();
    active = rec;
    rec.lang = lang;
    rec.interimResults = !!onInterim;
    rec.maxAlternatives = 3;
    rec.continuous = false;
    let done = false;
    let lastInterim = "";
    const finish = (r) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (active === rec) active = null;
      resolve(r);
    };
    let timer = setTimeout(() => {
      try { rec.stop(); } catch {}
      finish(lastInterim ? { text: lastInterim, alternatives: [lastInterim], confidence: 0.5 } : { error: "no-speech" });
    }, timeoutMs);
    rec.onresult = (e) => {
      const res = e.results[e.results.length - 1];
      if (!res.isFinal) {
        // Live caption while the person is still speaking; give them more time.
        clearTimeout(timer);
        timer = setTimeout(() => { try { rec.stop(); } catch {} }, timeoutMs);
        lastInterim = Array.from(e.results).map((r) => r[0].transcript).join(" ");
        onInterim?.(lastInterim);
        return;
      }
      const alternatives = Array.from(res).map((a) => a.transcript);
      finish({ text: res[0].transcript, alternatives, confidence: res[0].confidence ?? 1 });
    };
    rec.onerror = (e) => finish({ error: e.error || "error" });
    // If the recogniser stops before a final result, keep what we already heard.
    rec.onend = () => finish(lastInterim ? { text: lastInterim, alternatives: [lastInterim], confidence: 0.5 } : { error: "no-speech" });
    try {
      rec.start();
    } catch (err) {
      finish({ error: "start-failed" });
    }
  });
}

export function stopListening() {
  if (active) {
    const a = active;
    active = null;
    try { a.abort(); } catch {}
  }
}

/** Stop listening but keep what was said so far (the "tap to stop" mic). */
export function finishListening() {
  if (active) {
    try { active.stop(); } catch {}
  }
}

export function isListening() {
  return !!active;
}
