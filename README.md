# Cosmic Katha — Tarot & Astrology Website

A luxury, dark-celestial Next.js website built for **Cosmic Katha**, featuring intuitive tarot readings, astrology consultations, storytelling, and WhatsApp booking integration with **Ms. Preeti Sharma**.

## Tech Stack
- **Next.js (App Router)** + **TypeScript**
- **Tailwind CSS** (v4)
- **Framer Motion** (with `prefers-reduced-motion` support)
- **Lucide React**
- **Google Fonts**: `Cormorant Garamond` (Headings) & `Manrope` (Body)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Customizing Editable Content

All settings and editable content are centralized in `src/data/`:

1. **`src/data/siteConfig.ts`**
   - Guide name (`Ms. Preeti Sharma`), WhatsApp number (`+91 89497 14838`), Google Maps studio link, and consultation modes
2. **`src/data/services.ts`**
   - Review or confirm the proposed Tarot Reading categories (`status`, descriptions, durations, fees)
   - Replace the Astrology consultation placeholders with confirmed services and pricing
3. **`src/data/testimonials.ts`**
   - Replace the clearly marked placeholder entries with genuine client reflections
4. **`public/images/`**
   - `tarot-cards.png` — HD isolated tarot card artwork (`1626x1713`)
   - `guide-portrait.jpg` — Original guide portrait

## Build & Deploy

```bash
npm run build
npm start
```

Deploy directly to Vercel, Netlify, or any Node.js hosting platform.
