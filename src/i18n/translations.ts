export type Language = "hi" | "en";

const EN_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const HI_MONTHS = [
  "जनवरी",
  "फ़रवरी",
  "मार्च",
  "अप्रैल",
  "मई",
  "जून",
  "जुलाई",
  "अगस्त",
  "सितंबर",
  "अक्टूबर",
  "नवंबर",
  "दिसंबर",
];

const EN_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const HI_DAYS = [
  "रविवार",
  "सोमवार",
  "मंगलवार",
  "बुधवार",
  "गुरुवार",
  "शुक्रवार",
  "शनिवार",
];

function parseIsoParts(iso: string) {
  // Parse YYYY-MM-DDTHH:mm:ss directly to remain deterministic across SSR/CSR
  const [datePart, timePart = "00:00:00"] = iso.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);
  // UTC day-of-week for the calendar date
  const weekdayIdx = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return { year, month, day, hour, minute, weekdayIdx };
}

export function formatLocalizedDate(iso: string, lang: Language): string {
  const { year, month, day } = parseIsoParts(iso);
  if (lang === "hi") {
    return `${day} ${HI_MONTHS[month - 1]} ${year}`;
  }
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
    else if (hour >= 16 && hour < 19) period = "शाम";
    else if (hour >= 19 || hour < 4) period = "रात्रि";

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
    const period = hour >= 19 ? "शुभ संध्या" : hour >= 16 ? "संध्या" : "प्रातः";
    return `${weekday} ${period}`;
  }
  const period = hour >= 17 ? "evening" : hour >= 12 ? "afternoon" : "morning";
  return `${weekday} ${period}`;
}

export interface TranslationContent {
  meta: {
    weddingTitle: string;
  };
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
  switcher: {
    hindiLabel: string;
    englishLabel: string;
    ariaLabel: string;
  };
  envelope: {
    cordiallyInvited: string;
    openButton: string;
    tapHint: string;
  };
  nav: {
    ourStory: string;
    theCouple: string;
    fineArt: string;
    family: string;
    events: string;
    venue: string;
    gallery: string;
    rsvp: string;
    confirmAttendance: string;
    toggleMenu: string;
    closeMenu: string;
  };
  hero: {
    togetherWithFamilies: string;
    requestPleasure: string;
    weddingCelebration: string;
    scrollToExplore: string;
    ampersand: string;
  };
  story: {
    eyebrow: string;
    heading: string;
    quote: string;
    items: Array<{
      year: string;
      title: string;
      description: string;
    }>;
  };
  couple: {
    eyebrow: string;
    heading: string;
    groomLabel: string;
    brideLabel: string;
    groomBio: string;
    brideBio: string;
    belovedChildOf: string;
    fatherLabel: string;
    motherLabel: string;
  };
  doubleExposure: {
    badge: string;
    heading: string;
    description: string;
    curatedArtwork: string;
    primaryLayerLabel: string;
    environmentalLayerLabel: string;
    inspectorTitle: string;
    inspectExposures: string;
    viewModes: {
      blended: string;
      primary: string;
      secondary: string;
    };
    exposureBalance: string;
    subtleOverlay: string;
    highVibrancy: string;
    previousPiece: string;
    nextPiece: string;
    artworkPrefix: string;
    blendLabel: string;
    intensityLabel: string;
    expandTooltip: string;
    artworks: Record<
      "palace-union" | "flora-bloom" | "celestial-vows",
      {
        title: string;
        subtitle: string;
        poem: string;
        primaryLabel: string;
        primaryDescription: string;
        secondaryLabel: string;
        secondaryDescription: string;
      }
    >;
  };
  family: {
    eyebrow: string;
    heading: string;
    quote: string;
    groomFamilyBadge: string;
    brideFamilyBadge: string;
    familyHeadingPrefix: string;
    familyHeadingSuffix: string;
    fatherLabel: string;
    motherLabel: string;
    contactLabel: string;
    addressLabel: string;
  };
  events: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    dateTimeLabel: string;
    dateLabel: string;
    timeLabel: string;
    timeOnwardsSuffix: string;
    venueLabel: string;
    addressLabel: string;
    dressCodeLabel: string;
    items: Record<
      "haldi" | "mehendi" | "sangeet" | "wedding" | "reception",
      {
        name: string;
        description: string;
        dresscode: string;
      }
    >;
  };
  venue: {
    eyebrow: string;
    heading: string;
    tagline: string;
    venueLabel: string;
    addressLabel: string;
    phoneLabel: string;
    getDirections: string;
    eventsAtVenue: string;
    mapTitle: string;
  };
  gallery: {
    badge: string;
    heading: string;
    subtitle: string;
    filters: {
      all: string;
      portraits: string;
      prewedding: string;
      rituals: string;
    };
    customizableNote: string;
    photos: Record<
      number,
      {
        title: string;
        location: string;
        caption: string;
      }
    >;
  };
  countdown: {
    eyebrow: string;
    heading: string;
    subtextPrefix: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    marriedHeadline: string;
    marriedMessage: string;
  };
  rsvp: {
    eyebrow: string;
    heading: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    thankYouTitle: string;
    thankYouMessage: string;
    withLove: string;
    nameLabel: string;
    namePlaceholder: string;
    nameRequired: string;
    nameMinLength: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneRequired: string;
    phoneMinLength: string;
    attendingLabel: string;
    attendingYes: string;
    attendingNo: string;
    guestsLabel: string;
    guestsError: string;
    messageLabel: string;
    messagePlaceholder: string;
    sending: string;
    submitButton: string;
    contactEyebrow: string;
    contactHeading: string;
    groomSideLabel: string;
    brideSideLabel: string;
    whatsappGroom: string;
    whatsappBride: string;
    whatsappPrefill: (groom: string, bride: string) => string;
    quote: string;
    quoteAuthor: string;
  };
  closing: {
    quote: string;
    withLove: string;
    saveTheDate: string;
    craftedWith: string;
    forLabel: string;
  };
  music: {
    playLabel: string;
    pauseLabel: string;
    playingTitle: string;
    pausedTitle: string;
    playingSubtitle: string;
    pausedSubtitle: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  hi: {
    meta: {
      weddingTitle: "विवाह निमंत्रण",
    },
    languageSelection: {
      hindiGreeting: "आप सादर आमंत्रित हैं",
      hindiPrompt: "कृपया अपनी भाषा चुनें",
      englishGreeting: "You Are Cordially Invited",
      englishPrompt: "Please Select Your Language",
      hindiButton: "हिंदी में देखें",
      englishButton: "View in English",
      countdownHindi: (sec) => `${sec} सेकंड में हिंदी में आमंत्रण खुलेगा...`,
      countdownEnglish: (sec) =>
        `Invitation will open in Hindi in ${sec} ${sec === 1 ? "second" : "seconds"}...`,
      invitationLabel: "शुभ विवाह निमंत्रण",
    },
    switcher: {
      hindiLabel: "हिंदी",
      englishLabel: "English",
      ariaLabel: "भाषा बदलें",
    },
    envelope: {
      cordiallyInvited: "आप सपरिवार सादर आमंत्रित हैं",
      openButton: "निमंत्रण खोलें",
      tapHint: "आमन्त्रण देखने के लिए स्पर्श करें",
    },
    nav: {
      ourStory: "हमारी कहानी",
      theCouple: "वर-वधू",
      fineArt: "कला दीर्घा",
      family: "परिवार",
      events: "विवाह समारोह",
      venue: "विवाह स्थल",
      gallery: "फोटो गैलरी",
      rsvp: "उपस्थिति पुष्टि",
      confirmAttendance: "अपनी उपस्थिति की पुष्टि करें",
      toggleMenu: "मेनू खोलें या बंद करें",
      closeMenu: "मेनू बंद करें",
    },
    hero: {
      togetherWithFamilies: "सपरिवार",
      requestPleasure: "आपके स्नेहपूर्ण आगमन की सादर प्रतीक्षा है",
      weddingCelebration: "पावन शुभ विवाह समारोह में पधारने का स्नेहभरा निमंत्रण",
      scrollToExplore: "आगे देखने के लिए नीचे स्क्रॉल करें",
      ampersand: "एवं",
    },
    story: {
      eyebrow: "प्रेम का पावन सफर",
      heading: "हमारी कहानी",
      quote: "\"हर प्रेम कहानी अनूठी होती है, पर हमारी कहानी हमारे जीवन का सबसे सुंदर अध्याय है।\"",
      items: [
        {
          year: "2020",
          title: "पहली मुलाकात",
          description:
            "एक मित्र के विवाह समारोह में दो अजनबी मिले, और नियति ने दोनों के जीवन की डोर एक साथ जोड़ दी।",
        },
        {
          year: "2021",
          title: "स्नेह और अपनापन",
          description:
            "अनगिनत मधुर बातें, मुस्कानें और खूबसूरत यादों ने हमारे रिश्ते को और भी गहरा बना दिया।",
        },
        {
          year: "2023",
          title: "जीवनभर का वादा",
          description:
            "तारों की छांव में, दोनों परिवारों के आशीर्वाद की कामना के साथ, हमने हमेशा साथ चलने का संकल्प लिया।",
        },
        {
          year: "2027",
          title: "शुभ विवाह बंधन",
          description:
            "दो परिवारों का मिलन, एक पावन बंधन और खुशियों से भरे नए जीवन की मंगलमय शुरुआत।",
        },
      ],
    },
    couple: {
      eyebrow: "दो परिवार, एक पावन बंधन",
      heading: "वर एवं वधू",
      groomLabel: "दूल्हा",
      brideLabel: "दुल्हन",
      groomBio: "उत्साह, संस्कारों और स्नेह से परिपूर्ण एक सौम्य व्यक्तित्व, जो अपनों के लिए सदा समर्पित हैं।",
      brideBio: "सौम्यता, शालीनता और मधुर मुस्कान की प्रतिमूर्ति, जो हर आंगन को खुशियों से रोशन कर देती हैं।",
      belovedChildOf: "सुपुत्र / सुपुत्री",
      fatherLabel: "पिताजी",
      motherLabel: "माताजी",
    },
    doubleExposure: {
      badge: "ललित कला संपादकीय श्रृंखला",
      heading: "द्वैत छायाचित्र कला",
      description:
        "जहाँ स्थापत्य, प्रकृति और दो हृदय एक साथ मिलकर दिव्य कलाकृति का रूप लेते हैं। प्रत्येक परत का अनुभव करने के लिए नीचे दिए गए विकल्पों का उपयोग करें।",
      curatedArtwork: "चयनित कलाकृति",
      primaryLayerLabel: "मुख्य आकृति परत:",
      environmentalLayerLabel: "परिवेश एवं पृष्ठभूमि:",
      inspectorTitle: "डबल एक्सपोज़र लेंस निरीक्षक",
      inspectExposures: "अलग-अलग परतें देखें",
      viewModes: {
        blended: "मिश्रित",
        primary: "मुख्य",
        secondary: "पृष्ठभूमि",
      },
      exposureBalance: "एक्सपोज़र संतुलन",
      subtleOverlay: "सौम्य आभा",
      highVibrancy: "गहन जीवंतता",
      previousPiece: "पिछली कृति",
      nextPiece: "अगली कृति",
      artworkPrefix: "कलाकृति",
      blendLabel: "मिश्रण",
      intensityLabel: "तीव्रता",
      expandTooltip: "पूर्ण स्क्रीन पर देखें",
      artworks: {
        "palace-union": {
          title: "१. राजमहल और आत्मा",
          subtitle: "रामबाग की आभा · विरासत और समर्पण",
          poem: "प्राचीन झरोखों की शीतल छाया और हमारे मौन नयनों के मध्य, अनंत ने दो हृदयों का घर रचा।",
          primaryLabel: "युगल छायाचित्र",
          primaryDescription: "गोधूलि की स्वर्णिम आभा में स्नेहिल आलिंगन",
          secondaryLabel: "रामबाग पैलेस का प्रांगण",
          secondaryDescription: "राजसी झरोखे, गुंबद एवं पारंपरिक मेहराबें",
        },
        "flora-bloom": {
          title: "२. चिरंतन पुष्प पल्लवन",
          subtitle: "गेंदा व मोगरा · शालीनता की सुगंध",
          poem: "सुनहरे प्रकाश में तैरती पुष्प पंखुड़ियों की भांति, हमारा स्नेह एक अटूट बंधन में खिल उठा।",
          primaryLabel: "वधू की दृष्टि व वर का स्पर्श",
          primaryDescription: "कोमल घूंघट की लहर एवं जुड़े हुए हाथ",
          secondaryLabel: "खिलते मोगरे और गुलाब",
          secondaryDescription: "मंगल पुष्प मालाएँ एवं उत्सवी पंखुड़ियाँ",
        },
        "celestial-vows": {
          title: "३. जयपुर के नक्षत्र व फेरे",
          subtitle: "तारों भरा आकाश · पवित्र ज्यामिति",
          poem: "नक्षत्रों की मंगल गणना में रचे गए, हमारे जीवन-पथ इस पावन रात्रि में एक हो गए।",
          primaryLabel: "क्षितिज की ओर देखते युगल",
          primaryDescription: "एक साथ उज्ज्वल भविष्य की ओर निहारते हुए",
          secondaryLabel: "नक्षत्र मानचित्र व राजसी आंगन",
          secondaryDescription: "स्वर्णिम नक्षत्र रेखाएँ एवं राजस्थानी मंडला",
        },
      },
    },
    family: {
      eyebrow: "हर्ष एवं कृतज्ञता सहित",
      heading: "हमारा परिवार",
      quote: "\"विवाह केवल दो व्यक्तियों का नहीं, बल्कि दो परिवारों, संस्कारों और स्नेहिल परंपराओं का पावन मिलन है।\"",
      groomFamilyBadge: "वर पक्ष परिवार",
      brideFamilyBadge: "वधू पक्ष परिवार",
      familyHeadingPrefix: "",
      familyHeadingSuffix: "परिवार",
      fatherLabel: "पिताजी",
      motherLabel: "माताजी",
      contactLabel: "संपर्क सूत्र",
      addressLabel: "निवास पता",
    },
    events: {
      eyebrow: "शुभ मांगलिक कार्यक्रम",
      heading: "विवाह समारोह",
      subtitle: "हर्ष, उल्लास और पारंपरिक रीति-रिवाजों से सजे पावन मांगलिक उत्सव में आपकी सादर उपस्थिति प्रार्थनीय है।",
      dateTimeLabel: "दिनांक एवं समय",
      dateLabel: "दिनांक",
      timeLabel: "समय",
      timeOnwardsSuffix: "से",
      venueLabel: "विवाह स्थल",
      addressLabel: "पता",
      dressCodeLabel: "परिधान",
      items: {
        haldi: {
          name: "हल्दी समारोह",
          description: "वर-वधू के मंगलमय जीवन की कामना के साथ पारंपरिक हल्दी उबटन एवं लोकगीतों का आनंदमय उत्सव।",
          dresscode: "पीला एवं श्वेत परिधान",
        },
        mehendi: {
          name: "मेहंदी समारोह",
          description: "सुहागन मेहंदी की सुंदर कलाकृति, मधुर संगीत और पारिवारिक उल्लास से सजी एक मनमोहक संध्या।",
          dresscode: "हल्के पेस्टल एवं पुष्प परिधान",
        },
        sangeet: {
          name: "संगीत संध्या",
          description: "परिवार और मित्रों के साथ गीत, नृत्य और खुशियों की एक अविस्मरणीय संगीतमय संध्या।",
          dresscode: "उत्सवी पारंपरिक / कॉकटेल परिधान",
        },
        wedding: {
          name: "शुभ विवाह",
          description: "वैदिक मंत्रोच्चार, सात फेरों और बड़े-बुजुर्गों के आशीर्वाद के साथ दो आत्माओं का पवित्र परिणय सूत्र।",
          dresscode: "पारंपरिक भारतीय परिधान",
        },
        reception: {
          name: "स्वागत समारोह",
          description: "नवदंपति को आशीर्वाद देने और स्नेहभोज के लिए एक भव्य स्वागत संध्या।",
          dresscode: "औपचारिक / उत्सवी परिधान",
        },
      },
    },
    venue: {
      eyebrow: "पावन परिणय स्थल",
      heading: "विवाह स्थल",
      tagline: "जयपुर का गौरव — राजसी आतिथ्य एवं परंपरा का संगम",
      venueLabel: "विवाह स्थल",
      addressLabel: "पूर्ण पता",
      phoneLabel: "स्थल संपर्क",
      getDirections: "रास्ता देखें",
      eventsAtVenue: "इस स्थल पर होने वाले कार्यक्रम",
      mapTitle: "विवाह स्थल का मानचित्र",
    },
    gallery: {
      badge: "स्मृतियों की झलकियाँ",
      heading: "मधुर छायाचित्र",
      subtitle: "स्नेह, परंपरा और अनमोल पलों की एक खूबसूरत झलक।",
      filters: {
        all: "सभी चित्र",
        portraits: "युगल चित्र",
        prewedding: "प्री-वेडिंग",
        rituals: "शुभ रस्में",
      },
      customizableNote: "✦ आप अपने चित्र src/config/weddingData.ts के माध्यम से आसानी से जोड़ सकते हैं ✦",
      photos: {
        1: {
          title: "स्वर्णिम संध्या की आभा",
          location: "रामबाग पैलेस प्रांगण",
          caption: "एक शांत पल जब ढलते सूरज ने हर ओर सुनहरा प्रकाश बिखेर दिया।",
        },
        2: {
          title: "राजमहल का आंगन",
          location: "जयपुर विरासत गलियारा",
          caption: "इतिहास की भव्य मेहराबों के बीच हाथ में हाथ डाले चलते हुए।",
        },
        3: {
          title: "पावन अग्नि और सात फेरे",
          location: "विवाह मंडप",
          caption: "मोगरे और तारों की छांव में सात जन्मों के पावन वचन।",
        },
        4: {
          title: "भोर की मधुर बेला",
          location: "नाहरगढ़ की तलहटी",
          caption: "नई सुबह के साथ एक नए जीवन के सुंदर सपनों की शुरुआत।",
        },
        5: {
          title: "खुशियों की खिलखिलाहट",
          location: "द लीला गार्डन्स",
          caption: "सच्चे स्नेह और निश्छल मुस्कान से सजे अनमोल पल।",
        },
        6: {
          title: "मेहंदी का शुभ रंग",
          location: "मेहंदी प्रांगण",
          caption: "हल्दी, मेहंदी और अपनों के आशीर्वाद के गहरे रंग।",
        },
      },
    },
    countdown: {
      eyebrow: "शुभ घड़ी की प्रतीक्षा",
      heading: "मंगल प्रहर",
      subtextPrefix: "शुभ परिणय बंधन तक शेष समय —",
      days: "दिन",
      hours: "घंटे",
      minutes: "मिनट",
      seconds: "सेकंड",
      marriedHeadline: "शुभ विवाह संपन्न! 🎉",
      marriedMessage: "हमारी खुशियों में सम्मिलित होने और आशीर्वाद देने के लिए हृदय से धन्यवाद।",
    },
    rsvp: {
      eyebrow: "आपका स्नेहपूर्ण आगमन",
      heading: "अपनी उपस्थिति की पुष्टि करें",
      subtitlePrefix: "कृपया",
      subtitleSuffix: "तक अपनी उपस्थिति की सूचना अवश्य दें। आपकी उपस्थिति से हमारा समारोह और भी पावन होगा।",
      thankYouTitle: "हार्दिक धन्यवाद!",
      thankYouMessage: "आपकी उपस्थिति की पुष्टि प्राप्त हो गई है। हम आपके स्वागत के लिए अत्यंत उत्साहित हैं!",
      withLove: "स्नेह सहित,",
      nameLabel: "आपका पूरा नाम *",
      namePlaceholder: "अपना पूरा नाम लिखें",
      nameRequired: "कृपया अपना नाम दर्ज करें",
      nameMinLength: "नाम कम से कम 2 अक्षरों का होना चाहिए",
      phoneLabel: "मोबाइल नंबर *",
      phonePlaceholder: "+91 XXXXX XXXXX",
      phoneRequired: "कृपया मोबाइल नंबर दर्ज करें",
      phoneMinLength: "कृपया मान्य 10 अंकों का मोबाइल नंबर दर्ज करें",
      attendingLabel: "क्या आप पधार रहे हैं? *",
      attendingYes: "सपरिवार सादर उपस्थित रहूँगा/रहूँगी 🎉",
      attendingNo: "असुविधा के लिए क्षमा, शुभकामनाएँ भेज रहा/रही हूँ",
      guestsLabel: "अतिथियों की संख्या *",
      guestsError: "कृपया अतिथियों की मान्य संख्या दर्ज करें (1 से 10 के बीच)।",
      messageLabel: "वर-वधू के लिए मंगल संदेश (वैकल्पिक)",
      messagePlaceholder: "अपने आशीर्वाद और शुभकामनाएँ लिखें...",
      sending: "भेजा जा रहा है...",
      submitButton: "भेजें",
      contactEyebrow: "संपर्क सूत्र",
      contactHeading: "संपर्क करें",
      groomSideLabel: "वर पक्ष",
      brideSideLabel: "वधू पक्ष",
      whatsappGroom: "व्हाट्सएप — वर पक्ष",
      whatsappBride: "व्हाट्सएप — वधू पक्ष",
      whatsappPrefill: (groom, bride) =>
        `नमस्ते! मैं ${groom} एवं ${bride} के शुभ विवाह समारोह के संबंध में संपर्क कर रहा हूँ।`,
      quote: "\"प्रेम केवल एक-दूसरे को देखने का नाम नहीं, बल्कि एक ही दिशा में साथ-साथ जीवन पथ पर आगे बढ़ने का नाम है।\"",
      quoteAuthor: "— अंटोनी डी सेंट-एक्सुपरी",
    },
    closing: {
      quote:
        "\"हृदय में अपार हर्ष और कृतज्ञता के साथ, हम आपको हमारे नए जीवन की मंगलमय शुरुआत का साक्षी बनने के लिए सादर आमंत्रित करते हैं। आपका स्नेह और आशीर्वाद हमारे लिए सबसे अमूल्य उपहार है।\"",
      withLove: "स्नेहाकांक्षी,",
      saveTheDate: "शुभ तिथि स्मरण रखें",
      craftedWith: "स्नेहपूर्वक निर्मित",
      forLabel: "के शुभ विवाह हेतु",
    },
    music: {
      playLabel: "मंगल संगीत चलाएं",
      pauseLabel: "संगीत रोकें",
      playingTitle: "मधुर मंगल धुन चल रही है",
      pausedTitle: "विवाह संगीत सुनें",
      playingSubtitle: "शांत वाद्य संगीत",
      pausedSubtitle: "संगीत सुनने के लिए दबाएं",
    },
  },
  en: {
    meta: {
      weddingTitle: "Wedding Invitation",
    },
    languageSelection: {
      hindiGreeting: "आप सादर आमंत्रित हैं",
      hindiPrompt: "कृपया अपनी भाषा चुनें",
      englishGreeting: "You Are Cordially Invited",
      englishPrompt: "Please Select Your Language",
      hindiButton: "हिंदी में देखें",
      englishButton: "View in English",
      countdownHindi: (sec) => `${sec} सेकंड में हिंदी में आमंत्रण खुलेगा...`,
      countdownEnglish: (sec) =>
        `Invitation will open in Hindi in ${sec} ${sec === 1 ? "second" : "seconds"}...`,
      invitationLabel: "Wedding Invitation",
    },
    switcher: {
      hindiLabel: "हिंदी",
      englishLabel: "English",
      ariaLabel: "Switch language",
    },
    envelope: {
      cordiallyInvited: "You are cordially invited",
      openButton: "Open Invitation",
      tapHint: "Tap to open the invitation",
    },
    nav: {
      ourStory: "Our Story",
      theCouple: "The Couple",
      fineArt: "Fine Art",
      family: "Family",
      events: "Wedding Events",
      venue: "Venue",
      gallery: "Gallery",
      rsvp: "RSVP",
      confirmAttendance: "Confirm Attendance",
      toggleMenu: "Toggle navigation menu",
      closeMenu: "Close menu",
    },
    hero: {
      togetherWithFamilies: "Together with their families",
      requestPleasure: "Request the pleasure of your company",
      weddingCelebration: "at their wedding celebration",
      scrollToExplore: "Scroll to explore",
      ampersand: "&",
    },
    story: {
      eyebrow: "How it began",
      heading: "Our Story",
      quote: "\"Every love story is beautiful, but ours is my favourite.\"",
      items: [
        {
          year: "2020",
          title: "First Meeting",
          description:
            "Two souls crossed paths at a friend's wedding, and the universe conspired to bring them together. A single glance was all it took.",
        },
        {
          year: "2021",
          title: "Falling in Love",
          description:
            "Long conversations, stolen glances, and countless memories painted the most beautiful canvas of their love story.",
        },
        {
          year: "2023",
          title: "The Proposal",
          description:
            "Under a canopy of stars, with their hearts beating as one, he asked the most important question of his life — and she said yes.",
        },
        {
          year: "2027",
          title: "Forever Begins",
          description:
            "Two families, one love, and a lifetime of beautiful tomorrows. Together, they begin forever.",
        },
      ],
    },
    couple: {
      eyebrow: "Two families, one love",
      heading: "The Couple",
      groomLabel: "The Groom",
      brideLabel: "The Bride",
      groomBio: "A passionate soul with a heart full of love, warmth, dreams, and dedication to family.",
      brideBio: "A gentle spirit whose grace, kindness, and radiance light up every room she enters.",
      belovedChildOf: "Beloved child of",
      fatherLabel: "Father",
      motherLabel: "Mother",
    },
    doubleExposure: {
      badge: "Fine Art Editorial Series",
      heading: "Double Exposure Visuals",
      description:
        "Where architecture, nature, and two hearts merge into cinematic fine art. Interact with the layers below to experience the depth of each portrait.",
      curatedArtwork: "Curated Artwork",
      primaryLayerLabel: "Primary Layer:",
      environmentalLayerLabel: "Environmental Exposure:",
      inspectorTitle: "Double Exposure Lens Inspector",
      inspectExposures: "Inspect Individual Exposures",
      viewModes: {
        blended: "Blended",
        primary: "Primary",
        secondary: "Secondary",
      },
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
        "palace-union": {
          title: "I. The Palace & The Soul",
          subtitle: "Rambagh Silhouette · Heritage & Devotion",
          poem: "In the arches of ancient stone and the stillness of our gaze, eternity carved a home for two wanderers.",
          primaryLabel: "Couple Silhouette",
          primaryDescription: "Intimate embrace under golden twilight",
          secondaryLabel: "Rambagh Palace Facade",
          secondaryDescription: "Intricate jharokhas, domes & heritage arches",
        },
        "flora-bloom": {
          title: "II. Flora of Forever",
          subtitle: "Blush Marigold & Jasmine · Fragrance of Grace",
          poem: "Like petals caught in amber light, our whispers blossomed into an unshakeable bond.",
          primaryLabel: "Bridal Gaze & Groom's Touch",
          primaryDescription: "Delicate veil motion & entwined hands",
          secondaryLabel: "Blooming Jasmine & Roses",
          secondaryDescription: "Organic botanical garlands and festive petals",
        },
        "celestial-vows": {
          title: "III. Constellations in Jaipur",
          subtitle: "Starlight Sky · Sacred Geometry",
          poem: "Written in the celestial map of Jantar Mantar, our orbits converged beneath a velvet sky.",
          primaryLabel: "Profiles in Horizon",
          primaryDescription: "Looking outward toward their shared future",
          secondaryLabel: "Star Maps & Royal Courtyards",
          secondaryDescription: "Golden celestial lines & Rajasthani mandalas",
        },
      },
    },
    family: {
      eyebrow: "With joy & gratitude",
      heading: "Family",
      quote:
        "\"A wedding is not just the union of two people — it is the joining of two families, two histories, and two futures.\"",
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
      eyebrow: "Join us for",
      heading: "Wedding Events",
      subtitle: "Days of celebration, sacred traditions, joy, and memories to last a lifetime.",
      dateTimeLabel: "Date & Time",
      dateLabel: "Date",
      timeLabel: "Time",
      timeOnwardsSuffix: "onwards",
      venueLabel: "Venue",
      addressLabel: "Address",
      dressCodeLabel: "Dress Code",
      items: {
        haldi: {
          name: "Haldi Ceremony",
          description: "A vibrant and joyful celebration of turmeric blessings for the couple.",
          dresscode: "Yellow & White",
        },
        mehendi: {
          name: "Mehendi Ceremony",
          description: "An evening of intricate henna art, music, and joyful celebration.",
          dresscode: "Pastels & Florals",
        },
        sangeet: {
          name: "Sangeet Night",
          description: "An enchanting evening of music, dance, and celebration with family and friends.",
          dresscode: "Cocktail / Festive",
        },
        wedding: {
          name: "Wedding Ceremony",
          description: "The sacred union of two souls, blessed by family, tradition, and love.",
          dresscode: "Formal Indian / Indo-Western",
        },
        reception: {
          name: "Reception",
          description: "A grand celebration dinner with the newlyweds surrounded by loved ones.",
          dresscode: "Formal / Black Tie",
        },
      },
    },
    venue: {
      eyebrow: "Where we say I do",
      heading: "Venue",
      tagline: "The Jewel of Jaipur",
      venueLabel: "Wedding Venue",
      addressLabel: "Address",
      phoneLabel: "Venue Contact",
      getDirections: "Get Directions",
      eventsAtVenue: "Events at this venue",
      mapTitle: "Wedding Venue Map",
    },
    gallery: {
      badge: "Editorial Photo Gallery",
      heading: "Moments in Forever",
      subtitle: "Glimpses into our celebration of timeless affection, royal heritage, and shared joy.",
      filters: {
        all: "All Works",
        portraits: "Portraits",
        prewedding: "Pre-Wedding",
        rituals: "Ceremonies",
      },
      customizableNote: "✦ Seamlessly customizable via src/config/weddingData.ts gallery array ✦",
      photos: {
        1: {
          title: "Golden Hour Glow",
          location: "Rambagh Palace Grounds",
          caption: "A quiet moment when daylight softened into pure gold.",
        },
        2: {
          title: "The Palace Courtyard",
          location: "Jaipur Heritage Corridors",
          caption: "Walking hand in hand through royal arches of history.",
        },
        3: {
          title: "Sacred Embers & Vows",
          location: "Mandap Pavilion",
          caption: "Seven sacred vows under a canopy of jasmine and stars.",
        },
        4: {
          title: "Whispers of Dawn",
          location: "Nahargarh Foothills",
          caption: "Before the world awakened, two souls promised a lifetime.",
        },
        5: {
          title: "Laughter in Pastels",
          location: "The Leela Gardens",
          caption: "Unfiltered joy and effortless smiles shared between best friends.",
        },
        6: {
          title: "Henna Intricacy",
          location: "Mehendi Lounge",
          caption: "Intricate strokes of turmeric, henna, and deep love.",
        },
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
      marriedHeadline: "We are married! 🎉",
      marriedMessage:
        "Thank you for being part of our beautiful journey. Forever begins today.",
    },
    rsvp: {
      eyebrow: "We'd love to have you",
      heading: "RSVP",
      subtitlePrefix: "Kindly confirm your attendance by",
      subtitleSuffix: ". Your presence will make our day even more special.",
      thankYouTitle: "Thank You!",
      thankYouMessage: "Your RSVP has been received. We are so excited to celebrate with you!",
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
      attendingYes: "Joyfully Accept 🎉",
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
      whatsappPrefill: (groom, bride) =>
        `Hello! I'm reaching out regarding the wedding of ${groom} & ${bride}.`,
      quote: "\"Love is not just looking at each other, it's looking in the same direction.\"",
      quoteAuthor: "— Antoine de Saint-Exupéry",
    },
    closing: {
      quote:
        "\"With joy in our hearts and gratitude in our souls, we invite you to witness the beginning of our forever. Your love and blessings are the greatest gifts we could ever receive.\"",
      withLove: "With all our love,",
      saveTheDate: "Save the Date",
      craftedWith: "Crafted with",
      forLabel: "for",
    },
    music: {
      playLabel: "Play romantic melody",
      pauseLabel: "Pause music",
      playingTitle: "Playing Romantic Theme",
      pausedTitle: "Play Wedding Song",
      playingSubtitle: "Acoustic Melody · Ambient",
      pausedSubtitle: "Click for romantic sound",
    },
  },
};
