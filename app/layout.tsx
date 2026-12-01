import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import StructuredData from "@/components/StructuredData";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#fbf6ec",
  colorScheme: "light",
};

/**
 * Search-engine ownership verification. Provide the codes via environment
 * variables (e.g. in .env.local or your host dashboard) and the matching meta
 * tags are emitted automatically:
 *   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION — Google Search Console
 *   NEXT_PUBLIC_BING_SITE_VERIFICATION   — Bing Webmaster Tools
 */
const verification = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : {}),
  ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
    ? {
        other: {
          "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
        },
      }
    : {}),
};

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "Golden Sacks | Pishori & Basmati Rice Supplier Kenya",
    template: "%s | Golden Sacks Kenya",
  },
  description:
    "Golden Sacks supplies Pishori, basmati, jasmine & long grain rice in Kenya. Buy online — wholesale & retail delivery to Nairobi, Mombasa & Kisumu.",
  keywords: [
    "pishori rice Kenya",
    "buy rice online Kenya",
    "rice supplier Kenya",
    "basmati rice Kenya",
    "mwea pishori rice",
    "wholesale rice Kenya",
    "rice prices in Kenya",
    "premium rice Kenya",
    "jasmine rice Kenya",
    "long grain rice Kenya",
    "brown rice Kenya",
    "rice distributors Kenya",
    "best rice brand Kenya",
    "rice suppliers Nairobi",
    "buy basmati rice Kenya",
    "bulk rice Kenya",
    "aromatic rice Kenya",
    "biryani rice Kenya",
    "pilau rice Kenya",
    "rice wholesalers Nairobi",
    "25kg rice Kenya",
    "rice delivery Nairobi",
    "goldensacks",
    "golden sacks rice",
  ].join(", "),
  authors: [{ name: "Golden Sacks Entreprises" }],
  creator: SITE_NAME,
  publisher: "Golden Sacks Entreprises",
  ...(Object.keys(verification).length > 0 ? { verification } : {}),
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Golden Sacks | Pishori & Basmati Rice Supplier Kenya",
    description:
      "Kenya's leading premium rice supplier — Mwea Pishori, basmati, jasmine & long grain rice. Wholesale supply for hotels, restaurants, caterers & retailers across Nairobi, Mombasa & Kisumu.",
    type: "website",
    locale: "en_KE",
    url: SITE_URL,
    siteName: "Golden Sacks Kenya",
    images: [
      {
        url: `${SITE_URL}/logo.png`,
        width: 490,
        height: 340,
        alt: "Golden Sacks - Premium Rice Supplier Kenya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Golden Sacks | Pishori & Basmati Rice Kenya",
    description:
      "Premium rice supplier in Kenya. Mwea Pishori, Basmati, Jasmine & Long Grain rice. Wholesale and retail orders welcome.",
    images: [`${SITE_URL}/logo.png`],
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-KE"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
