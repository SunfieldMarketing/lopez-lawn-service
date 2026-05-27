import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lopez Lawn Service | Lawn Care & Sprinkler Repair in Fresno, CA",
  description: "Get Fresno's best lawn care, mowing, sod installation, and sprinkler repair. Over 20 years of family-owned experience. Fast, clean, and reliable. Call (559) 776-2901 for a free quote!",
  keywords: ["lawn care Fresno", "sprinkler repair Fresno", "lawn mowing Fresno", "sod installation Fresno", "weed removal Fresno", "firewise landscaping Fresno", "drip system repair Fresno", "Lopez Lawn Service"],
  authors: [{ name: "Rodrigo L." }],
  openGraph: {
    title: "Lopez Lawn Service | Lawn Care & Landscaping in Fresno, CA",
    description: "Fresno's premier family-owned lawn care, sprinkler repair, and sod installation service. Rated 5.0 stars. Established in 2017.",
    type: "website",
    phoneNumbers: ["(559) 776-2901"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
