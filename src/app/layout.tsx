import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Prabhu Karate Academy | Best Karate & Self-Defense Classes in Kharagpur",
  description: "Train at Kharagpur's premier martial arts academy at Talbagicha. Offering specialized Kids Karate, Women's Self-Defense, and Professional Belt & Tournament Training since 1985.",
  keywords: [
    "Best Karate Classes in Kharagpur",
    "Karate Academy Near Me",
    "Self Defense Classes in Kharagpur",
    "Kids Karate Classes in Kharagpur",
    "Women's Self Defense in Kharagpur",
    "Martial Arts Academy in Kharagpur",
    "Talbagicha Karate Club",
    "Prabhu Karate Academy"
  ],
  openGraph: {
    title: "Prabhu Karate Academy | Best Karate & Self-Defense Classes in Kharagpur",
    description: "Build discipline, fitness, and self-defense skills under certified black belt instructors. Trial classes available. Located at Chittaranjan Club, Talbagicha.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/group_students_1.png",
        width: 1200,
        height: 630,
        alt: "Prabhu Karate Academy Students",
      }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${outfit.variable} ${inter.variable} min-h-full bg-white text-brand-text-dark antialiased`}>
        {children}
      </body>
    </html>
  );
}
