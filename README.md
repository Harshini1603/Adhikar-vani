<p align="center"><img src="assets/logo.svg" width="72" alt=""></p>

<h1 align="center">Adhikar Vani · అధికార్ వాణి · अधिकार वाणी</h1>
<p align="center"><b>The voice of your rights.</b><br>A voice-first welfare-scheme assistant for Bharat, in Telugu, Hindi and English.</p>

<p align="center">
  <b>Live demo:</b> <a href="https://harshini1603.github.io/Adhikar-vani/">harshini1603.github.io/Adhikar-vani</a> (open in Chrome, allow the microphone)
</p>

Built by **Team Falcons** (Allenki Harshini, Saimanikanta, Shruthi) for **India Runs on Voice**, the Build for Bharat hackathon by Scaler × Wispr Flow.

---

## The problem

Elderly, widowed, disabled and low-income people in villages and small towns miss welfare schemes they are entitled to. Every state runs its own schemes on top of central ones, forms need reading and typing, and offices are in town. To ask one question, people lose a day's wages, often come back several times because a document was missing, or pay a middleman.

- About **6 crore** seniors aged 70+ are eligible for free ₹5 lakh/year health cover (Ayushman Vay Vandana), but fewer than **1 crore** had enrolled by early 2026.
- At the same time, pensions keep reaching people who have died: Bihar found over **2 lakh** deceased people on its pension list, and Karnataka saves about **₹600 crore a year** after removing 5 lakh dead pensioners.

## The solution

**One conversation, in your own language, by voice.** Adhikar Vani asks simple spoken questions, reads every important answer back, and tells you which schemes you *may* be eligible for, what to bring, and where to go, so you make one trip instead of five.

| | Flow | What happens |
|---|---|---|
| 🗣️ | **Language** | Tap తెలుగు / हिंदी / English, or just say it. Everything (speech and text) switches. |
| 🔐 | **Consent + Aadhaar (mock)** | Asks permission first. You speak 12 digits; it reads them back in groups of four. You speak the demo OTP shown on screen, and a demo profile loads (name, age, gender, state). |
| 📍 | **State** | "You live in Telangana, is that right?" Saying *Hyderabad* or *Patna* is understood as the state and confirmed. |
| ❓ | **Six questions** | Age, yearly family income (read back), ration card, work, farm land in acres (read back), widow / disability. A progress bar shows "Question 3 of 6". |
| ✅ | **Results** | Large cards with a green tick. Each scheme is read aloud; say **next**, **repeat** or **I want to apply**. |
| 📝 | **Apply guide** | Asks "Do you have your ration card?" for each document, then says where to get the missing ones, names the nearest centre, and gives a reference number. |
| 📊 | **Status** | "What happened to my pension?" reads back Submitted → Under review → Approved. Pensioners are reminded of the yearly life certificate and offered face-scan guidance. |
| 🙂 | **Life certificate** | Jeevan Pramaan face-scan steps, or a postman doorstep request if there is no smartphone. |
| 🕯️ | **Report a death** | Condolences first. It explains why the pension must stop, lists the documents, records a reference number, and points a spouse to widow/family pension. |
| 🛡️ | **Fraud safeguards** | OTP before reading status, verified death reports with a 7-day objection window, a per-phone report limit, and an anti-scam warning. See [Security](#security-and-fraud-prevention). |
| 📶 | **Works offline** | Installable app ("Add to Home screen"). After one visit it opens and works with no internet: matching, checklists, safeguards and all text. Speech recognition needs internet, so offline it switches to big tap buttons and typing automatically, and voice resumes when the connection returns. |
| ☎️ | **Talk to a human** | Always on screen. Shows the nearest centre and the 14555 health helpline. |

### Built for how Bharat actually speaks

- **Mixed language is normal (code-mixing).** One sentence can mix Telugu, Hindi and English: "నాకు white card ఉంది", "mera age seventy two hai", "naaku land ledu", "నా అప్లికేషన్ స్టేటస్ ఏంటి". It also understands English words that a Telugu or Hindi recogniser writes in Telugu or Devanagari script ("వైట్ కార్డ్", "सिक्सटी थाउजेंड", "వన్ టూ త్రీ"), romanised Tenglish and Hinglish, and spelling variants. If a Telugu or Hindi answer isn't understood, the next try automatically listens in Indian English. 50 real mixed sentences are covered by tests.
- **Numbers by voice** in every form: digits, Telugu/Devanagari digits, and words. *డెబ్బై రెండు* → 72, *ఒకటిన్నర లక్ష* → ₹1,50,000, *डेढ़ लाख*, *ढाई एकड़*, *sixty thousand*, *double five*.
- **Misheard answers are caught.** Aadhaar, age, income and acres are always read back. If you say no, only that one item is asked again. Low-confidence answers are confirmed too, and the top 3 recognition alternatives are tried before giving up.
- **Graceful failure.** "Sorry, I could not hear that clearly." After the first misheard answer, or 8 seconds of silence, large tap buttons appear alongside the mic. If there is silence again, it waits for "Tap the mic to continue".
- **Honest limits.** An off-topic question gets "I don't know this yet. You can tap Talk to a human". The app never guesses: every result says *you may be eligible; please confirm at the centre*.
- **Accessible.** Text is at least 24px, contrast is high, the mic is 84px, there are live captions while you speak, every line has an English subtitle for helpers, and it supports dark mode and reduced motion.

### Coverage (sample data in [`data/schemes.json`](data/schemes.json))

- **Central (10):** Ayushman Vay Vandana, Ayushman Bharat PM-JAY, NSAP old-age / widow / disability pensions, PM-KISAN, PM Kisan Maandhan, PM Shram Yogi Maandhan, PM Suraksha Bima, NFSA ration card.
- **Telangana (4):** Aasara pension, Rajiv Aarogyasri, Rythu Bharosa, Mahalakshmi free bus.
- **Andhra Pradesh (4):** NTR Bharosa pension, Dr. NTR Vaidya Seva, Annadata Sukhibhava, Stree Shakti free bus.
- **Bihar (4):** Vridhjan pension, Laxmibai widow pension, Disability pension, Mahila Rojgar Yojana.
- **Karnataka (4):** Gruha Lakshmi, Shakti free bus, Anna Bhagya, Sandhya Suraksha.

Adding a scheme or a state means **editing one JSON file, with no code change**. Rules are declarative (`minAge`, `maxIncome`, `cards`, `gender`, `widow`, `minDisability`, `minLand`, `anyOf`, …) and are documented inside the file.

## Run it

It's a static site with no build step, no backend and no API keys.

```bash
npm start          # http://localhost:8080   (or: python3 -m http.server 8080)
npm test           # 73 tests: speech parsing (incl. 50 code-mixed sentences), eligibility rules,
                   # and one end-to-end browser flow (runs if Playwright is installed)
```

Use **Google Chrome** (desktop or Android) and allow the microphone. Chrome on Android has the best Telugu voice. Add `?mute` to the URL to turn off speech output, for example for silent testing.

**Deploy (free):** Repo → Settings → Pages → *Deploy from a branch* → `main` / `(root)`.

### Run with Docker

```bash
docker compose up --build
```

Then open **http://localhost:8080**. The image is plain `nginx:1.27-alpine` serving the static files.

**No environment variables, API keys or secrets are needed**, so there is no `.env` file to create.

> **Microphone needs HTTPS or localhost.** Browsers only allow speech recognition on a secure origin. Use **http://localhost:8080** for Docker, or the GitHub Pages **https://** link. Never open it via a LAN IP (for example http://192.168.x.x:8080): the microphone will be blocked there.

## Architecture

```
index.html          landing page + voice app shell (mic dock, Repeat, Talk to a human)
css/style.css       design system: large type, high contrast, light/dark, mobile-first
data/schemes.json   ONE editable file: schemes, rules, documents, where to get them
js/voice.js         Web Speech API: speech synthesis (sentence-chunked) + recognition
                    (te-IN / hi-IN / en-IN, 3 alternatives, live interim captions, 8 s silence timeout)
js/parse.js         meaning-based understanding of Telugu / Hindi / English / mixed speech:
                    yes/no, numbers & amounts, Aadhaar/OTP digits, states from city names, intents
js/eligibility.js   generic rule engine over schemes.json (no scheme logic in code)
js/i18n.js          every spoken line in te / hi / en: short sentences, each ending in one clear next step
js/mock.js          demo Aadhaar profiles, demo OTP, sample centres by district
js/app.js           the conversation: speak → listen → understand → read back → confirm → retry
sw.js               service worker: saves the app and fonts on the phone so it works offline
manifest.webmanifest  installable app (name, icons, standalone)
tests/              node:test unit tests + a Playwright end-to-end flow (tests/flow.test.js)
```

**Why no LLM in the loop (yet)?** Every answer is a few words from a known set, so a fast, deterministic parser understands the transcribed text on the phone, at no cost, and it can run on any static host. Note that speech itself is transcribed by the browser's speech service (Chrome sends the audio, including any spoken Aadhaar digits, to Google's servers). The app itself stores nothing except the scheme ID, reference number and date of a demo application, in the browser's localStorage. The parser is one function per question, so an LLM fallback for free-form answers can be added behind the same interface later.

## Security and fraud prevention

Welfare systems attract fraud, so Adhikar Vani defends against the attacks that matter for a voice assistant:

| Threat | What Adhikar Vani does |
|---|---|
| **False death report** (to stop a living person's pension) | The reporter must verify their own mobile with an OTP, so there are no anonymous reports. It asks for the death certificate registration number and reads it back. The pension is **not** stopped at once: the certificate is checked against the civil register, an SMS goes to the pensioner's registered mobile, and anyone can object within 7 days. Without a certificate the report stays on hold. |
| **Mass false reports from one phone** | At most 2 death reports per device in 24 hours; after that, it directs the person to the panchayat or pension office. |
| **Someone else hearing your application details** | An OTP to the registered mobile is required before status is read out, unless Aadhaar was verified in this session. Three wrong OTPs end the attempt. |
| **Middlemen and scam callers** | Every session starts with "This service is free. Never pay anyone, and never share your OTP for money." |
| **Identity misuse** | Consent comes first. Identity uses Aadhaar OTP or face authentication through UIDAI-authorised channels (Jeevan Pramaan face RD for proof of life). The app stores no identity data. |
| **Data theft** | Answers stay in memory only. The app keeps no central database of personal data that could leak. (Voice is transcribed by the browser's speech service, which for Chrome means Google's servers.) |

**Why we deliberately do *not* collect fingerprints:** under the Aadhaar Act and Regulations, only UIDAI-licensed agencies may capture biometrics and they must not store them, and the DPDP Act 2023 restricts such data further. Many elderly people and manual workers have worn fingerprints, so fingerprint checks would lock out exactly the people we serve. A stored fingerprint database would also be a high-value target that can never be "reset" after a leak. We use OTP, government face authentication and process safeguards instead.

In this prototype, OTPs are shown on screen (demo OTP `123456`), and the certificate check, SMS and objection window are simulated.

## Privacy and honest limits

- **Aadhaar and OTP are simulated.** The spoken number is used only to pick a demo profile and is then discarded; only the last 4 digits are shown, masked. A real version would use UIDAI's consent-based OTP or face authentication through an authorised agency and would never store Aadhaar.
- **Answers live in memory only** and vanish on reload. For the status demo, only the scheme ID, reference number and date are saved on the device (localStorage).
- **Voice is processed by the browser's speech service.** Chrome's speech recognition sends audio to Google's servers to transcribe it, including any spoken Aadhaar digits. The demo does not need a real Aadhaar number: any 12 digits work.
- **Applications, doorstep requests and death reports are demo-only.** Nothing is sent to any government system.
- **Scheme rules are simplified samples.** Each card links its source, and every rule must be verified with the department (and refreshed monthly) before real use. Amounts that change often are deliberately left out.

## Roadmap

0. **Offline speech recognition:** an on-device model (for example via the government's Bhashini or a small Vosk/Whisper model) so listening works without internet too.
1. **Phone-call (IVR) version** on a toll-free number for feature phones, reusing the same conversation engine.
2. Rules sourced from official portals and refreshed monthly; more states and languages (Tamil, Kannada, Marathi…).
3. Real integrations: UIDAI consent-based auth, Jeevan Pramaan, state pension and death-registration systems, CSC/Mee Seva hand-off.
4. **Pilot in one Telangana district for six months.** Targets: 10,000 eligibility checks; 60% of users discover a scheme they were missing; office visits per application fall from 3 to 1; 80% of pensioners file their life certificate on time.

## License

MIT © 2026 Team Falcons
