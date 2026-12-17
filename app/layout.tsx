import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Instrument_Serif, Inter_Tight, Poppins, Urbanist } from "next/font/google";
import { Experience } from "@/components/providers/Experience";
import { person, site, socials } from "@/data/portfolio";
import "./globals.css";
import "./v3.css";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** the giant hero marquee: light, regular and extra-bold italic */
const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["300", "400", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.shortTitle}` },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: person.name, url: site.url }],
  creator: person.name,
  alternates: {
    canonical: "/",
    types: { "text/markdown": "/index.md" },
  },
  // the share image comes from app/opengraph-image.jpg (a small JPEG, so WhatsApp shows it)
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: `${person.name} · VzualVibe`,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1 },
  category: "Video editing and web development",
  other: {
    "profile:links": socials.map((s) => s.href).join(" "),
    // local search hints
    "geo.region": site.geo.region,
    "geo.placename": site.geo.city,
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF8",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-motion="on"
      data-tone="light"
      className={`${instrument.variable} ${geist.variable} ${geistMono.variable} ${poppins.variable} ${interTight.variable} ${urbanist.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="v-body">
        <noscript>
          <style>{`.loader,.v-intro{display:none!important}`}</style>
        </noscript>
        <Experience>{children}</Experience>
      </body>
    </html>
  );
}
