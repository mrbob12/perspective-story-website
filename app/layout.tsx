import type { Metadata } from "next";
import { Inter, Playfair_Display, Pinyon_Script } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@next/third-parties/google";
import WhatsAppWidget from "./components/WhatsAppWidget";
import ChatAssistant from "./components/ChatAssistant";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const pinyon = Pinyon_Script({
  weight: "400",
  variable: "--font-pinyon",
  subsets: ["latin"],
});

const rengok = localFont({
  src: "../public/fonts/Rengok.ttf",
  variable: "--font-rengok-local",
});

export const metadata: Metadata = {
  title: "The Perspective Story | Luxury Wedding Photography & Cinematic Films",
  description: "We Don’t Just Capture Weddings. We Preserve Legacies. 1000+ Weddings | Since 2017 | Nagpur, Mumbai, Pune to Worldwide Destinations. Founded by Gaurav Raut & Bobby Raut.",
  keywords: [
    "Luxury Wedding Photography",
    "Destination Wedding Photographer India",
    "Cinematic Wedding Films",
    "Nagpur Wedding Photographer",
    "Mumbai Luxury Wedding Cinematography",
    "Pre-Wedding Shoot Maharashtra",
    "The Perspective Story",
    "Gaurav Raut",
    "Bobby Raut",
  ],
  authors: [{ name: "The Perspective Story" }],
  creator: "The Perspective Story",
  publisher: "The Perspective Story",
  metadataBase: new URL("https://theperspectivestory.com"),
  openGraph: {
    title: "The Perspective Story | Luxury Wedding Photography & Films",
    description: "We Don't Just Capture Weddings. We Preserve Legacies. 1000+ Celebrations Documented Across the Globe.",
    url: "https://theperspectivestory.com",
    siteName: "The Perspective Story",
    images: [
      {
        url: "/images/luxury_emblem.png",
        width: 1200,
        height: 630,
        alt: "The Perspective Story - Luxury Wedding Photography",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Perspective Story | Luxury Wedding Photography",
    description: "Preserving legacies with fine art cinematography and emotional storytelling.",
    images: ["/images/luxury_emblem.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PhotographyBusiness",
  "name": "The Perspective Story",
  "image": "https://theperspectivestory.com/images/luxury_emblem.png",
  "@id": "https://theperspectivestory.com",
  "url": "https://theperspectivestory.com",
  "telephone": "+918766731880",
  "priceRange": "$$$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "P No. 58, Om Shri Sai Nagar Society, Manewada, Besa Road",
    "addressLocality": "Nagpur",
    "addressRegion": "Maharashtra",
    "postalCode": "440027",
    "addressCountry": "IN"
  },
  "founder": [
    {
      "@type": "Person",
      "name": "Gaurav Raut"
    },
    {
      "@type": "Person",
      "name": "Bobby Raut"
    }
  ],
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "09:00",
    "closes": "21:00"
  },
  "sameAs": [
    "https://www.youtube.com/@ThePerspectiveStory"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${rengok.variable} ${pinyon.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-matte-black text-ivory">
        {children}
        <WhatsAppWidget />
        <ChatAssistant />
        <Analytics />
      </body>
      <GoogleAnalytics gaId="AW-1067526145" />
    </html>
  );
}
