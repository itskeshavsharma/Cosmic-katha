export interface TestimonialItem {
  id: string;
  clientName: string;
  clientNameHi: string;
  sessionType: string;
  sessionTypeHi: string;
  quote: string;
  quoteHi: string;
}

export const testimonials: TestimonialItem[] = [
  {
    id: "testimonial-1",
    clientName: "Lalita Choudhary",
    clientNameHi: "ललिता चौधरी",
    sessionType: "Personal Guidance & Tarot",
    sessionTypeHi: "व्यक्तिगत मार्गदर्शन एवं टैरो",
    quote:
      "I felt genuinely heard from the very first minute. Ms. Preeti Sharma explained every card with so much calmness and warmth that my confusion slowly settled into clear, practical peace.",
    quoteHi:
      "पहले ही मिनट से मुझे लगा कि मेरी बात को पूरे मन से सुना जा रहा है। Ms. Preeti Sharma ने हर कार्ड को इतनी शांति और अपनेपन से समझाया कि मेरी उलझन धीरे-धीरे स्पष्टता और सुकून में बदल गई।",
  },
  {
    id: "testimonial-2",
    clientName: "Rakesh Jain",
    clientNameHi: "राकेश जैन",
    sessionType: "Career & Life Direction",
    sessionTypeHi: "करियर एवं जीवन की दिशा",
    quote:
      "What stood out most was the grounded honesty of the session. There was no drama or fear—just thoughtful perspective that helped me look at my career decision with steady confidence.",
    quoteHi:
      "सत्र की सबसे खास बात इसकी सहज और सच्ची स्पष्टता थी। कोई दिखावा या डर नहीं—बस एक संतुलित दृष्टिकोण जिसने मुझे अपने करियर से जुड़े फैसले को शांत आत्मविश्वास से देखने में मदद की।",
  },
  {
    id: "testimonial-3",
    clientName: "Aarav Sharma",
    clientNameHi: "आरव शर्मा",
    sessionType: "General Tarot Guidance",
    sessionTypeHi: "सामान्य टैरो मार्गदर्शन",
    quote:
      "My online session with Cosmic Katha felt unhurried and deeply comforting. It felt less like a reading and more like an insightful conversation that stayed with me for days.",
    quoteHi:
      "Cosmic Katha के साथ मेरा ऑनलाइन सत्र बहुत ही सहज और सुकून देने वाला था। यह किसी सामान्य रीडिंग से ज्यादा एक गहन और सार्थक बातचीत जैसा अनुभव था।",
  },
  {
    id: "testimonial-4",
    clientName: "Priyanka Verma",
    clientNameHi: "प्रियंका वर्मा",
    sessionType: "Love & Relationships Tarot",
    sessionTypeHi: "प्रेम एवं रिश्ते टैरो",
    quote:
      "Ms. Preeti Sharma brings rare patience and gentleness to her readings. She helped me understand my own emotions more clearly without ever judging or rushing the conversation.",
    quoteHi:
      "Ms. Preeti Sharma अपनी रीडिंग में अद्भुत धैर्य और कोमलता लाती हैं। उन्होंने बिना किसी जल्दबाजी या निर्णय के मुझे अपनी भावनाओं को बेहतर ढंग से समझने में मदद की।",
  },
];
