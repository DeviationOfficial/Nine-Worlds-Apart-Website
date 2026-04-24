import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site-data";
import { getPublicSiteUrl } from "@/lib/public-url";
import { Navbar } from "@/components/Navbar";
import { CursorGlow } from "@/components/CursorGlow";
import { ScrollProgress } from "@/components/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/** Light trailer logotype — pairs with the cosmic / silver art (less heavy than bold condensed) */
const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hero-logo",
  display: "swap",
  adjustFontFallback: true,
});

const siteUrl = getPublicSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.brand} | Cinematic & Trailer Music Production`,
    template: `%s | ${site.brand}`,
  },
  description: `${site.brand} is a UK cinematic music production company led by composer ${site.founder}. Trailer, film, and hybrid orchestral music — represented by Ninja Tracks. Based in Southampton, UK.`,
  keywords: [
    "cinematic music",
    "trailer music",
    "hybrid orchestral",
    "Samuel Antony",
    site.brand,
    "Southampton",
    "sync licensing",
    "Ninja Tracks",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: site.brand,
    title: `${site.brand} | Cinematic & Trailer Music`,
    description: `Composer-led cinematic, trailer, and sync music. ${site.founder}, represented by Ninja Tracks.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} | Cinematic & Trailer Music`,
    description: `Composer-led cinematic, trailer, and sync music. ${site.founder}.`,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

function JsonLd() {
  const org = {
    "@context": "https://schema.org",
    "@type": ["MusicGroup", "Organization"],
    name: site.brand,
    legalName: site.companyLegal,
    url: siteUrl,
    description: `Cinematic, trailer, and sync-focused music production led by ${site.founder}.`,
    founder: {
      "@type": "Person",
      name: site.founder,
      alternateName: site.founderFull,
    },
    areaServed: { "@type": "Place", name: "United Kingdom" },
    // Street address not included: add only if/when a public business address is confirmed
  } as const;

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable}`}>
      <body className="font-sans min-h-dvh selection:bg-accent-blue/40">
        <JsonLd />
        <ScrollProgress />
        <CursorGlow />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
