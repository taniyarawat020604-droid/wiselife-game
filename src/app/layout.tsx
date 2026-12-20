import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The WiseLife 60-Second Yoga Challenge",
  description:
    "Five yoga poses. Sixty seconds. One chance to discover your inner yogi. Play the WiseLife 60-Second Yoga Challenge — real-time, browser-based pose detection, no download required.",
  metadataBase: new URL("https://wiselife.in"),
  openGraph: {
    title: "The WiseLife 60-Second Yoga Challenge",
    description: "5 Poses. 60 Seconds. How Flexible Are You?",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#294B38",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal font-sans">
        {children}
      </body>
    </html>
  );
}
