import type { Metadata } from "next";
import { Unbounded, Instrument_Serif, DM_Sans, Reddit_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-unbounded",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-dm-sans",
});

const redditSans = Reddit_Sans({
  subsets: ["latin"],
  variable: "--font-reddit-sans",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: "Gapy Nexus- The best agency for all brand designs",
  description:
    "We provide Creative and Digital Solutions that Help Businesses Build Strong Brands and Connect with their Audience.",
  openGraph: {
    title: "Gapy Nexus- The best agency for all brand designs",
    description: "We provide Creative and Digital Solutions that Help Businesses Build Strong Brands and Connect with their Audience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${unbounded.variable} ${instrumentSerif.variable} ${redditSans.variable} ${plusJakartaSans.variable} bg-[#080808] text-[#f2ede4] overflow-x-hidden antialiased`}>
        {children}
      </body>
    </html>
  );
}