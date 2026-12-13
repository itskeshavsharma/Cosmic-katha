export interface TarotCategory {
  id: string;
  title: string;
  titleHi: string;
  subtitle: string;
  description: string;
  descriptionHi: string;
  status: "Proposed Category" | "Confirmed";
  symbol: "heart" | "briefcase" | "sparkles" | "compass" | "moon" | "wand";
}

// Proposed Tarot & Spiritual Service categories — editable before final confirmation
export const tarotCategories: TarotCategory[] = [
  {
    id: "love-relationships",
    title: "Love & Relationships",
    titleHi: "प्रेम एवं रिश्ते",
    subtitle: "Proposed Category",
    description:
      "A gentle space to reflect on emotional dynamics, connection patterns, and heartfelt clarity in personal bonds.",
    descriptionHi:
      "भावनात्मक जुड़ाव, रिश्तों की समझ और अपने संबंधों में स्पष्टता व सुकून पाने के लिए एक संवेदनशील मार्गदर्शन।",
    status: "Proposed Category",
    symbol: "heart",
  },
  {
    id: "career-professional",
    title: "Career & Professional Life",
    titleHi: "करियर एवं कार्यक्षेत्र",
    subtitle: "Proposed Category",
    description:
      "Thoughtful tarot perspective on work transitions, creative direction, and navigating professional crossroads calmly.",
    descriptionHi:
      "कार्यक्षेत्र में बदलाव, नई दिशा और पेशेवर निर्णयों को शांत व स्पष्ट दृष्टिकोण से समझने के लिए टैरो मार्गदर्शन।",
    status: "Proposed Category",
    symbol: "briefcase",
  },
  {
    id: "personal-growth",
    title: "Personal Growth",
    titleHi: "व्यक्तिगत विकास",
    subtitle: "Proposed Category",
    description:
      "Reflective guidance focused on inner awareness, self-understanding, and moving past emotional blocks at your own pace.",
    descriptionHi:
      "आत्म-जागरूकता, भीतरी संतुलन और मानसिक बाधाओं से सहजता से आगे बढ़ने के लिए आत्मचिंतन पर आधारित मार्गदर्शन।",
    status: "Proposed Category",
    symbol: "sparkles",
  },
  {
    id: "life-direction",
    title: "Life Direction",
    titleHi: "जीवन की दिशा",
    subtitle: "Proposed Category",
    description:
      "A grounded look at the themes shaping your current chapter, helping you weigh choices with quiet confidence.",
    descriptionHi:
      "आपके वर्तमान समय की मुख्य परिस्थितियों को समझने और शांत आत्मविश्वास के साथ सही विकल्प चुनने में सहायक रीडिंग।",
    status: "Proposed Category",
    symbol: "compass",
  },
  {
    id: "general-guidance",
    title: "General Tarot Guidance",
    titleHi: "सामान्य टैरो मार्गदर्शन",
    subtitle: "Proposed Category",
    description:
      "An open, unhurried reading for overall reflection when you are seeking perspective rather than a single specific question.",
    descriptionHi:
      "जब आपके पास कोई एक निश्चित प्रश्न न हो और आप जीवन के समग्र पहलुओं पर शांत दृष्टिकोण चाहते हों, तब के लिए खुला सत्र।",
    status: "Proposed Category",
    symbol: "moon",
  },
  {
    id: "sacred-spells",
    title: "Sacred Spells & Intention Rituals",
    titleHi: "पवित्र स्पेल एवं संकल्प अनुष्ठान",
    subtitle: "Proposed Category",
    description:
      "Mindful, positive-intention spell work and gentle energy rituals crafted around clarity, calm, protection, and personal renewal.",
    descriptionHi:
      "मानसिक शांति, सकारात्मक ऊर्जा, सुरक्षा और नए आरंभ के लिए सचेत व पवित्र संकल्प के साथ किए जाने वाले विशेष अनुष्ठान।",
    status: "Proposed Category",
    symbol: "wand",
  },
];
