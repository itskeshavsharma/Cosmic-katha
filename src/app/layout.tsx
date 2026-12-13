import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Noto_Sans_Devanagari } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { siteConfig } from "@/data/siteConfig";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://cosmickatha.example.com"
  ),
  title: `${siteConfig.brandName} | ${siteConfig.brandTagline}`,
  description:
    "Cosmic Katha offers calm, intuitive tarot readings and thoughtful astrology guidance to help you find personal clarity and perspective.",
  keywords: [
    "Cosmic Katha",
    "tarot reading",
    "astrology guidance",
    "intuitive tarot",
    "spiritual clarity",
    "personal guidance",
  ],
  openGraph: {
    title: `${siteConfig.brandName} — ${siteConfig.brandTagline}`,
    description:
      "Calm, intuitive tarot readings and thoughtful celestial reflection for clarity and personal insight.",
    type: "website",
    siteName: siteConfig.brandName,
    images: [
      {
        url: "/images/tarot-cards.png",
        width: 552,
        height: 531,
        alt: "Cosmic Katha celestial tarot cards",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} — ${siteConfig.brandTagline}`,
    description:
      "Calm, intuitive tarot readings and thoughtful celestial reflection for clarity and personal insight.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${notoDevanagari.variable} scroll-smooth`}
    >
      <head>
        <link
          rel="preload"
          href="/audio/tarot-meditation.mp3"
          as="audio"
          type="audio/mpeg"
        />
      </head>
      <body className="min-h-screen bg-[#08050D] text-white antialiased selection:bg-[#8500F5]/40 selection:text-white">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
