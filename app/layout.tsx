import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import StructuredData from "@/components/StructuredData";
import "./globals.css";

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
  metadataBase: new URL("https://goldensack.co.ke"),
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
  ].join(", "),
  authors: [{ name: "Golden Sacks Entreprises" }],
  creator: "Golden Sacks",
  publisher: "Golden Sacks Entreprises",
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
    url: "https://goldensack.co.ke",
    siteName: "Golden Sacks Kenya",
    images: [
      {
        url: "https://goldensack.co.ke/logo.png",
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
    images: ["https://goldensack.co.ke/logo.png"],
  },
  alternates: {
    canonical: "https://goldensack.co.ke",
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
