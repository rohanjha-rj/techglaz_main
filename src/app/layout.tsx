import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { ToastProvider } from "@/components/shared/ToastProvider";
import CommandPalette from "@/components/shared/CommandPalette";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://techglaz.tech";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s | Techglaz Labs",
    default: "Techglaz Labs — High-End Engineering Professional Development & Training",
  },
  description: "Techglaz Labs Private Limited delivers premium specialized engineering training, R&D projects, and internship tracks in CSE, IT, VLSI, VLSI Design, IoT, Embedded Systems, and Mechanical Engineering in collaboration with IITs, CDAC, and Cyber Cells.",
  keywords: [
    "Techglaz",
    "Techglaz Labs",
    "Engineering Training",
    "VLSI Training",
    "Embedded Systems",
    "IoT Internships",
    "IIT Collaboration",
    "Bhagalpur IT Training",
    "CSE Internship",
    "Mechanical R&D",
  ],
  alternates: {
    canonical: "./",
  },
  authors: [{ name: "Techglaz Labs Private Limited" }],
  creator: "Techglaz Labs",
  publisher: "Techglaz Labs",
  openGraph: {
    title: "Techglaz Labs — High-End Engineering Professional Development",
    description: "Specialized engineering training, R&D projects, and internship tracks in CSE, VLSI, IoT, Embedded Systems, and Mechanical Engineering.",
    url: siteUrl,
    siteName: "Techglaz Labs",
    images: [
      {
        url: "/logo.png",
        width: 500,
        height: 500,
        alt: "Techglaz Labs Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Techglaz Labs — High-End Engineering Professional Development",
    description: "Specialized engineering training and internship tracks in CSE, VLSI, IoT, Embedded Systems, and Mechanical Engineering.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Techglaz Labs",
  legalName: "Techglaz Labs Private Limited",
  alternateName: [
    "Techglaz",
    "Techglaz Labs",
    "Techglaz Labs Private Limited",
    "Techglaz Labs Pvt Ltd",
  ],
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description:
    "Techglaz Labs Private Limited delivers premium specialized engineering training, R&D projects, and internship tracks in CSE, IT, VLSI, VLSI Design, IoT, Embedded Systems, and Mechanical Engineering in collaboration with IITs, CDAC, and Cyber Cells.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ANK Villa, Near Manorama ITI, Sabour",
    addressLocality: "Bhagalpur",
    addressRegion: "Bihar",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "25.2505593",
    longitude: "87.0370938",
  },
  telephone: "+919137866957",
};

import { LanguageProvider } from "@/context/LanguageContext";
import TechglazAIAssistant from "@/components/shared/TechglazAIAssistant";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-slate-900 text-slate-50 font-sans"
        suppressHydrationWarning
      >
        <SessionProvider>
          <LanguageProvider>
            <ThemeProvider>
              <ToastProvider>
                {children}
                <CommandPalette />
                <TechglazAIAssistant />
              </ToastProvider>
            </ThemeProvider>
          </LanguageProvider>
        </SessionProvider>
      </body>
    </html>
  );
}



