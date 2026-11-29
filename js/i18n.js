// Every line Adhikar Vani speaks or shows, in Telugu, Hindi and English.
// Style rules (from our design prompt): short sentences, everyday words, no jargon,
// and every reply ends with one clear question or next step.
// {name} placeholders are filled in by t().

export const SPEECH_LANG = { te: "te-IN", hi: "hi-IN", en: "en-IN" };
export const LANG_LABEL = { te: "తెలుగు", hi: "हिंदी", en: "English" };

export const STRINGS = {
  // ------------------------------------------------------------ landing / chrome
  tagline: { en: "The voice of your rights", te: "మీ హక్కుల గొంతు", hi: "आपके अधिकारों की आवाज़" },
  start: { en: "Start speaking", te: "మాట్లాడటం మొదలుపెట్టండి", hi: "बोलना शुरू करें" },
  repeat: { en: "Repeat", te: "మళ్ళీ చెప్పు", hi: "दोबारा" },
  human: { en: "Talk to a human", te: "మనిషితో మాట్లాడండి", hi: "इंसान से बात करें" },
  home: { en: "Home", te: "హోమ్", hi: "होम" },
  keyboard: { en: "Type instead", te: "టైప్ చేయండి", hi: "टाइप करें" },
  typeHere: { en: "Type your answer…", te: "మీ సమాధానం టైప్ చేయండి…", hi: "अपना जवाब लिखें…" },
  send: { en: "Send", te: "పంపు", hi: "भेजें" },
  youSaid: { en: "You said", te: "మీరు చెప్పింది", hi: "आपने कहा" },
  listening: { en: "Listening… speak now", te: "వింటున్నాను… మాట్లాడండి", hi: "सुन रही हूँ… बोलिए" },
  speaking: { en: "Speaking…", te: "మాట్లాడుతున్నాను…", hi: "बोल रही हूँ…" },
  thinking: { en: "One moment…", te: "ఒక్క క్షణం…", hi: "एक पल…" },
  tapToSpeak: { en: "Tap the mic to speak", te: "మాట్లాడటానికి మైక్ నొక్కండి", hi: "बोलने के लिए माइक दबाएं" },
  tapToStop: { en: "Tap to stop", te: "ఆపడానికి నొక్కండి", hi: "रोकने के लिए दबाएं" },
  questionOf: { en: "Question {i} of {n}", te: "ప్రశ్న {i} / {n}", hi: "सवाल {i} / {n}" },
  demo: { en: "Demo", te: "డెమో", hi: "डेमो" },
  demoOtp: { en: "Demo OTP", te: "డెమో OTP", hi: "डेमो OTP" },
  verified: { en: "Aadhaar verified (demo)", te: "ఆధార్ ధృవీకరించబడింది (డెమో)", hi: "आधार सत्यापित (डेमो)" },
  mayGet: { en: "You may be eligible", te: "మీరు అర్హులు కావచ్చు", hi: "आप पात्र हो सकते हैं" },
  central: { en: "Central", te: "కేంద్రం", hi: "केंद्र" },
  documents: { en: "Documents to bring", te: "తీసుకెళ్లాల్సిన పత్రాలు", hi: "साथ ले जाने वाले कागज़" },
  apply: { en: "Apply", te: "దరఖాస్తు", hi: "आवेदन" },
  next: { en: "Next", te: "తర్వాత", hi: "अगला" },
  whereToApply: { en: "Where to apply", te: "ఎక్కడ దరఖాస్తు", hi: "कहां आवेदन करें" },
  source: { en: "Source", te: "మూలం", hi: "स्रोत" },
  have: { en: "I have it", te: "ఉంది", hi: "है" },
  dontHave: { en: "I don't have it", te: "లేదు", hi: "नहीं है" },
  missing: { en: "Missing", te: "లేదు", hi: "नहीं है" },
  ready: { en: "Ready", te: "సిద్ధం", hi: "तैयार" },
  reference: { en: "Reference number", te: "రిఫరెన్స్ సంఖ్య", hi: "संदर्भ नंबर" },
  goTo: { en: "Go to", te: "వెళ్లాల్సింది", hi: "यहां जाएं" },
  stSubmitted: { en: "Submitted", te: "సమర్పించారు", hi: "जमा हुआ" },
  stReview: { en: "Under review", te: "పరిశీలనలో ఉంది", hi: "जांच में है" },
  stApproved: { en: "Approved", te: "ఆమోదించారు", hi: "मंज़ूर" },
  helpTitle: { en: "Talk to a human", te: "మనిషితో మాట్లాడండి", hi: "इंसान से बात करें" },
  helpLine1: { en: "Visit your nearest help centre:", te: "మీ దగ్గరి సహాయ కేంద్రానికి వెళ్లండి:", hi: "अपने नज़दीकी सहायता केंद्र जाएं:" },
  helpLine2: { en: "Health cover helpline (Ayushman Bharat): 14555", te: "ఆరోగ్య బీమా హెల్ప్‌లైన్ (ఆయుష్మాన్ భారత్): 14555", hi: "स्वास्थ्य बीमा हेल्पलाइन (आयुष्मान भारत): 14555" },
  helpLine3: { en: "In the full version, a trained helper calls you back in your language.", te: "పూర్తి వెర్షన్‌లో, శిక్షణ పొందిన సహాయకుడు మీ భాషలో మీకు తిరిగి ఫోన్ చేస్తారు.", hi: "पूरे संस्करण में, एक प्रशिक्षित सहायक आपकी भाषा में आपको वापस फ़ोन करेगा।" },
  close: { en: "Close", te: "మూసివేయండి", hi: "बंद करें" },
  sample: { en: "Sample data, please verify", te: "నమూనా సమాచారం, దయచేసి నిర్ధారించుకోండి", hi: "नमूना जानकारी, कृपया पुष्टि करें" },
  disclaimer: {
    en: "Guidance only. Scheme rules change; confirm at the office before applying. Prototype: Aadhaar, OTP and submissions are simulated. The app does not store what you say; your browser's speech service processes your voice.",
    te: "ఇది మార్గదర్శనం మాత్రమే. నియమాలు మారుతుంటాయి; దరఖాస్తుకు ముందు కార్యాలయంలో నిర్ధారించుకోండి. ప్రోటోటైప్: ఆధార్, OTP, దరఖాస్తులు నమూనా మాత్రమే. మీరు చెప్పింది యాప్ దాచదు; మీ గొంతును బ్రౌజర్ స్పీచ్ సేవ ప్రాసెస్ చేస్తుంది.",
    hi: "यह सिर्फ़ मार्गदर्शन है। नियम बदलते हैं; आवेदन से पहले दफ़्तर में पक्का करें। प्रोटोटाइप: आधार, OTP और आवेदन नमूना हैं। ऐप आपकी बात सेव नहीं करता; आपकी आवाज़ ब्राउज़र की स्पीच सेवा प्रोसेस करती है।",
  },
  noRecognition: {
    en: "This browser cannot listen. Please open Adhikar Vani in Google Chrome. You can still tap or type.",
    te: "ఈ బ్రౌజర్ వినలేదు. దయచేసి Google Chromeలో తెరవండి. మీరు నొక్కవచ్చు లేదా టైప్ చేయవచ్చు.",
    hi: "यह ब्राउज़र सुन नहीं सकता। कृपया Google Chrome में खोलें। आप दबा या टाइप कर सकते हैं।",
  },
  micBlocked: {
    en: "Microphone is blocked. Allow it from the lock icon in the address bar, then tap the mic.",
    te: "మైక్రోఫోన్ బ్లాక్ అయింది. అడ్రస్ బార్‌లోని తాళం గుర్తు నుంచి అనుమతించి, మైక్ నొక్కండి.",
    hi: "माइक्रोफ़ोन बंद है। एड्रेस बार के ताले के निशान से अनुमति दें, फिर माइक दबाएं।",
  },
  noVoice: {
    en: "This device has no voice for this language. Text is shown on screen. Chrome on Android has Telugu and Hindi voices.",
    te: "ఈ పరికరంలో ఈ భాషకు వాయిస్ లేదు. స్క్రీన్‌పై టెక్స్ట్ చూపిస్తున్నాం. Android Chromeలో తెలుగు వాయిస్ ఉంటుంది.",
    hi: "इस डिवाइस पर इस भाषा की आवाज़ नहीं है। स्क्रीन पर टेक्स्ट दिख रहा है। Android Chrome में हिंदी आवाज़ होती है।",
  },

  // ------------------------------------------------------------ conversation
  chooseLang: {
    en: "Namaste, I am Adhikar Vani. Which language would you like to speak? Say Telugu, Hindi or English.",
    te: "నమస్కారం, నేను అధికార్ వాణి. మీరు ఏ భాషలో మాట్లాడతారు? తెలుగు, హిందీ లేదా ఇంగ్లీష్ అని చెప్పండి.",
    hi: "नमस्ते, मैं अधिकार वाणी हूँ। आप कौन सी भाषा बोलना चाहेंगे? तेलुगु, हिंदी या इंग्लिश बोलिए।",
  },
  welcome: {
    en: "Welcome. I will help you find government schemes that are your right.",
    te: "స్వాగతం. మీ హక్కైన ప్రభుత్వ పథకాలను కనుగొనడంలో నేను సహాయం చేస్తాను.",
    hi: "स्वागत है। मैं आपके हक़ की सरकारी योजनाएं ढूंढने में मदद करूंगी।",
  },
  menu: {
    en: "What can I do for you? Say check my schemes, my application status, life certificate, or report a death.",
    te: "మీకు ఏమి చేయాలి? నా పథకాలు, నా దరఖాస్తు స్థితి, లైఫ్ సర్టిఫికెట్, లేదా మరణం నమోదు అని చెప్పండి.",
    hi: "मैं आपके लिए क्या करूं? मेरी योजनाएं, आवेदन की स्थिति, जीवन प्रमाण पत्र, या मृत्यु की सूचना बोलिए।",
  },
  optSchemes: { en: "Check my schemes", te: "నా పథకాలు", hi: "मेरी योजनाएं" },
  optStatus: { en: "Application status", te: "దరఖాస్తు స్థితి", hi: "आवेदन की स्थिति" },
  optLife: { en: "Life certificate", te: "లైఫ్ సర్టిఫికెట్", hi: "जीवन प्रमाण पत्र" },
  optDeath: { en: "Report a death", te: "మరణం నమోదు", hi: "मृत्यु की सूचना" },

  // generic answers / buttons
  yes: { en: "Yes", te: "అవును", hi: "हाँ" },
  no: { en: "No", te: "కాదు", hi: "नहीं" },
  confirm: { en: "I heard {value}. Is that correct?", te: "నేను విన్నది: {value}. సరైనదేనా?", hi: "मैंने सुना: {value}। क्या यह सही है?" },
  askAgain: { en: "Sorry. Let's try that again.", te: "క్షమించండి. మళ్ళీ ప్రయత్నిద్దాం.", hi: "माफ़ कीजिए। फिर से कोशिश करते हैं।" },
  notCaught: { en: "Sorry, I could not hear that clearly. Please say it again.", te: "క్షమించండి, సరిగ్గా వినపడలేదు. దయచేసి మళ్ళీ చెప్పండి.", hi: "माफ़ कीजिए, साफ़ सुनाई नहीं दिया। कृपया फिर से बोलिए।" },
  silence: { en: "I am still here. Please say your answer.", te: "నేను ఇక్కడే ఉన్నాను. మీ సమాధానం చెప్పండి.", hi: "मैं यहीं हूँ। अपना जवाब बोलिए।" },
  tapToContinue: { en: "Tap the mic to continue.", te: "కొనసాగడానికి మైక్ నొక్కండి.", hi: "आगे बढ़ने के लिए माइक दबाएं।" },
  showOptions: { en: "You can also tap an answer below.", te: "కింద ఉన్న సమాధానాన్ని నొక్కవచ్చు కూడా.", hi: "आप नीचे जवाब दबा भी सकते हैं।" },
  dontKnow: { en: "I don't know this yet. You can tap Talk to a human.", te: "ఇది నాకు ఇంకా తెలియదు. మనిషితో మాట్లాడండి నొక్కవచ్చు.", hi: "यह मुझे अभी नहीं पता। आप इंसान से बात करें दबा सकते हैं।" },
  humanSpoken: {
    en: "Okay. Please visit {centre}. A helper there will guide you. In the full version, a helper will call you back.",
    te: "సరే. దయచేసి {centre} కి వెళ్లండి. అక్కడ సహాయకులు చెబుతారు. పూర్తి వెర్షన్‌లో, సహాయకులు మీకు ఫోన్ చేస్తారు.",
    hi: "ठीक है। कृपया {centre} जाइए। वहां सहायक मदद करेंगे। पूरे संस्करण में सहायक आपको फ़ोन करेंगे।",
  },

  // consent + aadhaar (mock)
  consent: {
    en: "First, I will check your Aadhaar with an OTP. This is only to get your basic details. The app does not store it. This demo does not need your real Aadhaar number. Shall we continue?",
    te: "ముందుగా, OTP తో మీ ఆధార్ తనిఖీ చేస్తాను. ఇది మీ ప్రాథమిక వివరాల కోసం మాత్రమే. యాప్ దాన్ని దాచదు. ఈ డెమోకు మీ నిజమైన ఆధార్ నంబర్ అవసరం లేదు. కొనసాగించమంటారా?",
    hi: "पहले, मैं OTP से आपका आधार जांचूंगी। यह सिर्फ़ आपकी बुनियादी जानकारी के लिए है। ऐप इसे सेव नहीं करता। इस डेमो के लिए आपका असली आधार नंबर ज़रूरी नहीं है। आगे बढ़ें?",
  },
  askAadhaar: {
    en: "Please say your 12-digit Aadhaar number, slowly.",
    te: "దయచేసి మీ 12 అంకెల ఆధార్ నంబర్ నెమ్మదిగా చెప్పండి.",
    hi: "कृपया अपना 12 अंकों का आधार नंबर धीरे-धीरे बोलिए।",
  },
  aadhaarDigits: {
    en: "I need all 12 digits. I heard {n}. Please say the full number again.",
    te: "నాకు 12 అంకెలు కావాలి. నేను {n} విన్నాను. దయచేసి పూర్తి నంబర్ మళ్ళీ చెప్పండి.",
    hi: "मुझे पूरे 12 अंक चाहिए। मैंने {n} सुने। कृपया पूरा नंबर फिर से बोलिए।",
  },
  otpSent: {
    en: "I have sent an OTP. In this demo, it is shown on the screen. Please say the 6 digits.",
    te: "OTP పంపాను. ఈ డెమోలో అది స్క్రీన్‌పై ఉంది. దయచేసి ఆ 6 అంకెలు చెప్పండి.",
    hi: "मैंने OTP भेज दिया है। इस डेमो में वह स्क्रीन पर है। कृपया 6 अंक बोलिए।",
  },
  otpWrong: {
    en: "That OTP did not match. Please say the 6 digits again.",
    te: "ఆ OTP సరిపోలలేదు. దయచేసి 6 అంకెలు మళ్ళీ చెప్పండి.",
    hi: "वह OTP मेल नहीं खाया। कृपया 6 अंक फिर से बोलिए।",
  },
  verifiedSpoken: {
    en: "Thank you, {name}. Your Aadhaar is verified.",
    te: "ధన్యవాదాలు, {name} గారు. మీ ఆధార్ ధృవీకరించబడింది.",
    hi: "धन्यवाद, {name} जी। आपका आधार सत्यापित हो गया।",
  },
  noConsent: {
    en: "No problem. We will continue without Aadhaar.",
    te: "పర్వాలేదు. ఆధార్ లేకుండానే కొనసాగుదాం.",
    hi: "कोई बात नहीं। हम आधार के बिना आगे बढ़ेंगे।",
  },

  // state
  confirmState: { en: "You live in {state}. Is that right?", te: "మీరు {state} లో ఉంటున్నారు. సరైనదేనా?", hi: "आप {state} में रहते हैं। क्या यह सही है?" },
  askState: {
    en: "Which state do you live in? You can also say your town.",
    te: "మీరు ఏ రాష్ట్రంలో ఉంటున్నారు? మీ ఊరి పేరు కూడా చెప్పవచ్చు.",
    hi: "आप किस राज्य में रहते हैं? आप अपने शहर का नाम भी बोल सकते हैं।",
  },
  placeInState: { en: "{place} is in {state}. Is that right?", te: "{place} {state} లో ఉంది. సరైనదేనా?", hi: "{place} {state} में है। क्या यह सही है?" },
  askGender: { en: "Are you a woman or a man?", te: "మీరు స్త్రీనా, పురుషుడా?", hi: "आप महिला हैं या पुरुष?" },
  woman: { en: "Woman", te: "స్త్రీ", hi: "महिला" },
  man: { en: "Man", te: "పురుషుడు", hi: "पुरुष" },
  otherGender: { en: "Transgender", te: "ట్రాన్స్‌జెండర్", hi: "ट्रांसजेंडर" },

  startQuestions: {
    en: "Now, six short questions.",
    te: "ఇప్పుడు, ఆరు చిన్న ప్రశ్నలు.",
    hi: "अब, छह छोटे सवाल।",
  },
  // Q1 age
  q1Confirm: { en: "Your Aadhaar says you are {age} years old. Is that right?", te: "ఆధార్ ప్రకారం మీ వయస్సు {age} సంవత్సరాలు. సరైనదేనా?", hi: "आधार के अनुसार आपकी उम्र {age} साल है। क्या यह सही है?" },
  q1Ask: { en: "How old are you?", te: "మీ వయస్సు ఎంత?", hi: "आपकी उम्र कितनी है?" },
  ageValue: { en: "{n} years", te: "{n} సంవత్సరాలు", hi: "{n} साल" },
  // Q2 income
  q2: {
    en: "What is your family's total income in a year? Say an amount, like fifty thousand.",
    te: "మీ కుటుంబానికి ఏడాదికి మొత్తం ఆదాయం ఎంత? యాభై వేలు అని లాగా చెప్పండి.",
    hi: "आपके परिवार की साल भर की कुल आमदनी कितनी है? जैसे, पचास हज़ार।",
  },
  incomeValue: { en: "{amount} rupees a year", te: "ఏడాదికి {amount} రూపాయలు", hi: "साल में {amount} रुपये" },
  inc1: { en: "Under 1 lakh", te: "1 లక్ష లోపు", hi: "1 लाख से कम" },
  inc2: { en: "1 to 2.5 lakh", te: "1 నుండి 2.5 లక్షలు", hi: "1 से 2.5 लाख" },
  inc3: { en: "2.5 to 5 lakh", te: "2.5 నుండి 5 లక్షలు", hi: "2.5 से 5 लाख" },
  inc4: { en: "Above 5 lakh", te: "5 లక్షల పైన", hi: "5 लाख से ज़्यादा" },
  // Q3 card
  q3: {
    en: "Which ration card do you have? White card, Antyodaya card, pink card, or no card?",
    te: "మీకు ఏ రేషన్ కార్డు ఉంది? తెల్ల కార్డు, అంత్యోదయ కార్డు, గులాబీ కార్డు, లేదా కార్డు లేదు?",
    hi: "आपके पास कौन सा राशन कार्ड है? सफ़ेद कार्ड, अंत्योदय कार्ड, गुलाबी कार्ड, या कोई कार्ड नहीं?",
  },
  cardBpl: { en: "White / BPL card", te: "తెల్ల కార్డు", hi: "सफ़ेद / BPL कार्ड" },
  cardAay: { en: "Antyodaya card", te: "అంత్యోదయ కార్డు", hi: "अंत्योदय कार्ड" },
  cardApl: { en: "Pink / other card", te: "గులాబీ కార్డు", hi: "गुलाबी / अन्य कार्ड" },
  cardNone: { en: "No card", te: "కార్డు లేదు", hi: "कोई कार्ड नहीं" },
  // Q4 work
  q4: {
    en: "What work do you do? Farming, daily wage work, or something else?",
    te: "మీరు ఏ పని చేస్తారు? వ్యవసాయం, రోజు కూలీ, లేదా వేరే పని?",
    hi: "आप क्या काम करते हैं? खेती, दिहाड़ी मज़दूरी, या कुछ और?",
  },
  workFarmer: { en: "Farming", te: "వ్యవసాయం", hi: "खेती" },
  workWorker: { en: "Daily wage work", te: "రోజు కూలీ", hi: "दिहाड़ी मज़दूरी" },
  workOther: { en: "Other / no work", te: "వేరే / పని లేదు", hi: "अन्य / कोई काम नहीं" },
  // Q5 land
  q5: {
    en: "Do you own farm land? Say no, or say how many acres.",
    te: "మీకు సొంత వ్యవసాయ భూమి ఉందా? లేదు అని, లేదా ఎన్ని ఎకరాలో చెప్పండి.",
    hi: "क्या आपके पास अपनी खेती की ज़मीन है? नहीं बोलिए, या कितने एकड़ है बताइए।",
  },
  q5Acres: { en: "How many acres?", te: "ఎన్ని ఎకరాలు?", hi: "कितने एकड़?" },
  acresValue: { en: "{n} acres", te: "{n} ఎకరాలు", hi: "{n} एकड़" },
  landNone: { en: "No land", te: "భూమి లేదు", hi: "ज़मीन नहीं" },
  land1: { en: "Up to 2 acres", te: "2 ఎకరాల వరకు", hi: "2 एकड़ तक" },
  land2: { en: "2 to 5 acres", te: "2 నుండి 5 ఎకరాలు", hi: "2 से 5 एकड़" },
  land3: { en: "More than 5 acres", te: "5 ఎకరాల పైన", hi: "5 एकड़ से ज़्यादा" },
  // Q6 widow / disability
  q6: {
    en: "Last question. Are you a widow, or do you have a disability certificate? Say widow, disability, both, or no.",
    te: "చివరి ప్రశ్న. మీరు వితంతువా, లేదా మీకు వికలాంగ సర్టిఫికెట్ ఉందా? వితంతువు, వికలాంగ, రెండూ, లేదా లేదు అని చెప్పండి.",
    hi: "आख़िरी सवाल। क्या आप विधवा हैं, या आपके पास विकलांगता प्रमाणपत्र है? विधवा, विकलांग, दोनों, या नहीं बोलिए।",
  },
  q6Male: {
    en: "Last question. Do you have a disability certificate? Say no, or say the percentage on it.",
    te: "చివరి ప్రశ్న. మీకు వికలాంగ సర్టిఫికెట్ ఉందా? లేదు అని, లేదా దానిపై ఉన్న శాతం చెప్పండి.",
    hi: "आख़िरी सवाल। क्या आपके पास विकलांगता प्रमाणपत्र है? नहीं बोलिए, या उस पर लिखा प्रतिशत बताइए।",
  },
  q6Pct: { en: "What percentage is written on the certificate?", te: "సర్టిఫికెట్‌పై ఎంత శాతం ఉంది?", hi: "प्रमाणपत्र पर कितना प्रतिशत लिखा है?" },
  pctValue: { en: "{n} percent", te: "{n} శాతం", hi: "{n} प्रतिशत" },
  optWidow: { en: "Widow", te: "వితంతువు", hi: "विधवा" },
  optDisability: { en: "Disability", te: "వికలాంగ", hi: "विकलांगता" },
  optBoth: { en: "Both", te: "రెండూ", hi: "दोनों" },
  optNeither: { en: "No", te: "లేదు", hi: "नहीं" },
  dis40: { en: "40 to 79 percent", te: "40 నుండి 79 శాతం", hi: "40 से 79 प्रतिशत" },
  dis80: { en: "80 percent or more", te: "80 శాతం పైన", hi: "80 प्रतिशत या ज़्यादा" },

  // results
  checking: { en: "Thank you. Let me check the schemes for you.", te: "ధన్యవాదాలు. మీ కోసం పథకాలు చూస్తున్నాను.", hi: "धन्यवाद। मैं आपके लिए योजनाएं देख रही हूँ।" },
  resultsCount: {
    en: "Good news. You may get benefits from {n} schemes. I will read them one by one.",
    te: "శుభవార్త. మీకు {n} పథకాల ప్రయోజనాలు రావచ్చు. ఒక్కొక్కటిగా చదువుతాను.",
    hi: "अच्छी ख़बर। आपको {n} योजनाओं का लाभ मिल सकता है। मैं एक-एक करके बताती हूँ।",
  },
  resultsNone: {
    en: "I could not find a matching scheme in my list. Please ask at your village office. Say menu to go back.",
    te: "నా జాబితాలో సరిపోయే పథకం దొరకలేదు. దయచేసి మీ గ్రామ కార్యాలయంలో అడగండి. వెనక్కి వెళ్లడానికి మెనూ అని చెప్పండి.",
    hi: "मेरी सूची में कोई योजना नहीं मिली। कृपया अपने गांव के दफ़्तर में पूछिए। वापस जाने के लिए मेनू बोलिए।",
  },
  schemeRead: { en: "Number {i}. {name}. {benefit}", te: "{i}వది. {name}. {benefit}", hi: "नंबर {i}। {name}। {benefit}" },
  schemeNav: { en: "Say next, repeat, or I want to apply.", te: "తర్వాత, మళ్ళీ, లేదా దరఖాస్తు అని చెప్పండి.", hi: "अगला, दोबारा, या आवेदन बोलिए।" },
  schemesDone: {
    en: "That was all. Please confirm at the centre before applying. Say apply and the scheme number, repeat, or menu.",
    te: "అంతే. దరఖాస్తుకు ముందు కేంద్రంలో నిర్ధారించుకోండి. దరఖాస్తు మరియు పథకం సంఖ్య, మళ్ళీ, లేదా మెనూ అని చెప్పండి.",
    hi: "बस इतना ही। आवेदन से पहले केंद्र पर पक्का करें। आवेदन और योजना का नंबर, दोबारा, या मेनू बोलिए।",
  },
  whichScheme: { en: "Which scheme? Say its number.", te: "ఏ పథకం? దాని సంఖ్య చెప్పండి.", hi: "कौन सी योजना? उसका नंबर बोलिए।" },

  // apply guide
  applyStart: {
    en: "Let's get your {scheme} application ready. I will check your documents one by one.",
    te: "మీ {scheme} దరఖాస్తు సిద్ధం చేద్దాం. మీ పత్రాలు ఒక్కొక్కటిగా చూద్దాం.",
    hi: "आपका {scheme} आवेदन तैयार करते हैं। मैं आपके कागज़ एक-एक करके देखूंगी।",
  },
  docAsk: { en: "Do you have your {doc}?", te: "మీ దగ్గర {doc} ఉందా?", hi: "क्या आपके पास {doc} है?" },
  docsAllReady: { en: "Very good. You have every document.", te: "చాలా బాగుంది. మీ దగ్గర అన్ని పత్రాలూ ఉన్నాయి.", hi: "बहुत बढ़िया। आपके पास सारे कागज़ हैं।" },
  docsMissing: { en: "You still need {n} documents.", te: "మీకు ఇంకా {n} పత్రాలు కావాలి.", hi: "आपको अभी {n} कागज़ चाहिए।" },
  docWhere: { en: "{doc}: get it at {where}.", te: "{doc}: {where} లో పొందండి.", hi: "{doc}: {where} से लें।" },
  goCentre: {
    en: "Then go to {centre}, with all documents together. You need to go only once.",
    te: "తర్వాత అన్ని పత్రాలతో {centre} కి వెళ్లండి. ఒక్కసారి వెళ్తే చాలు.",
    hi: "फिर सारे कागज़ लेकर {centre} जाइए। सिर्फ़ एक बार जाना होगा।",
  },
  appRef: {
    en: "Your reference number is {ref}. It is shown on the screen. This is a demo, so nothing is sent yet.",
    te: "మీ రిఫరెన్స్ సంఖ్య {ref}. అది స్క్రీన్‌పై ఉంది. ఇది డెమో, కాబట్టి ఇంకా ఏమీ పంపలేదు.",
    hi: "आपका संदर्भ नंबर {ref} है। यह स्क्रीन पर है। यह डेमो है, इसलिए अभी कुछ भेजा नहीं गया।",
  },
  afterApply: {
    en: "You can ask me about your status any time. Say menu to go back.",
    te: "మీ దరఖాస్తు స్థితి ఎప్పుడైనా అడగవచ్చు. వెనక్కి వెళ్లడానికి మెనూ అని చెప్పండి.",
    hi: "आप कभी भी अपने आवेदन की स्थिति पूछ सकते हैं। वापस जाने के लिए मेनू बोलिए।",
  },

  // status
  statusNone: {
    en: "I don't see any application yet. Shall we check your schemes now?",
    te: "ఇంకా ఏ దరఖాస్తూ కనిపించడం లేదు. ఇప్పుడు మీ పథకాలు చూద్దామా?",
    hi: "अभी कोई आवेदन नहीं दिख रहा। क्या अभी आपकी योजनाएं देखें?",
  },
  statusRead: {
    en: "Your {scheme} application, number {ref}, is {status}. The department usually checks it in two to four weeks.",
    te: "మీ {scheme} దరఖాస్తు, సంఖ్య {ref}, {status}. శాఖ సాధారణంగా రెండు నుండి నాలుగు వారాల్లో పరిశీలిస్తుంది.",
    hi: "आपका {scheme} आवेदन, नंबर {ref}, {status}। विभाग आमतौर पर दो से चार हफ़्तों में जांच करता है।",
  },
  stSubmittedSpoken: { en: "submitted", te: "సమర్పించబడింది", hi: "जमा हो गया है" },
  stReviewSpoken: { en: "under review", te: "పరిశీలనలో ఉంది", hi: "जांच में है" },
  pensionReminder: {
    en: "One more thing. Pensioners must give a life certificate every year, or the pension stops. Shall I guide you through the face scan?",
    te: "ఇంకొక విషయం. పింఛనుదారులు ప్రతి ఏడాది లైఫ్ సర్టిఫికెట్ ఇవ్వాలి, లేకపోతే పింఛను ఆగిపోతుంది. ఫేస్ స్కాన్‌లో మీకు సహాయం చేయమంటారా?",
    hi: "एक और बात। पेंशन वालों को हर साल जीवन प्रमाण पत्र देना होता है, नहीं तो पेंशन रुक जाती है। क्या मैं फ़ेस स्कैन में मदद करूं?",
  },

  // life certificate
  lifeIntro: {
    en: "Every pensioner must prove they are alive once a year. Central government pensioners do it in November. Those above 80 can start in October.",
    te: "ప్రతి పింఛనుదారు ఏడాదికి ఒకసారి జీవించి ఉన్నట్లు నిరూపించాలి. కేంద్ర పింఛనుదారులు నవంబర్‌లో ఇవ్వాలి. 80 ఏళ్లు పైబడినవారు అక్టోబర్ నుంచే ఇవ్వవచ్చు.",
    hi: "हर पेंशन पाने वाले को साल में एक बार जीवित होने का सबूत देना होता है। केंद्र सरकार के पेंशनभोगी नवंबर में देते हैं। 80 से ऊपर वाले अक्टूबर से दे सकते हैं।",
  },
  lifeAskPhone: { en: "Do you or your family have a smartphone?", te: "మీకు లేదా మీ కుటుంబంలో ఎవరికైనా స్మార్ట్‌ఫోన్ ఉందా?", hi: "क्या आपके या परिवार में किसी के पास स्मार्टफोन है?" },
  face1: { en: "Step 1. Install the Jeevan Pramaan app and the Aadhaar Face RD app.", te: "స్టెప్ 1. జీవన్ ప్రమాణ్ యాప్, ఆధార్ ఫేస్ RD యాప్ ఇన్‌స్టాల్ చేయండి.", hi: "पहला। जीवन प्रमाण ऐप और आधार फ़ेस RD ऐप इंस्टॉल करें।" },
  face2: { en: "Step 2. Enter your Aadhaar and pension details.", te: "స్టెప్ 2. మీ ఆధార్, పింఛను వివరాలు నమోదు చేయండి.", hi: "दूसरा। अपना आधार और पेंशन की जानकारी भरें।" },
  face3: { en: "Step 3. Sit in good light. Look at the camera and blink.", te: "స్టెప్ 3. వెలుతురులో కూర్చోండి. కెమెరా వైపు చూసి కళ్ళు ఆర్పండి.", hi: "तीसरा। अच्छी रोशनी में बैठें। कैमरे को देखकर पलक झपकाएं।" },
  face4: { en: "Step 4. You will get an SMS with your certificate number. Keep it safe.", te: "స్టెప్ 4. సర్టిఫికెట్ నంబర్‌తో SMS వస్తుంది. జాగ్రత్తగా ఉంచుకోండి.", hi: "चौथा। प्रमाण पत्र नंबर के साथ SMS आएगा। उसे संभालकर रखें।" },
  lifeNoPhone: {
    en: "No problem. A postman can come home through India Post Payments Bank, for a small fee. Shall I request a visit?",
    te: "పర్వాలేదు. ఇండియా పోస్ట్ పేమెంట్స్ బ్యాంక్ ద్వారా, చిన్న రుసుముతో, పోస్ట్‌మ్యాన్ ఇంటికే వస్తారు. అభ్యర్థించమంటారా?",
    hi: "कोई बात नहीं। इंडिया पोस्ट पेमेंट्स बैंक से, थोड़े शुल्क पर, डाकिया घर आ सकता है। क्या अनुरोध करूं?",
  },
  doorstepDone: {
    en: "Done. Your request number is {ref}. This is a demo. In the live version, the post office calls you.",
    te: "అయిపోయింది. మీ అభ్యర్థన సంఖ్య {ref}. ఇది డెమో. నిజమైన వెర్షన్‌లో పోస్టాఫీసు మీకు ఫోన్ చేస్తుంది.",
    hi: "हो गया। आपका अनुरोध नंबर {ref} है। यह डेमो है। असली संस्करण में डाकघर आपको फ़ोन करेगा।",
  },
  lifeState: {
    en: "For state pensions like Aasara or NTR Bharosa, the panchayat checks you at pension time. Say menu to go back.",
    te: "ఆసరా, ఎన్టీఆర్ భరోసా వంటి రాష్ట్ర పింఛన్లకు, పింఛను సమయంలో పంచాయతీ ధృవీకరిస్తుంది. వెనక్కి వెళ్లడానికి మెనూ అని చెప్పండి.",
    hi: "राज्य पेंशन के लिए, पेंशन बांटते समय पंचायत जांच करती है। वापस जाने के लिए मेनू बोलिए।",
  },

  // death reporting
  deathIntro: {
    en: "I am very sorry for your loss. Reporting the death stops the pension correctly. It also protects your family from recovery later.",
    te: "మీ నష్టానికి చాలా చింతిస్తున్నాను. మరణం నమోదు చేస్తే పింఛను సరిగ్గా ఆగుతుంది. తర్వాత డబ్బు తిరిగి కట్టమనే ఇబ్బంది కుటుంబానికి ఉండదు.",
    hi: "आपके नुकसान का मुझे बहुत दुख है। मृत्यु की सूचना देने से पेंशन सही तरीके से बंद होती है। इससे बाद में पैसे लौटाने की परेशानी नहीं होती।",
  },
  deathDocs: {
    en: "You will need the death certificate, the pension ID, and their Aadhaar.",
    te: "మీకు మరణ ధృవీకరణ పత్రం, పింఛను ఐడీ, వారి ఆధార్ కావాలి.",
    hi: "आपको मृत्यु प्रमाणपत्र, पेंशन आईडी और उनका आधार चाहिए।",
  },
  deathName: { en: "What was their full name?", te: "వారి పూర్తి పేరు ఏమిటి?", hi: "उनका पूरा नाम क्या था?" },
  deathRelation: { en: "How were you related to them? For example, wife, son or daughter.", te: "వారితో మీ సంబంధం ఏమిటి? ఉదాహరణకు, భార్య, కొడుకు, కూతురు.", hi: "उनसे आपका क्या रिश्ता था? जैसे, पत्नी, बेटा या बेटी।" },
  deathWhen: { en: "When did they pass away? Say the date, or how many days ago.", te: "వారు ఎప్పుడు చనిపోయారు? తేదీ, లేదా ఎన్ని రోజుల క్రితం అని చెప్పండి.", hi: "उनका देहांत कब हुआ? तारीख़, या कितने दिन पहले, बताइए।" },
  deathConfirm: {
    en: "I will report the death of {name}, {when}, informed by their {relation}. Is that correct?",
    te: "{name} గారి మరణం, {when}, వారి {relation} తెలిపినట్లు నమోదు చేస్తాను. సరైనదేనా?",
    hi: "मैं {name} की मृत्यु, {when}, उनके {relation} की सूचना पर दर्ज करूंगी। क्या यह सही है?",
  },
  deathDone: {
    en: "Recorded. Your reference number is {ref}. In the live version, the pension office gets this within 7 days. Please register the death within 21 days. It is free.",
    te: "నమోదు చేశాను. మీ రిఫరెన్స్ సంఖ్య {ref}. నిజమైన వెర్షన్‌లో, ఇది 7 రోజుల్లో పింఛను కార్యాలయానికి చేరుతుంది. 21 రోజుల్లోపు మరణాన్ని నమోదు చేయించండి. అది ఉచితం.",
    hi: "दर्ज हो गया। आपका संदर्भ नंबर {ref} है। असली संस्करण में यह 7 दिनों में पेंशन दफ़्तर पहुंचेगा। कृपया 21 दिनों के अंदर मृत्यु दर्ज कराएं। यह मुफ़्त है।",
  },
  deathSpouse: {
    en: "As their spouse, you may get a widow or family pension. Say check my schemes to find out.",
    te: "వారి జీవిత భాగస్వామిగా, మీకు వితంతు లేదా కుటుంబ పింఛను రావచ్చు. తెలుసుకోవడానికి నా పథకాలు అని చెప్పండి.",
    hi: "जीवनसाथी के नाते, आपको विधवा या पारिवारिक पेंशन मिल सकती है। जानने के लिए मेरी योजनाएं बोलिए।",
  },
  deathCancelled: { en: "Okay, nothing is recorded. Let's try again.", te: "సరే, ఏమీ నమోదు చేయలేదు. మళ్ళీ ప్రయత్నిద్దాం.", hi: "ठीक है, कुछ दर्ज नहीं हुआ। फिर से कोशिश करते हैं।" },
  deathCertDoc: { en: "Death certificate", te: "మరణ ధృవీకరణ పత్రం", hi: "मृत्यु प्रमाणपत्र" },
  pensionIdDoc: { en: "Pension ID / PPO number", te: "పింఛను ఐడీ / PPO నంబర్", hi: "पेंशन आईडी / PPO नंबर" },
  theirAadhaarDoc: { en: "Their Aadhaar card", te: "వారి ఆధార్ కార్డు", hi: "उनका आधार कार्ड" },

  // ------------------------------------------------------------ security / anti-fraud
  freeWarning: {
    en: "This service is free. Never pay anyone, and never share your OTP for money.",
    te: "ఈ సేవ ఉచితం. ఎవరికీ డబ్బు ఇవ్వకండి. డబ్బు కోసం మీ OTP ఎవరికీ చెప్పకండి.",
    hi: "यह सेवा मुफ़्त है। किसी को पैसे न दें, और पैसों के लिए अपना OTP किसी को न बताएं।",
  },
  secureOtp: {
    en: "For your safety, I sent an OTP to your registered mobile. Please say the 6 digits.",
    te: "మీ భద్రత కోసం, మీ నమోదైన మొబైల్‌కు OTP పంపాను. దయచేసి ఆ 6 అంకెలు చెప్పండి.",
    hi: "आपकी सुरक्षा के लिए, मैंने आपके रजिस्टर्ड मोबाइल पर OTP भेजा है। कृपया 6 अंक बोलिए।",
  },
  reporterOtp: {
    en: "To prevent false reports, I sent an OTP to your mobile. Please say the 6 digits.",
    te: "తప్పుడు నమోదులు ఆపడానికి, మీ మొబైల్‌కు OTP పంపాను. దయచేసి ఆ 6 అంకెలు చెప్పండి.",
    hi: "झूठी सूचनाओं को रोकने के लिए, मैंने आपके मोबाइल पर OTP भेजा है। कृपया 6 अंक बोलिए।",
  },
  otpLocked: {
    en: "The OTP did not match three times. For safety, please try again later or visit the office.",
    te: "OTP మూడుసార్లు సరిపోలలేదు. భద్రత కోసం, తర్వాత ప్రయత్నించండి లేదా కార్యాలయానికి వెళ్లండి.",
    hi: "OTP तीन बार मेल नहीं खाया। सुरक्षा के लिए, बाद में कोशिश करें या दफ़्तर जाएं।",
  },
  otpOk: { en: "Verified. Thank you.", te: "ధృవీకరించబడింది. ధన్యవాదాలు.", hi: "सत्यापित। धन्यवाद।" },
  deathCertAsk: {
    en: "Please say the death certificate registration number. If you don't have it yet, say no.",
    te: "దయచేసి మరణ ధృవీకరణ పత్రం రిజిస్ట్రేషన్ నంబర్ చెప్పండి. ఇంకా లేకపోతే, లేదు అని చెప్పండి.",
    hi: "कृपया मृत्यु प्रमाणपत्र का पंजीकरण नंबर बोलिए। अगर अभी नहीं है, तो नहीं बोलिए।",
  },
  deathLimit: {
    en: "Too many death reports were made from this phone today. For safety, please visit the panchayat or pension office.",
    te: "ఈ ఫోన్ నుంచి ఈరోజు చాలా మరణ నమోదులు అయ్యాయి. భద్రత కోసం, పంచాయతీ లేదా పింఛను కార్యాలయానికి వెళ్లండి.",
    hi: "इस फ़ोन से आज बहुत सारी मृत्यु सूचनाएं दी गई हैं। सुरक्षा के लिए, पंचायत या पेंशन दफ़्तर जाएं।",
  },
  deathSafeguard: {
    en: "To stop false reports, the pension is not stopped at once. The certificate is checked, an SMS goes to the pensioner's registered mobile, and anyone can object within 7 days.",
    te: "తప్పుడు నమోదులు ఆపడానికి, పింఛను వెంటనే ఆపరు. సర్టిఫికెట్ తనిఖీ చేస్తారు, పింఛనుదారు నమోదైన మొబైల్‌కు SMS వెళ్తుంది, 7 రోజుల్లో ఎవరైనా అభ్యంతరం చెప్పవచ్చు.",
    hi: "झूठी सूचनाएं रोकने के लिए, पेंशन तुरंत बंद नहीं होती। प्रमाणपत्र जांचा जाता है, पेंशनभोगी के रजिस्टर्ड मोबाइल पर SMS जाता है, और 7 दिनों में कोई भी आपत्ति कर सकता है।",
  },
  deathNoCert: {
    en: "Without the certificate, this report stays on hold. Please get it from the panchayat or municipality.",
    te: "సర్టిఫికెట్ లేకుండా, ఈ నమోదు నిలిపి ఉంచబడుతుంది. పంచాయతీ లేదా మున్సిపాలిటీ నుంచి తీసుకోండి.",
    hi: "प्रमाणपत्र के बिना, यह सूचना रोक कर रखी जाएगी। पंचायत या नगरपालिका से प्रमाणपत्र लें।",
  },
  sgTitle: { en: "Fraud safeguards", te: "మోసం నివారణ రక్షణలు", hi: "धोखाधड़ी से सुरक्षा" },
  sgReported: { en: "Report recorded, reporter verified by OTP", te: "నమోదైంది, నమోదు చేసినవారు OTP తో ధృవీకరించబడ్డారు", hi: "सूचना दर्ज, सूचना देने वाले का OTP से सत्यापन" },
  sgCert: { en: "Death certificate checked with the civil register", te: "మరణ ధృవీకరణ పత్రం పౌర రిజిస్టర్‌తో తనిఖీ", hi: "मृत्यु प्रमाणपत्र की नागरिक रजिस्टर से जांच" },
  sgCertWaiting: { en: "Waiting for the death certificate", te: "మరణ ధృవీకరణ పత్రం కోసం వేచి ఉంది", hi: "मृत्यु प्रमाणपत्र का इंतज़ार" },
  sgSms: { en: "SMS sent to the pensioner's registered mobile", te: "పింఛనుదారు నమోదైన మొబైల్‌కు SMS", hi: "पेंशनभोगी के रजिस्टर्ड मोबाइल पर SMS" },
  sgObjection: { en: "7-day window for anyone to object", te: "అభ్యంతరాలకు 7 రోజుల సమయం", hi: "आपत्ति के लिए 7 दिन का समय" },
  sgStopped: { en: "Pension stopped correctly", te: "పింఛను సరిగ్గా ఆపబడుతుంది", hi: "पेंशन सही तरीके से बंद" },

  // ------------------------------------------------------------ offline
  offlineMode: {
    en: "No internet. Voice listening needs internet, so please tap or type your answers. Everything else works.",
    te: "ఇంటర్నెట్ లేదు. వినడానికి ఇంటర్నెట్ కావాలి, కాబట్టి మీ సమాధానాలు నొక్కండి లేదా టైప్ చేయండి. మిగతావన్నీ పనిచేస్తాయి.",
    hi: "इंटरनेट नहीं है। सुनने के लिए इंटरनेट चाहिए, इसलिए अपने जवाब दबाएं या टाइप करें। बाकी सब काम करता है।",
  },
  backOnline: {
    en: "Internet is back. You can speak again.",
    te: "ఇంటర్నెట్ వచ్చింది. మళ్ళీ మాట్లాడవచ్చు.",
    hi: "इंटरनेट वापस आ गया। आप फिर से बोल सकते हैं।",
  },
  offlineShort: { en: "Offline: tap your answer", te: "ఆఫ్‌లైన్: సమాధానం నొక్కండి", hi: "ऑफ़लाइन: जवाब दबाएं" },
  offlineVoiceTip: {
    en: "Tip: to hear the app without internet, download the Telugu or Hindi voice in phone Settings, Text-to-speech.",
    te: "చిట్కా: ఇంటర్నెట్ లేకుండా వినడానికి, ఫోన్ సెట్టింగ్స్, టెక్స్ట్-టు-స్పీచ్‌లో తెలుగు వాయిస్ డౌన్‌లోడ్ చేయండి.",
    hi: "सुझाव: बिना इंटरनेट सुनने के लिए, फ़ोन सेटिंग्स, टेक्स्ट-टू-स्पीच में हिंदी आवाज़ डाउनलोड करें।",
  },

  backToMenu: { en: "Say menu to go back, or repeat to hear it again.", te: "వెనక్కి వెళ్లడానికి మెనూ, మళ్ళీ వినడానికి మళ్ళీ అని చెప్పండి.", hi: "वापस जाने के लिए मेनू, दोबारा सुनने के लिए दोबारा बोलिए।" },
};

let current = "en";
export function setLang(lang) {
  current = lang;
}
export function getLang() {
  return current;
}

/** Look up a string in the current (or given) language and fill {placeholders}. */
export function t(key, vars = {}, lang = current) {
  const entry = STRINGS[key];
  if (!entry) return key;
  let s = entry[lang] ?? entry.en;
  for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/** Pick the current language from a {en, te, hi} object. */
export function pick(obj, lang = current) {
  return obj?.[lang] ?? obj?.en ?? "";
}

/** Indian number format: 150000 -> "1,50,000". */
export function inr(n) {
  return Number(n).toLocaleString("en-IN");
}
