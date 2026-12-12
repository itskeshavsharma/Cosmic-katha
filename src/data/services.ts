export interface TarotCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: "Proposed Category" | "Confirmed";
  symbol: "heart" | "briefcase" | "sparkles" | "compass" | "moon" | "wand";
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
    symbol: "heart",
  },
  {
    id: "career-professional",
    title: "Career & Professional Life",
    subtitle: "Proposed Category",
    description:
      "Thoughtful tarot perspective on work transitions, creative direction, and navigating professional crossroads calmly.",
    status: "Proposed Category",
    symbol: "briefcase",
  },
  {
    id: "personal-growth",
    title: "Personal Growth",
    subtitle: "Proposed Category",
    description:
      "Reflective guidance focused on inner awareness, self-understanding, and moving past emotional blocks at your own pace.",
    status: "Proposed Category",
    symbol: "sparkles",
  },
  {
    id: "life-direction",
    title: "Life Direction",
    subtitle: "Proposed Category",
    description:
      "A grounded look at the themes shaping your current chapter, helping you weigh choices with quiet confidence.",
    status: "Proposed Category",
    symbol: "compass",
  },
  {
    id: "general-guidance",
    title: "General Tarot Guidance",
    subtitle: "Proposed Category",
    description:
      "An open, unhurried reading for overall reflection when you are seeking perspective rather than a single specific question.",
    status: "Proposed Category",
    symbol: "moon",
  },
  {
    id: "sacred-spells",
    title: "Sacred Spells & Intention Rituals",
    subtitle: "Proposed Category",
    description:
      "Mindful, positive-intention spell work and gentle energy rituals crafted around clarity, calm, protection, and personal renewal.",
    status: "Proposed Category",
    symbol: "wand",
  },
];
