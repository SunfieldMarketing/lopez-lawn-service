import type { Metadata } from "next";
import { Hanken_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({
  weight: ["600", "700"],
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lopez Lawn Service | Fresno's Premium Lawn Care & Irrigation",
  description:
    "Expert lawn care, sod installation, sprinkler repair & firewise landscaping in Fresno, CA. Family-owned since 2017 with 20+ years of experience. 5.0 stars on Yelp. Call (559) 776-2901 for a free quote!",
  keywords: [
    "lawn care Fresno",
    "sprinkler repair Fresno CA",
    "sod installation Fresno",
    "lawn mowing Fresno",
    "weed removal Fresno",
    "firewise landscaping",
    "irrigation repair Fresno",
    "Lopez Lawn Service",
    "lawn service Clovis CA",
    "lawn service Madera CA",
  ],
  authors: [{ name: "Rodrigo L." }],
  openGraph: {
    title: "Lopez Lawn Service | Fresno's Premium Lawn Care",
    description:
      "Expert sod installation, sprinkler repair & lawn maintenance in Fresno, CA. 5.0 Stars on Yelp. Family-owned & operated since 2017.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`light ${hanken.variable} ${inter.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body className="bg-background text-on-background font-body-md overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
