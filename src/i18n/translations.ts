export type Language = "hi" | "en";

const EN_MONTHS = [
  "January","February","March","April","May","June","July","August","September","October","November","December",
];
const HI_MONTHS = [
  "जनवरी","फरवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर",
];
const EN_DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const HI_DAYS = ["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"];

function parseIsoParts(iso: string) {
  const [datePart, timePart = "00:00:00"] = iso.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);
  const weekdayIdx = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return { year, month, day, hour, minute, weekdayIdx };
}

export function formatLocalizedDate(iso: string, lang: Language): string {
  const { year, month, day } = parseIsoParts(iso);
  if (lang === "hi") return `${day} ${HI_MONTHS[month - 1]} ${year}`;
  return `${EN_MONTHS[month - 1]} ${day}, ${year}`;
}

export function formatLocalizedWeekday(iso: string, lang: Language): string {
  const { weekdayIdx } = parseIsoParts(iso);
  return lang === "hi" ? HI_DAYS[weekdayIdx] : EN_DAYS[weekdayIdx];
}

export function formatLocalizedTime(iso: string, lang: Language): string {
  const { hour, minute } = parseIsoParts(iso);
  const minStr = String(minute).padStart(2, "0");
  if (lang === "hi") {
    let period = "सुबह";
    if (hour >= 12 && hour < 16) period = "दोपहर";
    else if (hour >= 16 && hour < 20) period = "सायं";
    else if (hour >= 20 || hour < 4) period = "रात्रि";
    const hour12 = hour % 12 || 12;
    return `${period} ${hour12}:${minStr} बजे`;
  }
  const ampm = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minStr} ${ampm}`;
}

export function formatLocalizedDayPeriod(iso: string, lang: Language): string {
  const weekday = formatLocalizedWeekday(iso, lang);
  const { hour } = parseIsoParts(iso);
  if (lang === "hi") {
    const period = hour >= 16 ? "सायंकाल" : "प्रातः";
    return `${weekday}, ${period}`;
  }
  const period = hour >= 17 ? "evening" : hour >= 12 ? "afternoon" : "morning";
  return `${weekday} ${period}`;
}

export interface TranslationContent {
  meta: { weddingTitle: string };
  languageSelection: {
    hindiGreeting: string;
    hindiPrompt: string;
    englishGreeting: string;
    englishPrompt: string;
    hindiButton: string;
    englishButton: string;
    countdownHindi: (sec: number) => string;
    countdownEnglish: (sec: number) => string;
    invitationLabel: string;
  };
  switcher: { hindiLabel: string; englishLabel: string; ariaLabel: string };
  envelope: { cordiallyInvited: string; openButton: string; tapHint: string };
  nav: {
    ourStory: string; theCouple: string; fineArt: string; family: string; events: string; venue: string; gallery: string; rsvp: string; confirmAttendance: string; toggleMenu: string; closeMenu: string;
  };
  hero: { togetherWithFamilies: string; requestPleasure: string; weddingCelebration: string; scrollToExplore: string; ampersand: string; blessingLine: string; dateLabel: string };
  story: { eyebrow: string; heading: string; quote: string; items: Array<{ year: string; title: string; description: string }> };
  couple: { eyebrow: string; heading: string; groomLabel: string; brideLabel: string; groomBio: string; brideBio: string; belovedChildOf: string; fatherLabel: string; motherLabel: string };
  doubleExposure: { badge: string; heading: string; description: string; curatedArtwork: string; primaryLayerLabel: string; environmentalLayerLabel: string; inspectorTitle: string; inspectExposures: string; viewModes: { blended: string; primary: string; secondary: string }; exposureBalance: string; subtleOverlay: string; highVibrancy: string; previousPiece: string; nextPiece: string; artworkPrefix: string; blendLabel: string; intensityLabel: string; expandTooltip: string; artworks: Record<"palace-union" | "flora-bloom" | "celestial-vows", { title: string; subtitle: string; poem: string; primaryLabel: string; primaryDescription: string; secondaryLabel: string; secondaryDescription: string }> };
  family: { eyebrow: string; heading: string; quote: string; groomFamilyBadge: string; brideFamilyBadge: string; familyHeadingPrefix: string; familyHeadingSuffix: string; fatherLabel: string; motherLabel: string; contactLabel: string; addressLabel: string };
  events: { eyebrow: string; heading: string; subtitle: string; dateTimeLabel: string; dateLabel: string; timeLabel: string; timeOnwardsSuffix: string; venueLabel: string; addressLabel: string; dressCodeLabel: string; items: Record<"haldi" | "mehendi" | "sangeet" | "wedding" | "reception", { name: string; description: string; dresscode: string }> };
  venue: { eyebrow: string; heading: string; tagline: string; venueLabel: string; addressLabel: string; phoneLabel: string; getDirections: string; eventsAtVenue: string; mapTitle: string };
  gallery: { badge: string; heading: string; subtitle: string; filters: { all: string; portraits: string; prewedding: string; rituals: string }; customizableNote: string; photos: Record<number, { title: string; location: string; caption: string }> };
  countdown: { eyebrow: string; heading: string; subtextPrefix: string; days: string; hours: string; minutes: string; seconds: string; marriedHeadline: string; marriedMessage: string };
  rsvp: { eyebrow: string; heading: string; subtitlePrefix: string; subtitleSuffix: string; thankYouTitle: string; thankYouMessage: string; withLove: string; nameLabel: string; namePlaceholder: string; nameRequired: string; nameMinLength: string; phoneLabel: string; phonePlaceholder: string; phoneRequired: string; phoneMinLength: string; attendingLabel: string; attendingYes: string; attendingNo: string; guestsLabel: string; guestsError: string; messageLabel: string; messagePlaceholder: string; sending: string; submitButton: string; contactEyebrow: string; contactHeading: string; groomSideLabel: string; brideSideLabel: string; whatsappGroom: string; whatsappBride: string; whatsappPrefill: (groom: string, bride: string) => string; quote: string; quoteAuthor: string };
  closing: { quote: string; withLove: string; saveTheDate: string; craftedWith: string; forLabel: string };
  music: { playLabel: string; pauseLabel: string; playingTitle: string; pausedTitle: string; playingSubtitle: string; pausedSubtitle: string };
}

export const translations: Record<Language, TranslationContent> = {
  hi: {
    meta: { weddingTitle: "शुभ विवाह निमंत्रण" },
    languageSelection: {
      hindiGreeting: "॥ श्री गणेशाय नमः ॥",
      hindiPrompt: "दो परिवारों के पावन मिलन के इस शुभ अवसर पर आपका हार्दिक स्वागत है।",
      englishGreeting: "A Celebration of Love & Togetherness",
      englishPrompt: "With the blessings of our families, we invite you to celebrate our special day.",
      hindiButton: "हिंदी में देखें",
      englishButton: "View in English",
      countdownHindi: (sec) => `${sec} सेकंड में हिंदी में निमंत्रण खुलेगा...`,
      countdownEnglish: (sec) => `Invitation will open in Hindi in ${sec} ${sec === 1 ? "second" : "seconds"}...`,
      invitationLabel: "शुभ विवाह निमंत्रण",
    },
    switcher: { hindiLabel: "हिंदी", englishLabel: "English", ariaLabel: "भाषा बदलें" },
    envelope: { cordiallyInvited: "स्नेह सहित आमंत्रण", openButton: "निमंत्रण खोलें", tapHint: "खोलने के लिए स्पर्श करें" },
    nav: {
      ourStory: "हमारी कहानी", theCouple: "वर-वधू", fineArt: "कलात्मक झलक", family: "परिवार", events: "विवाह समारोह", venue: "विवाह स्थल", gallery: "स्मृतियाँ", rsvp: "उपस्थिति", confirmAttendance: "उपस्थिति की पुष्टि करें", toggleMenu: "मेनू खोलें", closeMenu: "मेनू बंद करें",
    },
    hero: {
      togetherWithFamilies: "स्नेह और आशीर्वाद के साथ",
      requestPleasure: "दो परिवारों के पावन मिलन के इस शुभ अवसर पर",
      weddingCelebration: "शुभ विवाह समारोह",
      scrollToExplore: "नीचे स्क्रॉल करें",
      ampersand: "संग",
      blessingLine: "॥ श्री गणेशाय नमः ॥",
      dateLabel: "शुभ तिथि",
    },
    story: {
      eyebrow: "प्रेम की शुरुआत",
      heading: "हमारी कहानी",
      quote: "\"हर प्रेम कहानी सुंदर होती है, पर हमारी हमें सबसे प्रिय है।\"",
      items: [
        { year: "2020", title: "पहली मुलाक़ात", description: "एक शुभ अवसर पर दो मन मिले, और जीवन ने एक नई, सुंदर कहानी लिखनी शुरू कर दी।" },
        { year: "2021", title: "स्नेह का बंधन", description: "बातों, मुस्कानों और साथ बिताए पलों ने इस रिश्ते को विश्वास और अपनापन दिया।" },
        { year: "2023", title: "साथ का वादा", description: "परिवारों के आशीर्वाद और दिल की सहमति से यह रिश्ता जीवनभर के वादे में बदल गया।" },
        { year: "2027", title: "शुभ विवाह", description: "अब दो परिवार एक होकर इस पावन बंधन को आनंद और मंगलकामनाओं के साथ celebrar करने जा रहे हैं।" },
      ],
    },
    couple: {
      eyebrow: "दो दिल, एक बंधन",
      heading: "वर एवं वधू",
      groomLabel: "वर",
      brideLabel: "वधू",
      groomBio: "सादगी, सम्मान और स्नेह से भरे व्यक्तित्व वाले, जो परिवार को अपनी सबसे बड़ी शक्ति मानते हैं।",
      brideBio: "करुणा, मुस्कान और गरिमा से सजी, जो हर रिश्ते में warmth और प्रकाश भर देती हैं।",
      belovedChildOf: "सुपुत्र / सुपुत्री",
      fatherLabel: "पिता",
      motherLabel: "माता",
    },
    doubleExposure: {
      badge: "कलात्मक प्रेम चित्र",
      heading: "डबल एक्सपोज़र कला",
      description: "जहाँ प्रेम, परंपरा और स्मृतियाँ एक सुंदर दृश्य में मिलती हैं।",
      curatedArtwork: "चयनित कलाकृति",
      primaryLayerLabel: "मुख्य चित्र:",
      environmentalLayerLabel: "पृष्ठभूमि:",
      inspectorTitle: "चित्र दृश्य",
      inspectExposures: "परतें देखें",
      viewModes: { blended: "संयुक्त", primary: "मुख्य", secondary: "पृष्ठभूमि" },
      exposureBalance: "संतुलन",
      subtleOverlay: "हल्का",
      highVibrancy: "गहरा",
      previousPiece: "पिछला",
      nextPiece: "अगला",
      artworkPrefix: "कलाकृति",
      blendLabel: "मिश्रण",
      intensityLabel: "तीव्रता",
      expandTooltip: "बड़ा देखें",
      artworks: {
        "palace-union": { title: "महल और मिलन", subtitle: "राजसी विरासत", poem: "परंपरा की दीवारों के बीच प्रेम ने अपना घर पाया।", primaryLabel: "युगल चित्र", primaryDescription: "स्नेहभरा क्षण", secondaryLabel: "राजमहल", secondaryDescription: "विरासत और शान" },
        "flora-bloom": { title: "पुष्प और प्रेम", subtitle: "कोमल भावना", poem: "फूलों की महक जैसी, हमारी कहानी धीरे-धीरे खिली।", primaryLabel: "वर-वधू", primaryDescription: "मधुर मुस्कान", secondaryLabel: "पुष्प सज्जा", secondaryDescription: "उत्सव की सुगंध" },
        "celestial-vows": { title: "तारों तले वचन", subtitle: "अनंत साथ", poem: "तारों ने देखा, और दिलों ने हमेशा साथ निभाने का वचन लिया।", primaryLabel: "साथ", primaryDescription: "एक नई शुरुआत", secondaryLabel: "आकाश", secondaryDescription: "आशीर्वाद की चमक" },
      },
    },
    family: {
      eyebrow: "स्नेह और सम्मान सहित",
      heading: "हमारे परिवार",
      quote: "\"विवाह केवल दो लोगों का नहीं, दो परिवारों के मिलन का मंगल उत्सव है।\"",
      groomFamilyBadge: "वर पक्ष",
      brideFamilyBadge: "वधू पक्ष",
      familyHeadingPrefix: "",
      familyHeadingSuffix: "परिवार",
      fatherLabel: "पिता",
      motherLabel: "माता",
      contactLabel: "संपर्क",
      addressLabel: "पता",
    },
    events: {
      eyebrow: "मंगल समारोह",
      heading: "विवाह कार्यक्रम",
      subtitle: "हर रस्म में प्रेम, परंपरा और परिवार का अपनापन समाया है। आपके स्नेह से यह उत्सव और भी सुंदर होगा।",
      dateTimeLabel: "दिनांक और समय",
      dateLabel: "दिनांक",
      timeLabel: "समय",
      timeOnwardsSuffix: "से",
      venueLabel: "स्थान",
      addressLabel: "पता",
      dressCodeLabel: "वेशभूषा",
      items: {
        haldi: { name: "हल्दी समारोह", description: "हल्दी की सुनहरी रस्म, हँसी, गीत और परिवार के स्नेह के साथ।", dresscode: "पीला / केसरिया" },
        mehendi: { name: "मेहंदी समारोह", description: "मेहंदी की खुशबू, संगीत और सुंदर परंपराओं से सजी शाम।", dresscode: "हरा / पुष्पीय" },
        sangeet: { name: "संगीत संध्या", description: "नृत्य, संगीत और परिवार की खुशी से गूंजती एक यादगार शाम।", dresscode: "फेस्टिव / इंडो-वेस्टर्न" },
        wedding: { name: "शुभ विवाह", description: "पवित्र अग्नि और मंगल मंत्रों के बीच दो आत्माओं का पावन बंधन।", dresscode: "पारंपरिक भारतीय" },
        reception: { name: "आशीर्वाद समारोह", description: "नवदंपति को आशीर्वाद देने और खुशियाँ बाँटने का स्नेहपूर्ण अवसर।", dresscode: "फॉर्मल / एथनिक" },
      },
    },
    venue: {
      eyebrow: "मिलन का पावन स्थल",
      heading: "विवाह स्थल",
      tagline: "जहाँ हर पल याद बन जाए",
      venueLabel: "मुख्य स्थल",
      addressLabel: "पता",
      phoneLabel: "संपर्क",
      getDirections: "मार्ग देखें",
      eventsAtVenue: "यहाँ होने वाले कार्यक्रम",
      mapTitle: "विवाह स्थल मानचित्र",
    },
    gallery: {
      badge: "स्मृतियों की झलक",
      heading: "प्रेम के पल",
      subtitle: "हमारी कहानी की कुछ सुंदर झलकियाँ।",
      filters: { all: "सभी", portraits: "पोर्ट्रेट", prewedding: "प्री-वेडिंग", rituals: "रस्में" },
      customizableNote: "तस्वीरें src/config/weddingData.ts से बदली जा सकती हैं।",
      photos: {
        1: { title: "सुनहरी शाम", location: "प्री-वेडिंग", caption: "साथ का एक शांत, खूबसूरत पल।" },
        2: { title: "राजसी आंगन", location: "विरासत स्थल", caption: "परंपरा और प्रेम का संगम।" },
        3: { title: "पवित्र वचन", location: "मंडप", caption: "सात वचनों की शुरुआत।" },
        4: { title: "सुबह की मुस्कान", location: "आउटडोर", caption: "नई शुरुआत की चमक।" },
        5: { title: "हँसी के पल", location: "उत्सव", caption: "परिवार और खुशियों का रंग।" },
        6: { title: "मेहंदी की रस्म", location: "मेहंदी समारोह", caption: "परंपरा की सुंदर छाप।" },
      },
    },
    countdown: {
      eyebrow: "शुभ दिन की प्रतीक्षा",
      heading: "गिनती शुरू",
      subtextPrefix: "शुभ विवाह तक",
      days: "दिन",
      hours: "घंटे",
      minutes: "मिनट",
      seconds: "सेकंड",
      marriedHeadline: "शुभ विवाह संपन्न!",
      marriedMessage: "आपके स्नेह और आशीर्वाद के लिए धन्यवाद।",
    },
    rsvp: {
      eyebrow: "आपका साथ हमारे लिए विशेष है",
      heading: "उपस्थिति की पुष्टि",
      subtitlePrefix: "कृपया",
      subtitleSuffix: "तक अपनी उपस्थिति की सूचना दें।",
      thankYouTitle: "धन्यवाद!",
      thankYouMessage: "आपकी प्रतिक्रिया मिल गई है।",
      withLove: "सप्रेम,",
      nameLabel: "पूरा नाम *",
      namePlaceholder: "अपना नाम लिखें",
      nameRequired: "कृपया नाम लिखें",
      nameMinLength: "नाम कम से कम 2 अक्षर का हो",
      phoneLabel: "मोबाइल नंबर *",
      phonePlaceholder: "+91 XXXXX XXXXX",
      phoneRequired: "कृपया मोबाइल नंबर लिखें",
      phoneMinLength: "कृपया सही मोबाइल नंबर लिखें",
      attendingLabel: "क्या आप आएंगे? *",
      attendingYes: "हाँ, अवश्य आएँगे",
      attendingNo: "क्षमा करें, नहीं आ पाएँगे",
      guestsLabel: "अतिथियों की संख्या *",
      guestsError: "1 से 10 के बीच संख्या लिखें।",
      messageLabel: "शुभकामनाएँ (वैकल्पिक)",
      messagePlaceholder: "अपना स्नेह संदेश लिखें...",
      sending: "भेजा जा रहा है...",
      submitButton: "भेजें",
      contactEyebrow: "संपर्क करें",
      contactHeading: "संपर्क",
      groomSideLabel: "वर पक्ष",
      brideSideLabel: "वधू पक्ष",
      whatsappGroom: "WhatsApp — वर पक्ष",
      whatsappBride: "WhatsApp — वधू पक्ष",
      whatsappPrefill: (groom, bride) => `नमस्ते! मैं ${groom} और ${bride} के विवाह समारोह के बारे में संपर्क कर रहा/रही हूँ।`,
      quote: "\"प्रेम वही है जहाँ दो दिल एक दिशा में चलें।\"",
      quoteAuthor: "— अज्ञात",
    },
    closing: {
      quote: "\"आपके स्नेह, आशीर्वाद और उपस्थिति से हमारे विवाह का यह शुभ अवसर और भी मंगलमय बनेगा।\"",
      withLove: "सप्रेम,",
      saveTheDate: "तिथि सुरक्षित रखें",
      craftedWith: "प्रेम से बनाया गया",
      forLabel: "के लिए",
    },
    music: { playLabel: "संगीत चलाएँ", pauseLabel: "संगीत रोकें", playingTitle: "शहनाई की मधुर धुन", pausedTitle: "विवाह संगीत", playingSubtitle: "मंगल ध्वनि", pausedSubtitle: "चलाने के लिए दबाएँ" },
  },
  en: {
    meta: { weddingTitle: "Wedding Invitation" },
    languageSelection: {
      hindiGreeting: "॥ Shri Ganeshaya Namah ॥",
      hindiPrompt: "दो परिवारों के पावन मिलन के इस शुभ अवसर पर आपका हार्दिक स्वागत है।",
      englishGreeting: "A Celebration of Love & Togetherness",
      englishPrompt: "With the blessings of our families, we invite you to celebrate our special day.",
      hindiButton: "View in Hindi",
      englishButton: "View in English",
      countdownHindi: (sec) => `Invitation will open in Hindi in ${sec} seconds...`,
      countdownEnglish: (sec) => `Invitation will open in Hindi in ${sec} ${sec === 1 ? "second" : "seconds"}...`,
      invitationLabel: "Wedding Invitation",
    },
    switcher: { hindiLabel: "हिंदी", englishLabel: "English", ariaLabel: "Switch language" },
    envelope: { cordiallyInvited: "You are cordially invited", openButton: "Open Invitation", tapHint: "Tap to open the invitation" },
    nav: {
      ourStory: "Our Story", theCouple: "The Couple", fineArt: "Fine Art", family: "Family", events: "Wedding Events", venue: "Venue", gallery: "Gallery", rsvp: "RSVP", confirmAttendance: "Confirm Attendance", toggleMenu: "Toggle navigation menu", closeMenu: "Close menu",
    },
    hero: {
      togetherWithFamilies: "With Love & Blessings",
      requestPleasure: "With the blessings of our families, we invite you to celebrate",
      weddingCelebration: "The Sacred Wedding Ceremony",
      scrollToExplore: "Scroll to explore",
      ampersand: "&",
      blessingLine: "॥ Shri Ganeshaya Namah ॥",
      dateLabel: "Auspicious Date",
    },
    story: {
      eyebrow: "How it began",
      heading: "Our Story",
      quote: "\"Every love story is beautiful, but ours is our favourite.\"",
      items: [
        { year: "2020", title: "The First Meeting", description: "Two paths crossed at a joyful gathering, and a beautiful new story quietly began." },
        { year: "2021", title: "Growing Closer", description: "Conversations, laughter, and countless little moments turned a connection into something special." },
        { year: "2023", title: "The Promise", description: "With blessings from family and hearts in agreement, the journey became a promise for life." },
        { year: "2027", title: "The Wedding", description: "Two families come together to celebrate love, tradition, and a lifetime of togetherness." },
      ],
    },
    couple: {
      eyebrow: "Two hearts, one bond",
      heading: "The Couple",
      groomLabel: "The Groom",
      brideLabel: "The Bride",
      groomBio: "Grounded, warm, and devoted to family — he brings calm strength and kindness to every moment.",
      brideBio: "Graceful, bright, and full of heart — she brings warmth, joy, and elegance wherever she goes.",
      belovedChildOf: "Beloved child of",
      fatherLabel: "Father",
      motherLabel: "Mother",
    },
    doubleExposure: {
      badge: "Fine Art Editorial Series",
      heading: "Double Exposure Visuals",
      description: "Where love, heritage, and memories merge into a cinematic frame.",
      curatedArtwork: "Curated Artwork",
      primaryLayerLabel: "Primary Layer:",
      environmentalLayerLabel: "Environmental Exposure:",
      inspectorTitle: "Double Exposure Lens Inspector",
      inspectExposures: "Inspect Individual Exposures",
      viewModes: { blended: "Blended", primary: "Primary", secondary: "Secondary" },
      exposureBalance: "Exposure Balance",
      subtleOverlay: "Subtle Overlay",
      highVibrancy: "High Vibrancy",
      previousPiece: "Previous Piece",
      nextPiece: "Next Piece",
      artworkPrefix: "Artwork",
      blendLabel: "Blend",
      intensityLabel: "Intensity",
      expandTooltip: "Expand to Fullscreen",
      artworks: {
        "palace-union": { title: "I. The Palace & The Soul", subtitle: "Heritage & Devotion", poem: "In the arches of timeless stone, our love found its home.", primaryLabel: "Couple Portrait", primaryDescription: "A tender embrace", secondaryLabel: "Palace Facade", secondaryDescription: "Heritage and grandeur" },
        "flora-bloom": { title: "II. Flora of Forever", subtitle: "Fragrance of Grace", poem: "Like petals in golden light, our story blossomed.", primaryLabel: "Bridal Moment", primaryDescription: "Soft elegance", secondaryLabel: "Floral Bloom", secondaryDescription: "Festive florals" },
        "celestial-vows": { title: "III. Celestial Vows", subtitle: "Written in the Stars", poem: "Under a velvet sky, our hearts chose forever.", primaryLabel: "Together", primaryDescription: "A shared horizon", secondaryLabel: "Starlight", secondaryDescription: "Auspicious glow" },
      },
    },
    family: {
      eyebrow: "With joy & gratitude",
      heading: "Our Families",
      quote: "\"A wedding is not just the union of two people — it is the beautiful coming together of two families.\"",
      groomFamilyBadge: "Groom's Family",
      brideFamilyBadge: "Bride's Family",
      familyHeadingPrefix: "The ",
      familyHeadingSuffix: " Family",
      fatherLabel: "Father",
      motherLabel: "Mother",
      contactLabel: "Contact",
      addressLabel: "Address",
    },
    events: {
      eyebrow: "Sacred Celebrations",
      heading: "Wedding Events",
      subtitle: "Each ceremony carries its own colour, blessing, and joy. We would be honoured to have you with us.",
      dateTimeLabel: "Date & Time",
      dateLabel: "Date",
      timeLabel: "Time",
      timeOnwardsSuffix: "onwards",
      venueLabel: "Venue",
      addressLabel: "Address",
      dressCodeLabel: "Dress Code",
      items: {
        haldi: { name: "Haldi Ceremony", description: "A joyful ritual of turmeric, laughter, and blessings for the couple.", dresscode: "Yellow / Marigold Tones" },
        mehendi: { name: "Mehendi Ceremony", description: "An evening of henna, music, and beautiful traditions.", dresscode: "Green / Florals" },
        sangeet: { name: "Sangeet Night", description: "A celebratory night of music, dance, and family joy.", dresscode: "Festive / Indo-Western" },
        wedding: { name: "Shubh Vivaah", description: "The sacred wedding ceremony, where two souls are united with blessings and vows.", dresscode: "Traditional Indian" },
        reception: { name: "Aashirwad & Reception", description: "A warm gathering to bless the newlyweds and celebrate together.", dresscode: "Formal / Ethnic" },
      },
    },
    venue: {
      eyebrow: "Where we gather",
      heading: "The Venue",
      tagline: "A place for beautiful beginnings",
      venueLabel: "Wedding Venue",
      addressLabel: "Address",
      phoneLabel: "Venue Contact",
      getDirections: "Get Directions",
      eventsAtVenue: "Events at this venue",
      mapTitle: "Wedding Venue Map",
    },
    gallery: {
      badge: "Moments to cherish",
      heading: "Moments in Forever",
      subtitle: "A glimpse into our story of love, tradition, and celebration.",
      filters: { all: "All", portraits: "Portraits", prewedding: "Pre-Wedding", rituals: "Ceremonies" },
      customizableNote: "Photos can be customized in src/config/weddingData.ts.",
      photos: {
        1: { title: "Golden Hour Glow", location: "Pre-wedding", caption: "A quiet moment wrapped in warmth." },
        2: { title: "Royal Courtyard", location: "Heritage", caption: "Where tradition meets romance." },
        3: { title: "Sacred Vows", location: "Mandap", caption: "The beginning of forever." },
        4: { title: "Morning Smiles", location: "Outdoor", caption: "A fresh start, together." },
        5: { title: "Joyful Moments", location: "Celebration", caption: "Laughter shared with loved ones." },
        6: { title: "Mehendi Ritual", location: "Mehendi", caption: "Tradition in every detail." },
      },
    },
    countdown: {
      eyebrow: "The big day",
      heading: "Counting Down",
      subtextPrefix: "Until we say \"I do\" —",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      marriedHeadline: "We're Married!",
      marriedMessage: "Thank you for being part of our beautiful beginning.",
    },
    rsvp: {
      eyebrow: "We'd love to have you",
      heading: "RSVP",
      subtitlePrefix: "Kindly confirm your attendance by",
      subtitleSuffix: ". Your presence will make our celebration even more special.",
      thankYouTitle: "Thank You!",
      thankYouMessage: "Your RSVP has been received. We can't wait to celebrate with you!",
      withLove: "With love,",
      nameLabel: "Your Full Name *",
      namePlaceholder: "Enter your full name",
      nameRequired: "Name is required",
      nameMinLength: "Name must be at least 2 characters",
      phoneLabel: "Mobile Number *",
      phonePlaceholder: "+91 XXXXX XXXXX",
      phoneRequired: "Phone number is required",
      phoneMinLength: "Please enter a valid phone number",
      attendingLabel: "Attending? *",
      attendingYes: "Joyfully Accept",
      attendingNo: "Regretfully Decline",
      guestsLabel: "Number of Guests *",
      guestsError: "Please enter a valid number of guests (1-10).",
      messageLabel: "Message for the Couple (optional)",
      messagePlaceholder: "Share your blessings and wishes...",
      sending: "Sending...",
      submitButton: "Submit",
      contactEyebrow: "Get in touch",
      contactHeading: "Contact Us",
      groomSideLabel: "Groom's Family",
      brideSideLabel: "Bride's Family",
      whatsappGroom: "WhatsApp — Groom's Side",
      whatsappBride: "WhatsApp — Bride's Side",
      whatsappPrefill: (groom, bride) => `Hello! I'm reaching out regarding the wedding of ${groom} & ${bride}.`,
      quote: "\"Love is not just looking at each other, it's looking in the same direction.\"",
      quoteAuthor: "— Antoine de Saint-Exupéry",
    },
    closing: {
      quote: "\"With joy in our hearts and gratitude in our souls, we invite you to witness the beginning of our forever. Your love and blessings mean the world to us.\"",
      withLove: "With all our love,",
      saveTheDate: "Save the Date",
      craftedWith: "Crafted with",
      forLabel: "for",
    },
    music: { playLabel: "Play music", pauseLabel: "Pause music", playingTitle: "Shehnai Melody", pausedTitle: "Wedding Music", playingSubtitle: "Auspicious tune", pausedSubtitle: "Tap to play" },
  },
};
