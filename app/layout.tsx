import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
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
  metadataBase: new URL("https://goldensacks.example"),
  title: {
    default: "Golden Sacks — Premium Rice, Grown & Milled with Pride",
    template: "%s · Golden Sacks",
  },
  description:
    "Golden Sacks delivers premium, aromatic long-grain and basmati rice — sustainably farmed, carefully milled, and packed to preserve every grain's flavour and aroma.",
  keywords: [
    "premium rice",
    "basmati rice",
    "long grain rice",
    "Golden Sacks",
    "aromatic rice",
    "rice supplier",
  ],
  openGraph: {
    title: "Golden Sacks — Premium Rice",
    description:
      "Sustainably farmed, expertly milled premium rice for kitchens that care about quality.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        {children}
      </body>
    </html>
  );
}
