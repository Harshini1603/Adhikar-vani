// Scheme catalogue and eligibility rules for Adhikar Vani.
//
// IMPORTANT: Rules and amounts are simplified summaries of publicly announced
// scheme rules and change often. Every result is phrased as "you MAY be
// eligible" and the user is always told to confirm with the office. Before any
// real-world use, each entry must be re-checked against the official source.
// `asOf` records when the summary was last reviewed.

export const DATA_AS_OF = "Nov 2026";

// Documents a person may need to carry. Keyed so that checklists can be de-duplicated.
export const DOCUMENTS = {
  aadhaar: { en: "Aadhaar card", te: "ఆధార్ కార్డు", hi: "आधार कार्ड" },
  ration: { en: "Ration card", te: "రేషన్ కార్డు", hi: "राशन कार्ड" },
  bank: { en: "Bank or post office passbook", te: "బ్యాంకు లేదా పోస్టాఫీసు పాస్‌బుక్", hi: "बैंक या डाकघर पासबुक" },
  age: { en: "Age proof (Aadhaar, voter ID or school certificate)", te: "వయస్సు రుజువు (ఆధార్, ఓటర్ ఐడీ లేదా స్కూల్ సర్టిఫికెట్)", hi: "उम्र का सबूत (आधार, वोटर आईडी या स्कूल प्रमाणपत्र)" },
  photo: { en: "Two passport-size photos", te: "రెండు పాస్‌పోర్ట్ సైజు ఫోటోలు", hi: "दो पासपोर्ट साइज़ फोटो" },
  spouseDeath: { en: "Husband's or wife's death certificate", te: "భర్త లేదా భార్య మరణ ధృవీకరణ పత్రం", hi: "पति या पत्नी का मृत्यु प्रमाणपत्र" },
  disability: { en: "Disability certificate (SADAREM or UDID card)", te: "వికలాంగ ధృవీకరణ పత్రం (సదరం లేదా UDID కార్డు)", hi: "विकलांगता प्रमाणपत्र (सदरम या UDID कार्ड)" },
  land: { en: "Land record (pattadar passbook)", te: "భూమి పత్రం (పట్టాదారు పాస్‌బుక్)", hi: "ज़मीन का कागज़ (पट्टादार पासबुक)" },
  income: { en: "Income certificate", te: "ఆదాయ ధృవీకరణ పత్రం", hi: "आय प्रमाणपत्र" },
  mobile: { en: "Mobile phone linked to Aadhaar", te: "ఆధార్‌తో లింక్ అయిన మొబైల్ ఫోన్", hi: "आधार से जुड़ा मोबाइल फोन" },
  address: { en: "Address proof", te: "చిరునామా రుజువు", hi: "पते का सबूत" },
};

const isLowIncome = (p) => p.ration === "bpl" || p.ration === "aay";
const between = (n, lo, hi) => n >= lo && n <= hi;

// Each scheme: id, level (central/state), state (TS/AP or null), name, benefit,
// where (where to apply), docs, source, eligible(profile) -> boolean.
export const SCHEMES = [
  // ---------------- Central schemes ----------------
  {
    id: "pmjay_vay_vandana",
    level: "central",
    name: {
      en: "Ayushman Vay Vandana card",
      te: "ఆయుష్మాన్ వయ వందన కార్డు",
      hi: "आयुष्मान वय वंदना कार्ड",
    },
    benefit: {
      en: "Free hospital treatment up to 5 lakh rupees a year for everyone aged 70 or above, whatever the income.",
      te: "70 ఏళ్లు పైబడిన ప్రతి ఒక్కరికీ, ఆదాయంతో సంబంధం లేకుండా, ఏడాదికి 5 లక్షల రూపాయల వరకు ఉచిత ఆసుపత్రి చికిత్స.",
      hi: "70 साल या उससे ज़्यादा उम्र के हर व्यक्ति को, आय चाहे जो हो, साल में 5 लाख रुपये तक मुफ़्त अस्पताल इलाज।",
    },
    where: {
      en: "Any empanelled hospital, Common Service Centre, or the Ayushman app",
      te: "ఏదైనా అనుబంధ ఆసుపత్రి, మీ సేవ / కామన్ సర్వీస్ సెంటర్, లేదా ఆయుష్మాన్ యాప్",
      hi: "कोई भी सूचीबद्ध अस्पताल, कॉमन सर्विस सेंटर, या आयुष्मान ऐप",
    },
    docs: ["aadhaar", "mobile"],
    source: "https://beneficiary.nha.gov.in",
    eligible: (p) => p.age >= 70,
  },
  {
    id: "pmjay",
    level: "central",
    name: {
      en: "Ayushman Bharat PM-JAY health card",
      te: "ఆయుష్మాన్ భారత్ PM-JAY ఆరోగ్య కార్డు",
      hi: "आयुष्मान भारत PM-JAY हेल्थ कार्ड",
    },
    benefit: {
      en: "Free hospital treatment up to 5 lakh rupees a year per family, if your family is on the government list.",
      te: "మీ కుటుంబం ప్రభుత్వ జాబితాలో ఉంటే, కుటుంబానికి ఏడాదికి 5 లక్షల రూపాయల వరకు ఉచిత ఆసుపత్రి చికిత్స.",
      hi: "अगर आपका परिवार सरकारी सूची में है, तो हर परिवार को साल में 5 लाख रुपये तक मुफ़्त अस्पताल इलाज।",
    },
    where: {
      en: "Common Service Centre or empanelled hospital",
      te: "మీ సేవ / కామన్ సర్వీస్ సెంటర్ లేదా అనుబంధ ఆసుపత్రి",
      hi: "कॉमन सर्विस सेंटर या सूचीबद्ध अस्पताल",
    },
    docs: ["aadhaar", "ration"],
    source: "https://beneficiary.nha.gov.in",
    eligible: (p) => p.age < 70 && isLowIncome(p),
  },
  {
    id: "ignoaps",
    level: "central",
    name: {
      en: "Indira Gandhi National Old Age Pension",
      te: "ఇందిరా గాంధీ జాతీయ వృద్ధాప్య పింఛను",
      hi: "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन",
    },
    benefit: {
      en: "Monthly pension for people aged 60 or above from poor families. The state adds its own amount.",
      te: "పేద కుటుంబాల్లో 60 ఏళ్లు పైబడిన వారికి నెలవారీ పింఛను. రాష్ట్రం కూడా తన వాటా కలుపుతుంది.",
      hi: "गरीब परिवारों के 60 साल या उससे ज़्यादा उम्र के लोगों को हर महीने पेंशन। राज्य भी अपनी राशि जोड़ता है।",
    },
    where: { en: "Gram panchayat or block office", te: "గ్రామ పంచాయతీ లేదా మండల కార్యాలయం", hi: "ग्राम पंचायत या ब्लॉक कार्यालय" },
    docs: ["aadhaar", "ration", "age", "bank", "photo"],
    source: "https://nsap.nic.in",
    // In Telangana and Andhra Pradesh this central share is paid through the state pension.
    eligible: (p) => p.state === "OTHER" && p.age >= 60 && isLowIncome(p),
  },
  {
    id: "ignwps",
    level: "central",
    name: {
      en: "Indira Gandhi National Widow Pension",
      te: "ఇందిరా గాంధీ జాతీయ వితంతు పింఛను",
      hi: "इंदिरा गांधी राष्ट्रीय विधवा पेंशन",
    },
    benefit: {
      en: "Monthly pension for widows aged 40 to 79 from poor families. The state adds its own amount.",
      te: "పేద కుటుంబాల్లో 40 నుండి 79 ఏళ్ల వితంతువులకు నెలవారీ పింఛను. రాష్ట్రం కూడా తన వాటా కలుపుతుంది.",
      hi: "गरीब परिवारों की 40 से 79 साल की विधवाओं को हर महीने पेंशन। राज्य भी अपनी राशि जोड़ता है।",
    },
    where: { en: "Gram panchayat or block office", te: "గ్రామ పంచాయతీ లేదా మండల కార్యాలయం", hi: "ग्राम पंचायत या ब्लॉक कार्यालय" },
    docs: ["aadhaar", "ration", "spouseDeath", "bank", "photo"],
    source: "https://nsap.nic.in",
    eligible: (p) => p.state === "OTHER" && p.widowed && p.gender === "f" && between(p.age, 40, 79) && isLowIncome(p),
  },
  {
    id: "igndps",
    level: "central",
    name: {
      en: "Indira Gandhi National Disability Pension",
      te: "ఇందిరా గాంధీ జాతీయ వికలాంగుల పింఛను",
      hi: "इंदिरा गांधी राष्ट्रीय विकलांगता पेंशन",
    },
    benefit: {
      en: "Monthly pension for people aged 18 to 79 with 80 percent or more disability, from poor families.",
      te: "పేద కుటుంబాల్లో 80 శాతం లేదా అంతకంటే ఎక్కువ వైకల్యం ఉన్న 18 నుండి 79 ఏళ్ల వారికి నెలవారీ పింఛను.",
      hi: "गरीब परिवारों के 18 से 79 साल के लोगों को, जिनकी विकलांगता 80 प्रतिशत या ज़्यादा है, हर महीने पेंशन।",
    },
    where: { en: "Gram panchayat or block office", te: "గ్రామ పంచాయతీ లేదా మండల కార్యాలయం", hi: "ग्राम पंचायत या ब्लॉक कार्यालय" },
    docs: ["aadhaar", "ration", "disability", "bank", "photo"],
    source: "https://nsap.nic.in",
    eligible: (p) => p.state === "OTHER" && p.disability >= 80 && between(p.age, 18, 79) && isLowIncome(p),
  },
  {
    id: "pmkisan",
    level: "central",
    name: { en: "PM-KISAN", te: "పీఎం కిసాన్", hi: "पीएम किसान" },
    benefit: {
      en: "6,000 rupees a year, paid in three instalments, to farmer families who own farm land.",
      te: "సొంత వ్యవసాయ భూమి ఉన్న రైతు కుటుంబాలకు ఏడాదికి 6,000 రూపాయలు, మూడు విడతల్లో.",
      hi: "जिन किसान परिवारों के पास खेती की ज़मीन है, उन्हें साल में 6,000 रुपये, तीन किस्तों में।",
    },
    where: { en: "Agriculture office, Common Service Centre, or pmkisan.gov.in", te: "వ్యవసాయ కార్యాలయం, మీ సేవ కేంద్రం, లేదా pmkisan.gov.in", hi: "कृषि कार्यालय, कॉमन सर्विस सेंटर, या pmkisan.gov.in" },
    docs: ["aadhaar", "land", "bank", "mobile"],
    source: "https://pmkisan.gov.in",
    eligible: (p) => p.work === "farmer" && p.age >= 18,
  },
  {
    id: "pmkmy",
    level: "central",
    name: { en: "PM Kisan Maandhan pension", te: "పీఎం కిసాన్ మాన్‌ధన్ పింఛను", hi: "पीएम किसान मानधन पेंशन" },
    benefit: {
      en: "For small farmers aged 18 to 40: pay a small monthly amount now and get 3,000 rupees a month after age 60.",
      te: "18 నుండి 40 ఏళ్ల చిన్న రైతులకు: ఇప్పుడు నెలకు కొద్ది మొత్తం కడితే, 60 ఏళ్ల తర్వాత నెలకు 3,000 రూపాయల పింఛను.",
      hi: "18 से 40 साल के छोटे किसानों के लिए: अभी हर महीने थोड़ी राशि जमा करें और 60 साल के बाद हर महीने 3,000 रुपये पाएं।",
    },
    where: { en: "Common Service Centre", te: "మీ సేవ / కామన్ సర్వీస్ సెంటర్", hi: "कॉमन सर्विस सेंटर" },
    docs: ["aadhaar", "land", "bank"],
    source: "https://maandhan.in",
    eligible: (p) => p.work === "farmer" && between(p.age, 18, 40),
  },
  {
    id: "pmsym",
    level: "central",
    name: { en: "PM Shram Yogi Maandhan pension", te: "పీఎం శ్రమ యోగి మాన్‌ధన్ పింఛను", hi: "पीएम श्रम योगी मानधन पेंशन" },
    benefit: {
      en: "For daily-wage and unorganised workers aged 18 to 40: pay a small monthly amount now and get 3,000 rupees a month after age 60.",
      te: "18 నుండి 40 ఏళ్ల రోజువారీ కూలీలు, అసంఘటిత కార్మికులకు: ఇప్పుడు నెలకు కొద్ది మొత్తం కడితే, 60 ఏళ్ల తర్వాత నెలకు 3,000 రూపాయల పింఛను.",
      hi: "18 से 40 साल के दिहाड़ी और असंगठित मज़दूरों के लिए: अभी हर महीने थोड़ी राशि जमा करें और 60 साल के बाद हर महीने 3,000 रुपये पाएं।",
    },
    where: { en: "Common Service Centre", te: "మీ సేవ / కామన్ సర్వీస్ సెంటర్", hi: "कॉमन सर्विस सेंटर" },
    docs: ["aadhaar", "bank"],
    source: "https://maandhan.in",
    eligible: (p) => p.work === "worker" && between(p.age, 18, 40),
  },
  {
    id: "pmsby",
    level: "central",
    name: { en: "PM Suraksha Bima accident insurance", te: "పీఎం సురక్ష బీమా ప్రమాద బీమా", hi: "पीएम सुरक्षा बीमा दुर्घटना बीमा" },
    benefit: {
      en: "Accident insurance of 2 lakh rupees for just 20 rupees a year, for anyone aged 18 to 70 with a bank account.",
      te: "బ్యాంకు ఖాతా ఉన్న 18 నుండి 70 ఏళ్ల వారికి, ఏడాదికి కేవలం 20 రూపాయలకే 2 లక్షల రూపాయల ప్రమాద బీమా.",
      hi: "बैंक खाते वाले 18 से 70 साल के किसी भी व्यक्ति के लिए, साल में सिर्फ़ 20 रुपये में 2 लाख रुपये का दुर्घटना बीमा।",
    },
    where: { en: "Your bank branch", te: "మీ బ్యాంకు శాఖ", hi: "आपकी बैंक शाखा" },
    docs: ["aadhaar", "bank"],
    source: "https://jansuraksha.gov.in",
    eligible: (p) => between(p.age, 18, 70),
  },
  {
    id: "nfsa_ration",
    level: "central",
    name: { en: "Ration card under the Food Security Act", te: "ఆహార భద్రత చట్టం కింద రేషన్ కార్డు", hi: "खाद्य सुरक्षा कानून के तहत राशन कार्ड" },
    benefit: {
      en: "If your family income is low, you can apply for a ration card and get free food grain every month.",
      te: "మీ కుటుంబ ఆదాయం తక్కువగా ఉంటే, రేషన్ కార్డుకు దరఖాస్తు చేసి ప్రతి నెలా ఉచిత బియ్యం పొందవచ్చు.",
      hi: "अगर आपके परिवार की आय कम है, तो आप राशन कार्ड के लिए आवेदन करके हर महीने मुफ़्त अनाज पा सकते हैं।",
    },
    where: { en: "Tahsildar office or ward / village secretariat", te: "తహసీల్దార్ కార్యాలయం లేదా గ్రామ / వార్డు సచివాలయం", hi: "तहसील कार्यालय या ग्राम / वार्ड सचिवालय" },
    docs: ["aadhaar", "income", "address", "photo"],
    source: "https://nfsa.gov.in",
    eligible: (p) => p.ration === "none",
  },

  // ---------------- Telangana ----------------
  {
    id: "ts_aasara",
    level: "state",
    state: "TS",
    name: { en: "Telangana Aasara pension", te: "తెలంగాణ ఆసరా పింఛను", hi: "तेलंगाना आसरा पेंशन" },
    benefit: {
      en: "Monthly pension for elders aged 57 or above, widows and people with 40 percent or more disability from poor families. People with disability get a higher amount. Only one Aasara pension per person.",
      te: "పేద కుటుంబాల్లో 57 ఏళ్లు పైబడిన వృద్ధులు, వితంతువులు, 40 శాతం లేదా అంతకంటే ఎక్కువ వైకల్యం ఉన్న వారికి నెలవారీ పింఛను. వికలాంగులకు ఎక్కువ మొత్తం వస్తుంది. ఒక్కరికి ఒక్క ఆసరా పింఛను మాత్రమే.",
      hi: "गरीब परिवारों के 57 साल या उससे ज़्यादा उम्र के बुज़ुर्गों, विधवाओं और 40 प्रतिशत या ज़्यादा विकलांगता वाले लोगों को हर महीने पेंशन। विकलांग लोगों को ज़्यादा राशि मिलती है। एक व्यक्ति को एक ही आसरा पेंशन।",
    },
    where: { en: "Gram panchayat secretary, municipal office, or MPDO office", te: "గ్రామ పంచాయతీ కార్యదర్శి, మున్సిపల్ కార్యాలయం లేదా ఎంపీడీఓ కార్యాలయం", hi: "ग्राम पंचायत सचिव, नगरपालिका कार्यालय या एमपीडीओ कार्यालय" },
    docs: ["aadhaar", "ration", "age", "bank", "photo"],
    extraDocs: (p) => [p.widowed && p.gender === "f" ? "spouseDeath" : null, p.disability >= 40 ? "disability" : null],
    source: "https://aasara.telangana.gov.in",
    eligible: (p) => p.state === "TS" && isLowIncome(p) && (p.age >= 57 || (p.widowed && p.gender === "f" && p.age >= 18) || p.disability >= 40),
  },
  {
    id: "ts_aarogyasri",
    level: "state",
    state: "TS",
    name: { en: "Rajiv Aarogyasri health scheme", te: "రాజీవ్ ఆరోగ్యశ్రీ", hi: "राजीव आरोग्यश्री स्वास्थ्य योजना" },
    benefit: {
      en: "Free treatment up to 10 lakh rupees a year per family in network hospitals, for families with a white ration card.",
      te: "తెల్ల రేషన్ కార్డు ఉన్న కుటుంబాలకు, నెట్‌వర్క్ ఆసుపత్రుల్లో కుటుంబానికి ఏడాదికి 10 లక్షల రూపాయల వరకు ఉచిత చికిత్స.",
      hi: "सफ़ेद राशन कार्ड वाले परिवारों को नेटवर्क अस्पतालों में हर परिवार को साल में 10 लाख रुपये तक मुफ़्त इलाज।",
    },
    where: { en: "Aarogyamithra desk at any network hospital", te: "ఏదైనా నెట్‌వర్క్ ఆసుపత్రిలో ఆరోగ్యమిత్ర కౌంటర్", hi: "किसी भी नेटवर्क अस्पताल में आरोग्यमित्र काउंटर" },
    docs: ["aadhaar", "ration"],
    source: "https://aarogyasri.telangana.gov.in",
    eligible: (p) => p.state === "TS" && isLowIncome(p),
  },
  {
    id: "ts_rythu_bharosa",
    level: "state",
    state: "TS",
    name: { en: "Rythu Bharosa farmer support", te: "రైతు భరోసా", hi: "रैतु भरोसा किसान सहायता" },
    benefit: {
      en: "Investment support for each acre of farm land, paid every season to farmers with a pattadar passbook.",
      te: "పట్టాదారు పాస్‌బుక్ ఉన్న రైతులకు ప్రతి సీజన్‌లో ఎకరానికి పెట్టుబడి సాయం.",
      hi: "पट्टादार पासबुक वाले किसानों को हर मौसम में प्रति एकड़ खेती के लिए निवेश सहायता।",
    },
    where: { en: "Agriculture Extension Officer (AEO) or Rythu Vedika", te: "వ్యవసాయ విస్తరణ అధికారి (AEO) లేదా రైతు వేదిక", hi: "कृषि विस्तार अधिकारी (AEO) या रैतु वेदिका" },
    docs: ["aadhaar", "land", "bank"],
    source: "Telangana Agriculture Department",
    eligible: (p) => p.state === "TS" && p.work === "farmer",
  },
  {
    id: "ts_mahalakshmi",
    level: "state",
    state: "TS",
    name: { en: "Mahalakshmi free bus travel", te: "మహాలక్ష్మి ఉచిత బస్సు ప్రయాణం", hi: "महालक्ष्मी मुफ़्त बस यात्रा" },
    benefit: {
      en: "Free travel for women in Telangana RTC ordinary and express buses within the state.",
      te: "రాష్ట్రంలో తెలంగాణ ఆర్టీసీ పల్లెవెలుగు, ఎక్స్‌ప్రెస్ బస్సుల్లో మహిళలకు ఉచిత ప్రయాణం.",
      hi: "राज्य के अंदर तेलंगाना आरटीसी की साधारण और एक्सप्रेस बसों में महिलाओं के लिए मुफ़्त यात्रा।",
    },
    where: { en: "Show your Aadhaar card to the bus conductor", te: "బస్సు కండక్టర్‌కు మీ ఆధార్ కార్డు చూపించండి", hi: "बस कंडक्टर को अपना आधार कार्ड दिखाएं" },
    docs: ["aadhaar"],
    source: "TGSRTC",
    eligible: (p) => p.state === "TS" && p.gender === "f",
  },

  // ---------------- Andhra Pradesh ----------------
  {
    id: "ap_ntr_bharosa",
    level: "state",
    state: "AP",
    name: { en: "NTR Bharosa pension", te: "ఎన్టీఆర్ భరోసా పింఛను", hi: "एनटीआर भरोसा पेंशन" },
    benefit: {
      en: "Monthly pension, delivered at home, for elders aged 60 or above, widows and people with 40 percent or more disability from poor families. People with disability get a higher amount.",
      te: "పేద కుటుంబాల్లో 60 ఏళ్లు పైబడిన వృద్ధులు, వితంతువులు, 40 శాతం లేదా అంతకంటే ఎక్కువ వైకల్యం ఉన్న వారికి ఇంటి వద్దకే నెలవారీ పింఛను. వికలాంగులకు ఎక్కువ మొత్తం వస్తుంది.",
      hi: "गरीब परिवारों के 60 साल या उससे ज़्यादा उम्र के बुज़ुर्गों, विधवाओं और 40 प्रतिशत या ज़्यादा विकलांगता वाले लोगों को घर पर हर महीने पेंशन। विकलांग लोगों को ज़्यादा राशि मिलती है।",
    },
    where: { en: "Village or ward secretariat", te: "గ్రామ లేదా వార్డు సచివాలయం", hi: "ग्राम या वार्ड सचिवालय" },
    docs: ["aadhaar", "ration", "age", "bank", "photo"],
    extraDocs: (p) => [p.widowed && p.gender === "f" ? "spouseDeath" : null, p.disability >= 40 ? "disability" : null],
    source: "https://sspensions.ap.gov.in",
    eligible: (p) => p.state === "AP" && isLowIncome(p) && (p.age >= 60 || (p.widowed && p.gender === "f" && p.age >= 18) || p.disability >= 40),
  },
  {
    id: "ap_ntr_vaidya_seva",
    level: "state",
    state: "AP",
    name: { en: "Dr. NTR Vaidya Seva health scheme", te: "డా. ఎన్టీఆర్ వైద్య సేవ", hi: "डॉ. एनटीआर वैद्य सेवा स्वास्थ्य योजना" },
    benefit: {
      en: "Free cashless treatment in network hospitals for families with a white rice card.",
      te: "తెల్ల రేషన్ కార్డు ఉన్న కుటుంబాలకు నెట్‌వర్క్ ఆసుపత్రుల్లో ఉచిత నగదు రహిత చికిత్స.",
      hi: "सफ़ेद राशन कार्ड वाले परिवारों को नेटवर्क अस्पतालों में मुफ़्त कैशलेस इलाज।",
    },
    where: { en: "Vaidya Mithra desk at any network hospital", te: "ఏదైనా నెట్‌వర్క్ ఆసుపత్రిలో వైద్య మిత్ర కౌంటర్", hi: "किसी भी नेटवर्क अस्पताल में वैद्य मित्र काउंटर" },
    docs: ["aadhaar", "ration"],
    source: "Dr. NTR Vaidya Seva Trust, Andhra Pradesh",
    eligible: (p) => p.state === "AP" && isLowIncome(p),
  },
  {
    id: "ap_annadata_sukhibhava",
    level: "state",
    state: "AP",
    name: { en: "Annadata Sukhibhava farmer support", te: "అన్నదాత సుఖీభవ", hi: "अन्नदाता सुखीभव किसान सहायता" },
    benefit: {
      en: "Yearly investment support for farmers, paid together with PM-KISAN.",
      te: "రైతులకు ఏటా పెట్టుబడి సాయం, పీఎం కిసాన్‌తో కలిపి చెల్లిస్తారు.",
      hi: "किसानों को हर साल निवेश सहायता, पीएम किसान के साथ मिलाकर दी जाती है।",
    },
    where: { en: "Rythu Seva Kendram (RSK) or village secretariat", te: "రైతు సేవా కేంద్రం (RSK) లేదా గ్రామ సచివాలయం", hi: "रैतु सेवा केंद्रम (RSK) या ग्राम सचिवालय" },
    docs: ["aadhaar", "land", "bank"],
    source: "Andhra Pradesh Agriculture Department",
    eligible: (p) => p.state === "AP" && p.work === "farmer",
  },
  {
    id: "ap_stree_shakti",
    level: "state",
    state: "AP",
    name: { en: "Stree Shakti free bus travel", te: "స్త్రీ శక్తి ఉచిత బస్సు ప్రయాణం", hi: "स्त्री शक्ति मुफ़्त बस यात्रा" },
    benefit: {
      en: "Free travel for women in APSRTC ordinary and express buses within the state.",
      te: "రాష్ట్రంలో ఏపీఎస్ఆర్టీసీ పల్లెవెలుగు, ఎక్స్‌ప్రెస్ బస్సుల్లో మహిళలకు ఉచిత ప్రయాణం.",
      hi: "राज्य के अंदर APSRTC की साधारण और एक्सप्रेस बसों में महिलाओं के लिए मुफ़्त यात्रा।",
    },
    where: { en: "Show your Aadhaar card to the bus conductor", te: "బస్సు కండక్టర్‌కు మీ ఆధార్ కార్డు చూపించండి", hi: "बस कंडक्टर को अपना आधार कार्ड दिखाएं" },
    docs: ["aadhaar"],
    source: "APSRTC",
    eligible: (p) => p.state === "AP" && p.gender === "f",
  },
];

/**
 * Returns the schemes a profile may be eligible for, state schemes first.
 * profile: { state: 'TS'|'AP'|'OTHER', age: number, gender: 'f'|'m'|'o',
 *            widowed: boolean, disability: number (percent, 0 = none),
 *            work: 'farmer'|'worker'|'other', ration: 'bpl'|'aay'|'apl'|'none' }
 */
export function findSchemes(profile) {
  const matches = SCHEMES.filter((s) => {
    try {
      return s.eligible(profile);
    } catch {
      return false;
    }
  });
  return [...matches.filter((s) => s.level === "state"), ...matches.filter((s) => s.level === "central")];
}

/** De-duplicated list of document keys needed for the matched schemes. */
export function documentChecklist(schemes, profile) {
  const keys = [];
  for (const s of schemes) {
    const extra = s.extraDocs ? s.extraDocs(profile).filter(Boolean) : [];
    for (const k of [...s.docs, ...extra]) if (!keys.includes(k)) keys.push(k);
  }
  return keys;
}
