export interface TarotCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: "Proposed Category" | "Confirmed";
  durationPlaceholder: string;
  pricePlaceholder: string;
  symbol: "heart" | "briefcase" | "sparkles" | "compass" | "moon" | "wand";
}

export interface AstrologyOffering {
  id: string;
  title: string;
  tag: string;
  description: string;
  durationPlaceholder: string;
  pricePlaceholder: string;
  status: "Editable Offering" | "Confirmed";
}

// Proposed Tarot & Spiritual Service categories — editable before final confirmation
export const tarotCategories: TarotCategory[] = [
  {
    id: "love-relationships",
    title: "Love & Relationships",
    subtitle: "Proposed Category",
    description:
      "A gentle space to reflect on emotional dynamics, connection patterns, and heartfelt clarity in personal bonds.",
    status: "Proposed Category",
    durationPlaceholder: "[Duration TBD]",
    pricePlaceholder: "[Fee Editable]",
    symbol: "heart",
  },
  {
    id: "career-professional",
    title: "Career & Professional Life",
    subtitle: "Proposed Category",
    description:
      "Thoughtful tarot perspective on work transitions, creative direction, and navigating professional crossroads calmly.",
    status: "Proposed Category",
    durationPlaceholder: "[Duration TBD]",
    pricePlaceholder: "[Fee Editable]",
    symbol: "briefcase",
  },
  {
    id: "personal-growth",
    title: "Personal Growth",
    subtitle: "Proposed Category",
    description:
      "Reflective guidance focused on inner awareness, self-understanding, and moving past emotional blocks at your own pace.",
    status: "Proposed Category",
    durationPlaceholder: "[Duration TBD]",
    pricePlaceholder: "[Fee Editable]",
    symbol: "sparkles",
  },
  {
    id: "life-direction",
    title: "Life Direction",
    subtitle: "Proposed Category",
    description:
      "A grounded look at the themes shaping your current chapter, helping you weigh choices with quiet confidence.",
    status: "Proposed Category",
    durationPlaceholder: "[Duration TBD]",
    pricePlaceholder: "[Fee Editable]",
    symbol: "compass",
  },
  {
    id: "general-guidance",
    title: "General Tarot Guidance",
    subtitle: "Proposed Category",
    description:
      "An open, unhurried reading for overall reflection when you are seeking perspective rather than a single specific question.",
    status: "Proposed Category",
    durationPlaceholder: "[Duration TBD]",
    pricePlaceholder: "[Fee Editable]",
    symbol: "moon",
  },
  {
    id: "sacred-spells",
    title: "Sacred Spells & Intention Rituals",
    subtitle: "Proposed Category",
    description:
      "Mindful, positive-intention spell work and gentle energy rituals crafted around clarity, calm, protection, and personal renewal.",
    status: "Proposed Category",
    durationPlaceholder: "[Duration TBD]",
    pricePlaceholder: "[Fee Editable]",
    symbol: "wand",
  },
];

// Editable Astrology Consultation placeholders — replace with confirmed services & fees
export const astrologyOfferings: AstrologyOffering[] = [
  {
    id: "astrology-offering-1",
    title: "[Astrology Service 01 — Editable]",
    tag: "Editable Consultation Slot",
    description:
      "Replace this placeholder with a confirmed astrology consultation offering, its focus areas, and what seekers should keep ready before the session.",
    durationPlaceholder: "[Duration TBD]",
    pricePlaceholder: "[Price TBD]",
    status: "Editable Offering",
  },
  {
    id: "astrology-offering-2",
    title: "[Astrology Service 02 — Editable]",
    tag: "Editable Consultation Slot",
    description:
      "Replace this placeholder with a second confirmed astrology reading format, keeping descriptions warm, reflective, and free of guaranteed claims.",
    durationPlaceholder: "[Duration TBD]",
    pricePlaceholder: "[Price TBD]",
    status: "Editable Offering",
  },
  {
    id: "astrology-offering-3",
    title: "[Astrology Service 03 — Editable]",
    tag: "Editable Consultation Slot",
    description:
      "Replace this placeholder with an additional confirmed celestial consultation or combined reflection session once finalized.",
    durationPlaceholder: "[Duration TBD]",
    pricePlaceholder: "[Price TBD]",
    status: "Editable Offering",
  },
];
