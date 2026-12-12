export interface TestimonialItem {
  id: string;
  clientName: string;
  sessionType: string;
  quote: string;
  isPlaceholder: boolean;
}

// Editable client reflection entries — update quotes with genuine client words anytime
export const testimonials: TestimonialItem[] = [
  {
    id: "testimonial-1",
    clientName: "Lalita Choudhary",
    sessionType: "Personal Guidance & Tarot",
    quote:
      "Editable placeholder for Lalita Choudhary — replace with a genuine client reflection shared with permission.",
    isPlaceholder: true,
  },
  {
    id: "testimonial-2",
    clientName: "Rakesh Jain",
    sessionType: "Career & Life Direction",
    quote:
      "Editable placeholder for Rakesh Jain — replace with real client feedback describing their consultation experience.",
    isPlaceholder: true,
  },
  {
    id: "testimonial-3",
    clientName: "Aarav Sharma",
    sessionType: "Astrology & Clarity Session",
    quote:
      "Editable placeholder for Aarav Sharma — reserved for authentic seeker words once approved for sharing.",
    isPlaceholder: true,
  },
  {
    id: "testimonial-4",
    clientName: "Priyanka Verma",
    sessionType: "Love & Relationships Tarot",
    quote:
      "Editable placeholder for Priyanka Verma — add or update genuine testimonial text in src/data/testimonials.ts.",
    isPlaceholder: true,
  },
];
