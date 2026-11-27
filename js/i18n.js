// Every line Adhikar Vani speaks or shows, in Telugu, Hindi and English.
// {name} placeholders are filled in by t(). Telugu and Hindi text should be
// reviewed by native speakers before any real-world use.

export const SPEECH_LANG = { te: "te-IN", hi: "hi-IN", en: "en-IN" };

export const STRINGS = {
  appName: { en: "Adhikar Vani", te: "అధికార్ వాణి", hi: "अधिकार वाणी" },
  tagline: { en: "The voice of your rights", te: "మీ హక్కుల గొంతు", hi: "आपके अधिकारों की आवाज़" },
  start: { en: "Tap to start", te: "ప్రారంభించడానికి నొక్కండి", hi: "शुरू करने के लिए दबाएं" },

  // Language choice is spoken in all three languages, each in its own voice.
  chooseLang: {
    en: "Namaste. Which language would you like? Say Telugu, Hindi, or English.",
    te: "నమస్కారం. మీకు ఏ భాష కావాలి? తెలుగు, హిందీ లేదా ఇంగ్లీష్ అని చెప్పండి.",
    hi: "नमस्ते। आप कौन सी भाषा चाहते हैं? तेलुगु, हिंदी या इंग्लिश बोलिए।",
  },
  welcome: {
    en: "Welcome to Adhikar Vani. I will help you find the government schemes you are entitled to.",
    te: "అధికార్ వాణికి స్వాగతం. మీకు రావలసిన ప్రభుత్వ పథకాలను కనుగొనడంలో నేను సహాయం చేస్తాను.",
    hi: "अधिकार वाणी में आपका स्वागत है। मैं आपको वे सरकारी योजनाएं ढूंढने में मदद करूंगी जिनके आप हकदार हैं।",
  },
  menu: {
    en: "What would you like to do? Say one: check my schemes, life certificate, or report a death.",
    te: "మీరు ఏమి చేయాలనుకుంటున్నారు? ఒకటి చెప్పండి: నా పథకాలు చూడండి, లైఫ్ సర్టిఫికెట్, లేదా మరణం నమోదు.",
    hi: "आप क्या करना चाहते हैं? एक बोलिए: मेरी योजनाएं देखें, जीवन प्रमाण पत्र, या मृत्यु की सूचना।",
  },
  optSchemes: { en: "Check my schemes", te: "నా పథకాలు చూడండి", hi: "मेरी योजनाएं देखें" },
  optLife: { en: "Life certificate", te: "లైఫ్ సర్టిఫికెట్", hi: "जीवन प्रमाण पत्र" },
  optDeath: { en: "Report a death", te: "మరణం నమోదు", hi: "मृत्यु की सूचना" },

  consent: {
    en: "I will ask six short questions. Your answers stay on this phone and are not saved. In the full version, Aadhaar is checked only with your permission, through the official UIDAI OTP. Do you agree? Say yes or no.",
    te: "నేను ఆరు చిన్న ప్రశ్నలు అడుగుతాను. మీ సమాధానాలు ఈ ఫోన్‌లోనే ఉంటాయి, ఎక్కడా దాచబడవు. పూర్తి వెర్షన్‌లో, మీ అనుమతితో మాత్రమే, అధికారిక UIDAI OTP ద్వారా ఆధార్ తనిఖీ చేస్తాం. మీకు సమ్మతమేనా? అవును లేదా కాదు అని చెప్పండి.",
    hi: "मैं छह छोटे सवाल पूछूंगी। आपके जवाब इसी फोन पर रहते हैं और कहीं सेव नहीं होते। पूरे संस्करण में, आधार सिर्फ़ आपकी अनुमति से, आधिकारिक UIDAI OTP के ज़रिए जांचा जाएगा। क्या आप सहमत हैं? हाँ या नहीं बोलिए।",
  },
  aadhaarSim: {
    en: "Thank you. In this demo, the Aadhaar check is simulated. No Aadhaar number is collected.",
    te: "ధన్యవాదాలు. ఈ డెమోలో ఆధార్ తనిఖీ నమూనా మాత్రమే. ఆధార్ నంబర్ తీసుకోవడం లేదు.",
    hi: "धन्यवाद। इस डेमो में आधार जांच सिर्फ़ नमूना है। कोई आधार नंबर नहीं लिया जा रहा।",
  },
  noConsent: {
    en: "No problem. We will continue without Aadhaar. The results are only a guide.",
    te: "పర్వాలేదు. ఆధార్ లేకుండానే కొనసాగుదాం. ఫలితాలు కేవలం మార్గదర్శనం మాత్రమే.",
    hi: "कोई बात नहीं। हम आधार के बिना आगे बढ़ेंगे। नतीजे सिर्फ़ मार्गदर्शन हैं।",
  },

  qState: {
    en: "Which state do you live in? For example, Telangana or Andhra Pradesh.",
    te: "మీరు ఏ రాష్ట్రంలో ఉంటున్నారు? ఉదాహరణకు, తెలంగాణ లేదా ఆంధ్రప్రదేశ్.",
    hi: "आप किस राज्य में रहते हैं? जैसे, तेलंगाना या आंध्र प्रदेश।",
  },
  qAge: {
    en: "Question 1 of 6. How old are you? Say your age in years.",
    te: "ప్రశ్న 1, మొత్తం 6. మీ వయస్సు ఎంత? సంవత్సరాల్లో చెప్పండి.",
    hi: "सवाल 1, कुल 6 में से। आपकी उम्र कितनी है? सालों में बताइए।",
  },
  qGender: {
    en: "Question 2 of 6. Are you a woman or a man?",
    te: "ప్రశ్న 2. మీరు స్త్రీనా, పురుషుడా?",
    hi: "सवाल 2। आप महिला हैं या पुरुष?",
  },
  qWidowed: {
    en: "Question 3 of 6. Has your husband or wife passed away? Say yes or no.",
    te: "ప్రశ్న 3. మీ భర్త లేదా భార్య చనిపోయారా? అవును లేదా లేదు అని చెప్పండి.",
    hi: "सवाल 3। क्या आपके पति या पत्नी का देहांत हो गया है? हाँ या नहीं बोलिए।",
  },
  qDisability: {
    en: "Question 4 of 6. Do you have a disability certificate? Say no, or say the percentage written on it.",
    te: "ప్రశ్న 4. మీకు వికలాంగ ధృవీకరణ పత్రం ఉందా? లేదు అని చెప్పండి, లేదా దానిపై రాసిన శాతం చెప్పండి.",
    hi: "सवाल 4। क्या आपके पास विकलांगता प्रमाणपत्र है? नहीं बोलिए, या उस पर लिखा प्रतिशत बताइए।",
  },
  qDisabilityPct: {
    en: "What percentage is written on the certificate?",
    te: "సర్టిఫికెట్‌పై ఎంత శాతం రాసి ఉంది?",
    hi: "प्रमाणपत्र पर कितना प्रतिशत लिखा है?",
  },
  qWork: {
    en: "Question 5 of 6. What work do you do? Say farmer with own land, daily wage worker, or other.",
    te: "ప్రశ్న 5. మీరు ఏ పని చేస్తారు? సొంత భూమి ఉన్న రైతు, రోజు కూలీ, లేదా ఇతర అని చెప్పండి.",
    hi: "सवाल 5। आप क्या काम करते हैं? अपनी ज़मीन वाले किसान, दिहाड़ी मज़दूर, या अन्य बोलिए।",
  },
  qRation: {
    en: "Question 6 of 6. What ration card does your family have? Say white card, Antyodaya card, pink card, or no card.",
    te: "ప్రశ్న 6. మీ కుటుంబానికి ఏ రేషన్ కార్డు ఉంది? తెల్ల కార్డు, అంత్యోదయ కార్డు, గులాబీ కార్డు, లేదా కార్డు లేదు అని చెప్పండి.",
    hi: "सवाल 6। आपके परिवार के पास कौन सा राशन कार्ड है? सफ़ेद कार्ड, अंत्योदय कार्ड, गुलाबी कार्ड, या कोई कार्ड नहीं, बोलिए।",
  },

  // Button labels for answers
  yes: { en: "Yes", te: "అవును", hi: "हाँ" },
  no: { en: "No", te: "కాదు", hi: "नहीं" },
  woman: { en: "Woman", te: "స్త్రీ", hi: "महिला" },
  man: { en: "Man", te: "పురుషుడు", hi: "पुरुष" },
  otherGender: { en: "Transgender / other", te: "ట్రాన్స్‌జెండర్ / ఇతర", hi: "ट्रांसजेंडर / अन्य" },
  farmer: { en: "Farmer with own land", te: "సొంత భూమి ఉన్న రైతు", hi: "अपनी ज़मीन वाले किसान" },
  worker: { en: "Daily wage worker", te: "రోజు కూలీ", hi: "दिहाड़ी मज़दूर" },
  otherWork: { en: "Other / no work", te: "ఇతర / పని లేదు", hi: "अन्य / कोई काम नहीं" },
  rationBpl: { en: "White card", te: "తెల్ల కార్డు", hi: "सफ़ेद कार्ड" },
  rationAay: { en: "Antyodaya card", te: "అంత్యోదయ కార్డు", hi: "अंत्योदय कार्ड" },
  rationApl: { en: "Pink / other card", te: "గులాబీ / ఇతర కార్డు", hi: "गुलाबी / अन्य कार्ड" },
  rationNone: { en: "No card", te: "కార్డు లేదు", hi: "कोई कार्ड नहीं" },
  noDisability: { en: "No certificate", te: "సర్టిఫికెట్ లేదు", hi: "प्रमाणपत्र नहीं" },
  dis40: { en: "40 to 79 percent", te: "40 నుండి 79 శాతం", hi: "40 से 79 प्रतिशत" },
  dis80: { en: "80 percent or more", te: "80 శాతం లేదా ఎక్కువ", hi: "80 प्रतिशत या ज़्यादा" },
  stateTS: { en: "Telangana", te: "తెలంగాణ", hi: "तेलंगाना" },
  stateAP: { en: "Andhra Pradesh", te: "ఆంధ్రప్రదేశ్", hi: "आंध्र प्रदेश" },
  stateOther: { en: "Another state", te: "వేరే రాష్ట్రం", hi: "कोई और राज्य" },

  // Confirmation: this is how misheard answers get caught.
  confirm: {
    en: "I heard: {value}. Is that right?",
    te: "నేను విన్నది: {value}. సరైనదేనా?",
    hi: "मैंने सुना: {value}। क्या यह सही है?",
  },
  ageValue: { en: "{n} years", te: "{n} సంవత్సరాలు", hi: "{n} साल" },
  pctValue: { en: "{n} percent", te: "{n} శాతం", hi: "{n} प्रतिशत" },
  askAgain: { en: "Sorry about that. Let's try again.", te: "క్షమించండి. మళ్ళీ ప్రయత్నిద్దాం.", hi: "माफ़ कीजिए। फिर से कोशिश करते हैं।" },
  notCaught: {
    en: "Sorry, I didn't catch that.",
    te: "క్షమించండి, నాకు సరిగ్గా వినపడలేదు.",
    hi: "माफ़ कीजिए, मैं ठीक से सुन नहीं पाई।",
  },
  noSpeech: {
    en: "I couldn't hear anything. Please speak a little louder, close to the phone.",
    te: "నాకు ఏమీ వినపడలేదు. దయచేసి ఫోన్ దగ్గరగా, కొంచెం గట్టిగా మాట్లాడండి.",
    hi: "मुझे कुछ सुनाई नहीं दिया। कृपया फोन के पास थोड़ा ज़ोर से बोलिए।",
  },
  tapHint: {
    en: "You can also tap your answer on the screen.",
    te: "మీరు స్క్రీన్‌పై మీ సమాధానాన్ని నొక్కవచ్చు కూడా.",
    hi: "आप स्क्रीन पर अपना जवाब दबा भी सकते हैं।",
  },

  // Results
  resultsIntro: {
    en: "Based on your answers, you may be eligible for {n} schemes. Please confirm at the office before applying.",
    te: "మీ సమాధానాల ప్రకారం, మీరు {n} పథకాలకు అర్హులు కావచ్చు. దరఖాస్తు చేసే ముందు కార్యాలయంలో నిర్ధారించుకోండి.",
    hi: "आपके जवाबों के हिसाब से, आप {n} योजनाओं के लिए पात्र हो सकते हैं। आवेदन से पहले दफ़्तर में पक्का कर लीजिए।",
  },
  resultsNone: {
    en: "I could not find a matching scheme in my list. Please ask at your village or ward office; there may be other schemes for you.",
    te: "నా జాబితాలో సరిపోయే పథకం దొరకలేదు. మీ గ్రామ లేదా వార్డు కార్యాలయంలో అడగండి; మీకు వేరే పథకాలు ఉండవచ్చు.",
    hi: "मेरी सूची में कोई मिलती-जुलती योजना नहीं मिली। अपने गांव या वार्ड कार्यालय में पूछिए; आपके लिए दूसरी योजनाएं हो सकती हैं।",
  },
  schemeLine: { en: "{i}. {name}. {benefit}", te: "{i}. {name}. {benefit}", hi: "{i}. {name}। {benefit}" },
  whereLine: { en: "Where to apply: {where}.", te: "ఎక్కడ దరఖాస్తు చేయాలి: {where}.", hi: "कहां आवेदन करें: {where}।" },
  docsIntro: {
    en: "Bring these documents, so you only need to visit once: {list}.",
    te: "ఒక్కసారి వెళ్తే చాలు అంటే, ఈ పత్రాలు తీసుకెళ్లండి: {list}.",
    hi: "एक ही बार जाना पड़े, इसके लिए ये कागज़ साथ ले जाइए: {list}।",
  },
  afterResults: {
    en: "Say repeat to hear this again, or menu to go back.",
    te: "మళ్ళీ వినాలంటే మళ్ళీ అని, వెనక్కి వెళ్లాలంటే మెనూ అని చెప్పండి.",
    hi: "दोबारा सुनने के लिए दोबारा बोलिए, या वापस जाने के लिए मेनू बोलिए।",
  },
  mayBeEligible: { en: "You may be eligible", te: "మీరు అర్హులు కావచ్చు", hi: "आप पात्र हो सकते हैं" },
  documents: { en: "Documents to bring", te: "తీసుకెళ్లాల్సిన పత్రాలు", hi: "साथ ले जाने वाले कागज़" },
  stateScheme: { en: "State scheme", te: "రాష్ట్ర పథకం", hi: "राज्य योजना" },
  centralScheme: { en: "Central scheme", te: "కేంద్ర పథకం", hi: "केंद्र योजना" },
  source: { en: "Source", te: "మూలం", hi: "स्रोत" },
  repeat: { en: "Repeat", te: "మళ్ళీ", hi: "दोबारा" },
  menuBtn: { en: "Menu", te: "మెనూ", hi: "मेनू" },
  disclaimer: {
    en: "Guidance only. Scheme rules change; confirm with the department before applying. Data reviewed: {asOf}.",
    te: "ఇది మార్గదర్శనం మాత్రమే. పథకాల నియమాలు మారుతుంటాయి; దరఖాస్తు ముందు శాఖతో నిర్ధారించుకోండి. సమాచారం సమీక్షించినది: {asOf}.",
    hi: "यह सिर्फ़ मार्गदर्शन है। योजनाओं के नियम बदलते रहते हैं; आवेदन से पहले विभाग से पक्का करें। जानकारी की समीक्षा: {asOf}।",
  },

  // Life certificate (proof of life)
  lifeIntro: {
    en: "Every pensioner must give a life certificate once a year, or the pension stops. Central government pensioners give it in November; those aged 80 or above can give it from October.",
    te: "ప్రతి పింఛనుదారు ఏడాదికి ఒకసారి లైఫ్ సర్టిఫికెట్ ఇవ్వాలి, లేకపోతే పింఛను ఆగిపోతుంది. కేంద్ర ప్రభుత్వ పింఛనుదారులు నవంబర్‌లో ఇవ్వాలి; 80 ఏళ్లు పైబడిన వారు అక్టోబర్ నుంచే ఇవ్వవచ్చు.",
    hi: "हर पेंशनभोगी को साल में एक बार जीवन प्रमाण पत्र देना होता है, नहीं तो पेंशन रुक जाती है। केंद्र सरकार के पेंशनभोगी नवंबर में देते हैं; 80 साल या उससे ज़्यादा उम्र वाले अक्टूबर से दे सकते हैं।",
  },
  lifeAskPhone: {
    en: "Do you or a family member have a smartphone? Say yes or no.",
    te: "మీకు లేదా మీ కుటుంబంలో ఎవరికైనా స్మార్ట్‌ఫోన్ ఉందా? అవును లేదా లేదు అని చెప్పండి.",
    hi: "क्या आपके या परिवार में किसी के पास स्मार्टफोन है? हाँ या नहीं बोलिए।",
  },
  lifePhoneSteps: {
    en: "You can do it from home with your face. Step 1: install the Jeevan Pramaan app and the Aadhaar Face RD app. Step 2: enter your Aadhaar number and pension details. Step 3: look at the camera and blink. Step 4: you will get an SMS with your certificate ID. Keep it safe.",
    te: "మీ ముఖంతో ఇంటి నుంచే చేయవచ్చు. స్టెప్ 1: జీవన్ ప్రమాణ్ యాప్, ఆధార్ ఫేస్ RD యాప్ ఇన్‌స్టాల్ చేయండి. స్టెప్ 2: మీ ఆధార్ నంబర్, పింఛను వివరాలు నమోదు చేయండి. స్టెప్ 3: కెమెరా వైపు చూసి కళ్ళు ఆర్పండి. స్టెప్ 4: మీ సర్టిఫికెట్ ఐడీతో SMS వస్తుంది. దాన్ని జాగ్రత్తగా ఉంచుకోండి.",
    hi: "आप घर से ही अपने चेहरे से यह कर सकते हैं। पहला: जीवन प्रमाण ऐप और आधार फेस RD ऐप इंस्टॉल करें। दूसरा: अपना आधार नंबर और पेंशन की जानकारी भरें। तीसरा: कैमरे की तरफ़ देखकर पलक झपकाएं। चौथा: आपको प्रमाण पत्र आईडी के साथ SMS आएगा। उसे संभालकर रखें।",
  },
  lifeNoPhone: {
    en: "No problem. The postman can come to your home through India Post Payments Bank's doorstep service, for a small fee. You can also go to your bank, or your village or ward secretariat.",
    te: "పర్వాలేదు. ఇండియా పోస్ట్ పేమెంట్స్ బ్యాంక్ డోర్‌స్టెప్ సేవ ద్వారా, చిన్న రుసుముతో, పోస్ట్‌మ్యాన్ మీ ఇంటికే వస్తారు. మీ బ్యాంకుకు లేదా గ్రామ / వార్డు సచివాలయానికి కూడా వెళ్లవచ్చు.",
    hi: "कोई बात नहीं। इंडिया पोस्ट पेमेंट्स बैंक की डोरस्टेप सेवा से, थोड़े शुल्क पर, डाकिया आपके घर आ सकता है। आप अपने बैंक या ग्राम / वार्ड सचिवालय भी जा सकते हैं।",
  },
  lifeAskDoorstep: {
    en: "Shall I request a postman visit for you? Say yes or no.",
    te: "మీ కోసం పోస్ట్‌మ్యాన్ రావాలని అభ్యర్థించమంటారా? అవును లేదా లేదు అని చెప్పండి.",
    hi: "क्या मैं आपके लिए डाकिये के आने का अनुरोध करूं? हाँ या नहीं बोलिए।",
  },
  lifeDoorstepDone: {
    en: "Done. Your request number is {ref}. This is a demo request, so no postman will actually be sent. In the live version, the post office would call you to fix a time.",
    te: "అయిపోయింది. మీ అభ్యర్థన సంఖ్య {ref}. ఇది డెమో అభ్యర్థన, కాబట్టి నిజంగా పోస్ట్‌మ్యాన్ రారు. నిజమైన వెర్షన్‌లో, సమయం నిర్ణయించడానికి పోస్టాఫీసు మీకు ఫోన్ చేస్తుంది.",
    hi: "हो गया। आपका अनुरोध नंबर {ref} है। यह डेमो अनुरोध है, इसलिए असल में डाकिया नहीं आएगा। असली संस्करण में डाकघर समय तय करने के लिए आपको फोन करेगा।",
  },
  lifeState: {
    en: "If you get a state pension such as Aasara or NTR Bharosa, the state verifies you through the panchayat or secretariat, usually by fingerprint or face at pension distribution.",
    te: "మీకు ఆసరా లేదా ఎన్టీఆర్ భరోసా వంటి రాష్ట్ర పింఛను వస్తుంటే, సాధారణంగా పింఛను పంపిణీ సమయంలో వేలిముద్ర లేదా ముఖం ద్వారా పంచాయతీ లేదా సచివాలయం ధృవీకరిస్తుంది.",
    hi: "अगर आपको आसरा या एनटीआर भरोसा जैसी राज्य पेंशन मिलती है, तो राज्य आमतौर पर पेंशन बांटते समय पंचायत या सचिवालय के ज़रिए अंगूठे या चेहरे से जांच करता है।",
  },

  // Death reporting
  deathIntro: {
    en: "I am sorry for your loss. Reporting a death helps stop the pension correctly, and the family may get support. I will ask three short questions.",
    te: "మీ నష్టానికి చింతిస్తున్నాను. మరణాన్ని నమోదు చేస్తే పింఛను సరిగ్గా ఆగుతుంది, కుటుంబానికి సాయం అందవచ్చు. నేను మూడు చిన్న ప్రశ్నలు అడుగుతాను.",
    hi: "आपके नुकसान का मुझे दुख है। मृत्यु की सूचना देने से पेंशन सही तरीके से बंद होती है, और परिवार को मदद मिल सकती है। मैं तीन छोटे सवाल पूछूंगी।",
  },
  deathName: {
    en: "What was the full name of the person who passed away?",
    te: "చనిపోయిన వ్యక్తి పూర్తి పేరు ఏమిటి?",
    hi: "जिनका देहांत हुआ, उनका पूरा नाम क्या था?",
  },
  deathRelation: {
    en: "What was your relation to them? For example, wife, husband, son or daughter.",
    te: "వారితో మీ సంబంధం ఏమిటి? ఉదాహరణకు, భార్య, భర్త, కొడుకు లేదా కూతురు.",
    hi: "उनसे आपका क्या रिश्ता था? जैसे, पत्नी, पति, बेटा या बेटी।",
  },
  deathWhen: {
    en: "When did they pass away? Say the date, or how many days ago.",
    te: "వారు ఎప్పుడు చనిపోయారు? తేదీ, లేదా ఎన్ని రోజుల క్రితం అని చెప్పండి.",
    hi: "उनका देहांत कब हुआ? तारीख़ बताइए, या कितने दिन पहले।",
  },
  deathConfirm: {
    en: "I will report the death of {name}, on {when}, reported by their {relation}. Is that right?",
    te: "{name} గారి మరణాన్ని, {when} న, వారి {relation} తెలిపినట్లు నమోదు చేస్తాను. సరైనదేనా?",
    hi: "मैं {name} की मृत्यु, {when} को, उनके {relation} द्वारा सूचित, दर्ज करूंगी। क्या यह सही है?",
  },
  deathDone: {
    en: "Recorded. Your reference number is {ref}. This is a demo, so nothing is sent yet. In the live version, this report would reach the pension office within 7 days. Please get the death certificate from the gram panchayat or municipality within 21 days of the death; registration is free in that period.",
    te: "నమోదు చేశాను. మీ రిఫరెన్స్ సంఖ్య {ref}. ఇది డెమో, కాబట్టి ఇంకా ఏమీ పంపలేదు. నిజమైన వెర్షన్‌లో, ఈ సమాచారం 7 రోజుల్లో పింఛను కార్యాలయానికి చేరుతుంది. మరణించిన 21 రోజుల్లోపు గ్రామ పంచాయతీ లేదా మున్సిపాలిటీ నుంచి మరణ ధృవీకరణ పత్రం తీసుకోండి; ఆ సమయంలో నమోదు ఉచితం.",
    hi: "दर्ज हो गया। आपका संदर्भ नंबर {ref} है। यह डेमो है, इसलिए अभी कुछ भेजा नहीं गया। असली संस्करण में यह सूचना 7 दिनों के अंदर पेंशन कार्यालय पहुंचेगी। कृपया मृत्यु के 21 दिनों के अंदर ग्राम पंचायत या नगरपालिका से मृत्यु प्रमाणपत्र लें; उस समय में पंजीकरण मुफ़्त है।",
  },
  deathSpouse: {
    en: "Since you were their spouse, you may be eligible for a widow or family pension. Say menu, then check my schemes, to find out.",
    te: "మీరు వారి జీవిత భాగస్వామి కాబట్టి, మీకు వితంతు లేదా కుటుంబ పింఛను రావచ్చు. తెలుసుకోవడానికి మెనూ అని చెప్పి, నా పథకాలు చూడండి ఎంచుకోండి.",
    hi: "आप उनके जीवनसाथी थे, इसलिए आप विधवा या पारिवारिक पेंशन के पात्र हो सकते हैं। जानने के लिए मेनू बोलिए, फिर मेरी योजनाएं देखें।",
  },
  deathCancelled: {
    en: "Okay, I have not recorded anything. Let's try again.",
    te: "సరే, నేను ఏమీ నమోదు చేయలేదు. మళ్ళీ ప్రయత్నిద్దాం.",
    hi: "ठीक है, मैंने कुछ दर्ज नहीं किया। फिर से कोशिश करते हैं।",
  },

  goodbye: {
    en: "Thank you for using Adhikar Vani.",
    te: "అధికార్ వాణిని ఉపయోగించినందుకు ధన్యవాదాలు.",
    hi: "अधिकार वाणी का इस्तेमाल करने के लिए धन्यवाद।",
  },

  // Status / UI chrome
  listening: { en: "Listening… speak now", te: "వింటున్నాను… ఇప్పుడు మాట్లాడండి", hi: "सुन रही हूँ… अब बोलिए" },
  speaking: { en: "Speaking…", te: "మాట్లాడుతున్నాను…", hi: "बोल रही हूँ…" },
  tapMic: { en: "Tap the mic to answer", te: "సమాధానం చెప్పడానికి మైక్ నొక్కండి", hi: "जवाब देने के लिए माइक दबाएं" },
  youSaid: { en: "You said", te: "మీరు చెప్పింది", hi: "आपने कहा" },
  typeInstead: { en: "Or type here", te: "లేదా ఇక్కడ టైప్ చేయండి", hi: "या यहां टाइप करें" },
  send: { en: "Send", te: "పంపు", hi: "भेजें" },
  noRecognition: {
    en: "This browser cannot listen. Please open Adhikar Vani in Google Chrome. You can still tap or type answers.",
    te: "ఈ బ్రౌజర్ వినలేదు. దయచేసి Google Chromeలో తెరవండి. మీరు సమాధానాలు నొక్కవచ్చు లేదా టైప్ చేయవచ్చు.",
    hi: "यह ब्राउज़र सुन नहीं सकता। कृपया Google Chrome में खोलें। आप जवाब दबा या टाइप कर सकते हैं।",
  },
  noVoice: {
    en: "No voice for this language is installed on this device, so you may hear an English voice or none. Text is shown on screen. Chrome on Android usually has Telugu and Hindi voices.",
    te: "ఈ పరికరంలో ఈ భాషకు వాయిస్ లేదు, కాబట్టి ఇంగ్లీష్ వాయిస్ వినిపించవచ్చు లేదా ఏమీ వినిపించకపోవచ్చు. స్క్రీన్‌పై టెక్స్ట్ చూపిస్తున్నాం.",
    hi: "इस डिवाइस पर इस भाषा की आवाज़ नहीं है, इसलिए अंग्रेज़ी आवाज़ सुनाई दे सकती है या कुछ नहीं। स्क्रीन पर टेक्स्ट दिखाया जा रहा है।",
  },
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
