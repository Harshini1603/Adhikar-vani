# Adhikar Vani · అధికార్ వాణి · अधिकार वाणी

**The voice of your rights.** A voice-first helper that tells elderly, widowed, disabled and low-income people, in **Telugu, Hindi or English**, which government welfare schemes they may be eligible for and exactly which documents to bring, so they only have to visit the office once.

Built by **Team Falcons** (Allenki Harshini, Saimanikanta, Shruthi) for *India Runs on Voice*, the Build for Bharat hackathon by Scaler × Wispr Flow.

---

## The problem

Millions of people in Indian villages and small towns miss schemes they are entitled to. Every state has its own rules, forms need reading and typing, and offices are in town. People lose a day's wages travelling, often several times because a document was missing, or they pay a middleman.

- About **6 crore** seniors aged 70+ are eligible for free health cover of ₹5 lakh a year under Ayushman Vay Vandana, but only about **96 lakh** had enrolled by early 2026.
- At the same time, pensions keep reaching people who have died. Bihar found over **2 lakh** deceased people on its old-age pension list, and Karnataka saved about **₹600 crore a year** by removing 5 lakh dead pensioners.

## What Adhikar Vani does

Everything works by **speaking**. Tapping and typing are only fallbacks.

| Flow | What happens |
|---|---|
| 🧾 **Check my schemes** | Consent → state (read back to confirm) → **six spoken questions** (age, gender, widowed, disability, work, ration card) → the central and state schemes you *may* be eligible for, where to apply, and one de-duplicated document checklist, all read aloud. |
| 🙋 **Life certificate** | Explains the yearly proof-of-life rule and guides the person through Jeevan Pramaan face authentication from home. Without a smartphone, it offers a postman doorstep request (simulated). |
| 🕯️ **Report a death** | The family says the pensioner's name, their relation and when the death happened. They get a reference number, and the pension can stop correctly. If the caller was the spouse, it points them to widow or family pension. |

### Built for how people actually speak

- **Three languages**, including Telugu and Hindi script, Telugu and Devanagari digits, and number words (*"డెబ్బై రెండు"*, *"सत्तर"*, *"seventy two"*).
- **Mixed speech**: "అవునండి", "haan ji", "ok correct", "నేను రైతుని" are all understood.
- **Misheard answers are caught.** Important answers (state, age) are read back with *"I heard 62 years, is that right?"*, and a "no" re-asks the question. Answers the recogniser is unsure about are confirmed too. The top 3 recognition alternatives are tried before giving up.
- **Repeat / menu** voice commands at any time ("మళ్ళీ", "दोबारा", "menu").
- Silence and noise get a gentle re-prompt. After repeated failures it offers big tap buttons instead of nagging.
- Every line has an **English subtitle**, so a helper or official can follow along.

### Schemes covered (v1)

- **Central:** Ayushman Vay Vandana (70+), PM-JAY, NSAP old-age / widow / disability pensions, PM-KISAN, PM Kisan Maandhan, PM Shram Yogi Maandhan, PM Suraksha Bima, NFSA ration card.
- **Telangana:** Aasara pensions, Rajiv Aarogyasri, Rythu Bharosa, Mahalakshmi free bus travel.
- **Andhra Pradesh:** NTR Bharosa pensions, Dr. NTR Vaidya Seva, Annadata Sukhibhava, Stree Shakti free bus travel.

In Telangana and Andhra Pradesh the central NSAP pension share is paid through the state pension, so those central pensions are listed only for other states.

## Run it

It's a static web app with no build step and no server code.

```bash
npm start            # serves on http://localhost:8080 (or: python3 -m http.server 8080)
```

Open it in **Google Chrome** (desktop or Android) and allow the microphone. Speech recognition needs `https` or `localhost`.

- **Telugu voice output**: Chrome on Android includes Telugu and Hindi voices. Some desktop computers have no Telugu voice installed. The app then shows a notice, and all text stays visible on screen.

### Deploy free on GitHub Pages

Repo → **Settings → Pages** → *Source: Deploy from a branch* → `main` / `/ (root)` → Save. The app will be live at `https://harshini1603.github.io/Adhikar-vani/`.

### Tests

```bash
npm test
```

The tests cover the eligibility rules (state-specific cases, age and disability thresholds, no double-counting of central pensions) and the speech parser (yes/no, numbers and choices in Telugu, Hindi, English and mixed speech).

## How it works

```
index.html, css/style.css   – large-text, mobile-first UI with a mic dock
js/voice.js     – Web Speech API: speech synthesis (sentence-chunked) + recognition (3 alternatives)
js/parse.js     – turns spoken Telugu/Hindi/English/mixed text into answers
js/i18n.js      – every spoken line in te / hi / en
js/schemes.js   – scheme catalogue, eligibility rules, document checklist
js/app.js       – the conversation: ask → listen → parse → confirm → retry
tests/          – node:test unit tests
```

## Honest limits of this prototype

- **Aadhaar verification is simulated.** No Aadhaar number is collected. A real version would use UIDAI's official consent-based OTP or face authentication, and would never store Aadhaar data.
- **Doorstep requests and death reports are demo-only.** Reference numbers are generated locally, and nothing is sent to any government system.
- **Answers are not stored.** Everything stays in the browser tab and disappears on reload.
- **Scheme rules are simplified summaries and change often.** Every result says *"you may be eligible"* and asks the person to confirm at the office. Before real use, every rule must be re-checked against the official source linked on each card, and refreshed monthly. Amounts that change frequently are deliberately left out.
- Telugu and Hindi wording should be reviewed by more native speakers.

## Roadmap

1. A phone-call (IVR) version on a toll-free number for people without smartphones, using the same conversation logic.
2. More states, with rules loaded from official sources and refreshed monthly.
3. Real integrations: UIDAI consent-based auth, Jeevan Pramaan, and the state pension and death-registration systems.
4. Pilot in one Telangana district. Targets: 10,000 eligibility checks; 60% of users discover a scheme they were missing; office visits per application fall from 3 to 1; 80% of pensioners file their life certificate on time.

## License

MIT © 2026 Team Falcons
