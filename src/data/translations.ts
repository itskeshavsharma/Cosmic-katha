import type { Language } from "@/context/LanguageContext";

export const translations: Record<
  Language,
  {
    nav: {
      home: string;
      about: string;
      tarot: string;
      guide: string;
      testimonials: string;
      bookCta: string;
    };
    hero: {
      badge: string;
      headlineStart: string;
      headlineGold: string;
      headlineMid: string;
      headlineGradient: string;
      description: string;
      bookCta: string;
      exploreCta: string;
    };
    about: {
      eyebrow: string;
      title: string;
      highlight: string;
      description: string;
      cardLabel: string;
      quote: string;
      cardBody: string;
      photoNote: string;
      chapters: { label: string; text: string }[];
    };
    tarot: {
      eyebrow: string;
      title: string;
      highlight: string;
      description: string;
      showcaseBadge: string;
      showcaseTitleStart: string;
      showcaseTitleHighlight: string;
      showcaseBody: string;
      statusProposed: string;
      bookReading: string;
    };
    guide: {
      eyebrow: string;
      title: string;
      highlight: string;
      description: string;
      roleLabel: string;
      introBadge: string;
      quoteStart: string;
      quoteHighlight: string;
      quoteEnd: string;
      bio1Prefix: string;
      bio1Rest: string;
      bio2: string;
      pillars: { title: string; description: string }[];
      instaPrefix: string;
    };
    testimonials: {
      eyebrow: string;
      title: string;
      highlight: string;
      description: string;
      badgeLabel: string;
    };
    booking: {
      eyebrow: string;
      title: string;
      highlight: string;
      descriptionPrefix: string;
      descriptionSuffix: string;
      onlineTitle: string;
      onlineDesc: string;
      instaTitle: string;
      instaDescPrefix: string;
      studioTitle: string;
      studioDesc: string;
      categoryLabel: string;
      generalOption: string;
      nameLabel: string;
      namePlaceholder: string;
      detailsLabel: string;
      detailsPlaceholder: string;
      previewLabel: string;
      copy: string;
      copied: string;
      whatsappCta: string;
      whatsappLabel: string;
      msgGreeting: string;
      msgIntro: string;
      msgName: string;
      msgCategory: string;
      msgDetails: string;
      msgDefaultName: string;
      msgDefaultNotes: string;
      msgClosing: string;
    };
  }
> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      tarot: "Tarot Reading",
      guide: "Meet Your Guide",
      testimonials: "Testimonials",
      bookCta: "Book a Reading",
    },
    hero: {
      badge: "Personalized Tarot & Spiritual Guidance",
      headlineStart: "Guided by ",
      headlineGold: "stars",
      headlineMid: ", illuminated by ",
      headlineGradient: "tarot insight",
      description:
        "At Cosmic Katha, experience calm, intuitive tarot readings and thoughtful reflection designed to bring clarity to your path.",
      bookCta: "Book a Reading",
      exploreCta: "Explore Readings",
    },
    about: {
      eyebrow: "Our Story",
      title: "Born from Quiet",
      highlight: "Curiosity",
      description:
        "Cosmic Katha is rooted in self-discovery, patient study, and the gentle intention to hold a grounded space for others.",
      cardLabel: "The Journey Within",
      quote:
        "“Before offering guidance to anyone else, I first had to learn how to listen to my own questions with patience and honesty.”",
      cardBody:
        "This journey did not begin as a profession—it began with reading late into quiet evenings, exploring spiritual philosophies, and gradually discovering how tarot and astrology mirror the human experience.",
      photoNote:
        "Personal study & behind-the-scenes photographs can be placed here whenever you are ready to add them.",
      chapters: [
        {
          label: "Curiosity & Inner Inquiry",
          text: "Her path began quietly—with a personal longing to understand herself, her inner patterns, and the deeper currents beneath everyday life.",
        },
        {
          label: "Independent Study & Reflection",
          text: "Through years of self-directed exploration, reading numerous books, and reflecting on timeless spiritual traditions, her understanding grew steadily and organically.",
        },
        {
          label: "A Deepening Passion",
          text: "What started as quiet curiosity evolved into a heartfelt devotion to tarot symbolism and astrology as languages of awareness and timing.",
        },
        {
          label: "Guiding Others with Care",
          text: "In time, she chose to share this learning—offering calm, grounded readings that help others pause, reflect, and find their own clarity.",
        },
      ],
    },
    tarot: {
      eyebrow: "Tarot Reading",
      title: "Sacred Reflections",
      highlight: "Through the Cards",
      description:
        "Explore our proposed tarot reading and spell ritual themes below. Each session focus is flexible and editable until confirmed.",
      showcaseBadge: "Intuitive & Unhurried Sessions",
      showcaseTitleStart: "Every spread is held in ",
      showcaseTitleHighlight: "confidentiality and warmth",
      showcaseBody:
        "Whether you are standing at a crossroads or simply seeking quiet clarity, choose a proposed reading theme below to pre-fill your consultation inquiry.",
      statusProposed: "Proposed Category",
      bookReading: "Book Reading",
    },
    guide: {
      eyebrow: "Meet Your Guide",
      title: "The Heart Behind",
      highlight: "Cosmic Katha",
      description:
        "An intimate, personal space built on independent study, quiet intuition, and a sincere wish to help people find clarity.",
      roleLabel: "Tarot Reader & Spiritual Guide",
      introBadge: "Personal Introduction",
      quoteStart: "“Guidance should feel like a ",
      quoteHighlight: "warm conversation",
      quoteEnd: ", never a performance.”",
      bio1Prefix: "Welcome to Cosmic Katha. ",
      bio1Rest:
        "My relationship with tarot and astrology grew out of personal reflection—reading, questioning, and slowly learning how quiet inner listening brings light to uncertain seasons.",
      bio2: "Rather than offering dramatic claims or rigid predictions, I approach every reading as a gentle, collaborative exploration. My focus is simple: to help you feel heard, gain thoughtful perspective, and reconnect with your own inner clarity.",
      pillars: [
        {
          title: "Calm & Grounded Clarity",
          description:
            "Readings are never meant to create fear or dependency. Each session centers on helping you see your options with steadiness and peace.",
        },
        {
          title: "Personal, Attentive Presence",
          description:
            "Every conversation is approached with warmth, patience, and genuine listening—honoring your unique questions without judgment.",
        },
        {
          title: "Reflective Spiritual Insight",
          description:
            "Tarot and astrology are offered as thoughtful mirrors for inner awareness, empowering you to move forward with conscious intention.",
        },
      ],
      instaPrefix: "See Our Tarot Work on Instagram",
    },
    testimonials: {
      eyebrow: "Client Reflections",
      title: "Words Shared by",
      highlight: "Seekers",
      description:
        "Warm reflections from seekers who sat for calm guidance, clarity, and personal introspection.",
      badgeLabel: "Seeker Reflection",
    },
    booking: {
      eyebrow: "Book a Reading",
      title: "Begin Your",
      highlight: "Personal Session",
      descriptionPrefix:
        "Select your preferred reading category, share a few details, and send your inquiry directly to ",
      descriptionSuffix: " via WhatsApp.",
      onlineTitle: "Online Consultations",
      onlineDesc:
        "Connect comfortably from anywhere via phone, video call, or guided WhatsApp consultation.",
      instaTitle: "Instagram Work",
      instaDescPrefix: "Explore readings, insights, and tarot work on ",
      studioTitle: "In-Person Studio Visit",
      studioDesc:
        "Open the pinned studio location on Google Maps for in-person sessions by appointment.",
      categoryLabel: "Reading Category",
      generalOption: "General Inquiry / Undecided",
      nameLabel: "Your Name",
      namePlaceholder: "Enter your name",
      detailsLabel: "Preferred Consultation Details",
      detailsPlaceholder:
        "Share your preferred day/time or brief context for your reading...",
      previewLabel: "Message Preview",
      copy: "Copy",
      copied: "Copied",
      whatsappCta: "Book via WhatsApp",
      whatsappLabel: "WhatsApp:",
      msgGreeting: "Namaste",
      msgIntro: "I would like to inquire about an online consultation:",
      msgName: "Name",
      msgCategory: "Reading Category",
      msgDetails: "Preferred Consultation Details",
      msgDefaultName: "[Your Name]",
      msgDefaultNotes:
        "I would love to know your available consultation slots.",
      msgClosing: "Thank you.",
    },
  },
  hi: {
    nav: {
      home: "होम",
      about: "परिचय",
      tarot: "टैरो रीडिंग",
      guide: "आपकी मार्गदर्शक",
      testimonials: "प्रशंसापत्र",
      bookCta: "रीडिंग बुक करें",
    },
    hero: {
      badge: "व्यक्तिगत टैरो एवं आध्यात्मिक मार्गदर्शन",
      headlineStart: "सितारों का साथ, ",
      headlineGold: "टैरो",
      headlineMid: " की रोशनी से ",
      headlineGradient: "स्पष्ट राह",
      description:
        "Cosmic Katha में शांत, सहज टैरो रीडिंग और गहन चिंतन का अनुभव करें—जो आपके जीवन की राह में स्पष्टता और संतुलन लाने के लिए समर्पित है।",
      bookCta: "रीडिंग बुक करें",
      exploreCta: "रीडिंग सेवाएं देखें",
    },
    about: {
      eyebrow: "हमारी कहानी",
      title: "शांत जिज्ञासा से",
      highlight: "एक आध्यात्मिक सफर",
      description:
        "Cosmic Katha आत्म-खोज, धैर्यपूर्ण अध्ययन और लोगों को एक शांत, विश्वसनीय मार्गदर्शन देने की सच्ची भावना पर आधारित है।",
      cardLabel: "भीतर की यात्रा",
      quote:
        "“दूसरों को मार्गदर्शन देने से पहले मुझे स्वयं के प्रश्नों को धैर्य और ईमानदारी से सुनना सीखना पड़ा।”",
      cardBody:
        "यह सफर किसी पेशे के रूप में शुरू नहीं हुआ था—यह शांत शामों में पढ़ने, आध्यात्मिक विचारों को समझने और यह जानने से शुरू हुआ कि टैरो और ज्योतिष कैसे हमारे मन का आईना बनते हैं।",
      photoNote:
        "अध्ययन और व्यक्तिगत झलकियों की तस्वीरें आप जब चाहें यहाँ जोड़ सकते हैं।",
      chapters: [
        {
          label: "जिज्ञासा और आत्म-चिंतन",
          text: "उनका सफर खुद को, अपनी भावनाओं को और जीवन की गहरी धाराओं को समझने की एक शांत चाहत से शुरू हुआ।",
        },
        {
          label: "स्वतंत्र अध्ययन और ज्ञान",
          text: "स्वयं के निरंतर अध्ययन, अनेक पुस्तकों के पठन और आध्यात्मिक विषयों पर चिंतन से उनकी समझ धीरे-धीरे और गहरी होती गई।",
        },
        {
          label: "गहरा होता लगाव",
          text: "जो एक साधारण जिज्ञासा के रूप में शुरू हुआ, वह समय के साथ टैरो प्रतीकों और ज्योतिष के प्रति एक सच्चे समर्पण में बदल गया।",
        },
        {
          label: "दूसरों की सहायता का संकल्प",
          text: "समय के साथ उन्होंने अपने इस ज्ञान को बांटने का निर्णय लिया—ताकि शांत और संतुलित रीडिंग के माध्यम से लोग स्पष्टता पा सकें।",
        },
      ],
    },
    tarot: {
      eyebrow: "टैरो रीडिंग",
      title: "कार्ड्स के माध्यम से",
      highlight: "पवित्र मार्गदर्शन",
      description:
        "नीचे दी गई प्रस्तावित टैरो रीडिंग और स्पेल रिचुअल श्रेणियां देखें। अंतिम पुष्टि तक प्रत्येक सत्र का विषय आपकी आवश्यकतानुसार लचीला है।",
      showcaseBadge: "सहज और धैर्यपूर्ण सत्र",
      showcaseTitleStart: "हर रीडिंग में ",
      showcaseTitleHighlight: "गोपनीयता और अपनापन",
      showcaseBody:
        "चाहे आप किसी महत्वपूर्ण मोड़ पर हों या केवल मन की शांति और स्पष्टता चाहते हों, अपनी पूछताछ शुरू करने के लिए नीचे कोई भी श्रेणी चुनें।",
      statusProposed: "प्रस्तावित श्रेणी",
      bookReading: "रीडिंग बुक करें",
    },
    guide: {
      eyebrow: "आपकी मार्गदर्शक",
      title: "Cosmic Katha के",
      highlight: "पीछे की प्रेरणा",
      description:
        "स्वतंत्र अध्ययन, शांत अंतर्ज्ञान और लोगों को सही स्पष्टता दिलाने की सच्ची भावना से बना एक आत्मीय स्थान।",
      roleLabel: "टैरो रीडर एवं आध्यात्मिक मार्गदर्शक",
      introBadge: "व्यक्तिगत परिचय",
      quoteStart: "“मार्गदर्शन एक ",
      quoteHighlight: "आत्मीय संवाद",
      quoteEnd: " जैसा लगना चाहिए, न कि कोई दिखावा।”",
      bio1Prefix: "Cosmic Katha में आपका स्वागत है। ",
      bio1Rest:
        "टैरो और ज्योतिष से मेरा जुड़ाव व्यक्तिगत चिंतन से उपजा—पढ़ने, समझने और यह सीखने से कि शांत मन से सुनना अनिश्चित समय में भी राह दिखा सकता है।",
      bio2: "बड़े दावों या कठोर भविष्यवाणियों के बजाय, मैं हर रीडिंग को एक सहज और सहयोगी संवाद के रूप में देखती हूं। मेरा उद्देश्य सरल है—आपको ध्यान से सुनना, संतुलित दृष्टिकोण देना और आपके भीतर की स्पष्टता से जोड़ना।",
      pillars: [
        {
          title: "शांत और संतुलित स्पष्टता",
          description:
            "रीडिंग का उद्देश्य कभी भय पैदा करना नहीं होता। हर सत्र आपको शांति और स्थिरता के साथ अपने विकल्प समझने में मदद करता है।",
        },
        {
          title: "व्यक्तिगत और आत्मीय संवाद",
          description:
            "हर बातचीत को धैर्य, गर्मजोशी और बिना किसी निर्णय के सुना जाता है—ताकि आप खुलकर अपने प्रश्न रख सकें।",
        },
        {
          title: "सचेत आध्यात्मिक दृष्टि",
          description:
            "टैरो और ज्योतिष आत्म-जागरूकता के आईने हैं, जो आपको सजग और सकारात्मक निर्णय लेने की शक्ति देते हैं।",
        },
      ],
      instaPrefix: "Instagram पर हमारा टैरो कार्य देखें",
    },
    testimonials: {
      eyebrow: "ग्राहकों के अनुभव",
      title: "साधकों द्वारा साझा",
      highlight: "सच्चे विचार",
      description:
        "उन लोगों के अनुभव जिन्होंने शांत मार्गदर्शन, मानसिक स्पष्टता और आत्म-चिंतन के लिए सत्र लिया।",
      badgeLabel: "साधक अनुभव",
    },
    booking: {
      eyebrow: "रीडिंग बुक करें",
      title: "अपना व्यक्तिगत सत्र",
      highlight: "प्रारंभ करें",
      descriptionPrefix:
        "अपनी पसंदीदा रीडिंग श्रेणी चुनें, विवरण भरें और सीधे WhatsApp पर ",
      descriptionSuffix: " को अपना संदेश भेजें।",
      onlineTitle: "ऑनलाइन परामर्श",
      onlineDesc:
        "कहीं से भी फोन, वीडियो कॉल या WhatsApp के माध्यम से सहजता से जुड़ें।",
      instaTitle: "Instagram कार्य",
      instaDescPrefix: "टैरो रीडिंग और हमारे कार्य की झलकियां देखें: ",
      studioTitle: "स्टूडियो विज़िट (Google Maps)",
      studioDesc:
        "अपॉइंटमेंट के साथ व्यक्तिगत भेंट के लिए Google Maps पर स्टूडियो लोकेशन खोलें।",
      categoryLabel: "रीडिंग श्रेणी",
      generalOption: "सामान्य पूछताछ / निश्चित नहीं",
      nameLabel: "आपका नाम",
      namePlaceholder: "अपना नाम दर्ज करें",
      detailsLabel: "परामर्श का विवरण",
      detailsPlaceholder:
        "अपना पसंदीदा दिन/समय या रीडिंग से जुड़ा संक्षिप्त विषय लिखें...",
      previewLabel: "संदेश पूर्वावलोकन",
      copy: "कॉपी करें",
      copied: "कॉपी हो गया",
      whatsappCta: "WhatsApp पर बुक करें",
      whatsappLabel: "WhatsApp:",
      msgGreeting: "नमस्ते",
      msgIntro: "मैं ऑनलाइन परामर्श के बारे में जानकारी चाहता/चाहती हूं:",
      msgName: "नाम",
      msgCategory: "रीडिंग श्रेणी",
      msgDetails: "परामर्श का विवरण",
      msgDefaultName: "[आपका नाम]",
      msgDefaultNotes:
        "कृपया उपलब्ध परामर्श समय के बारे में जानकारी दें।",
      msgClosing: "धन्यवाद।",
    },
  },
};
