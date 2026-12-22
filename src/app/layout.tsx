import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollCTA from "@/components/ScrollCTA";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { FACTS } from "@/lib/facts";

const cinzel = Cinzel({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Island Rock Golf Estate | Accessible Luxury in Mozambique",
    template: "%s | Island Rock Golf Estate",
  },
  description: `${FACTS.positioningLine} ${FACTS.golf.holes} holes, ${FACTS.villas.planned} private villas and a sea-facing hotel — all at concept stage in ${FACTS.location}.`,
  keywords: ["Mozambique golf estate", "golf villas Mozambique", "beachfront villas", "Jangamo property", "investment Mozambique", "Island Rock Golf Estate"],
  metadataBase: new URL("https://islandrockestate.com"),
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://islandrockestate.com",
    siteName: "Island Rock Golf Estate",
    title: "Island Rock Golf Estate | Accessible Luxury in Mozambique",
    description: `${FACTS.positioningLine} ${FACTS.golf.holes} holes, ${FACTS.villas.planned} private villas and a sea-facing hotel — all at concept stage in ${FACTS.location}.`,
    images: [
      {
        url: "/images/estate-aerial-wide.jpg",
        width: 1200,
        height: 630,
        alt: "Aerial view of Island Rock Golf Estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Island Rock Golf Estate | Accessible Luxury in Mozambique",
    description: "A private golf and beachfront estate in Jangamo, Mozambique.",
    images: ["/images/estate-aerial-wide.jpg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={`${cinzel.variable} ${inter.variable}`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navigation />
          <main style={{ minHeight: '100vh' }}>
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
        <WhatsAppFloat />
        <ScrollCTA />
        <GoogleAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              "name": "Island Rock Golf Estate",
              "url": "https://islandrockestate.com",
              "logo": "https://islandrockestate.com/images/island-rock-logo.png",
              "image": "https://islandrockestate.com/images/estate-aerial-wide.jpg",
              "description": `${FACTS.positioningLine} ${FACTS.golf.holes} holes, ${FACTS.villas.planned} private villas and a sea-facing hotel — all at concept stage in ${FACTS.location}.`,
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Jangamo",
                "addressRegion": "Inhambane Province",
                "addressCountry": "MZ"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": -23.85,
                "longitude": 35.42
              },
              "sameAs": [
                "https://www.instagram.com/island_rock_estate/",
                "https://www.facebook.com/share/19U2vXtcWx/"
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "sales",
                "email": "shane@islandrockestate.com",
                "telephone": "+258-85-062-7916"
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Island Rock Golf Estate",
              "url": "https://islandrockestate.com",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://islandrockestate.com/?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
      </body>
    </html>
  );
}
