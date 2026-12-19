import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, League_Spartan, Noto_Serif, Noto_Serif_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  weight: ["500", "600", "700"],
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const leagueSpartan = League_Spartan({
  weight: ["600", "700"],
  variable: "--font-brand",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const sanskritLatin = Noto_Serif({
  weight: "400",
  variable: "--font-sanskrit-latin",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: false,
});

const sanskritDevanagari = Noto_Serif_Devanagari({
  weight: "400",
  variable: "--font-sanskrit-devanagari",
  subsets: ["devanagari"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Bluish Boy | Bhakti Yoga, Bhagavad Gita & Krishna Wisdom",
  description: "Explore Bhakti Yoga, the Bhagavad Gita, and Krishna's Vrindavana pastimes through illuminated stories, articles, and guided reading paths.",
  icons: {
    icon: "/BB.png?v=2",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${plusJakarta.variable} ${leagueSpartan.variable} ${sanskritLatin.variable} ${sanskritDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
