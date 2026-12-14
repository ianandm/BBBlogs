import type { Metadata } from "next";
import { Hind, Noto_Serif, Noto_Serif_Devanagari, Poppins, Rozha_One } from "next/font/google";
import "./globals.css";

const rozhaOne = Rozha_One({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
});

const hind = Hind({
  weight: ["400", "500", "600"],
  variable: "--font-body",
  subsets: ["latin"],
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

const poppins = Poppins({
  weight: ["600", "700"],
  variable: "--font-brand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bluish Boy | Bhakti Yoga, Bhagavad Gita & Krishna Wisdom",
  description: "Explore Bhakti Yoga, the Bhagavad Gita and the Mahabharata through simple articles, children’s stories and guided reading paths. Wisdom for the journey.",
  icons: {
    icon: "/BB.png?v=2",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${rozhaOne.variable} ${hind.variable} ${sanskritLatin.variable} ${sanskritDevanagari.variable} ${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
