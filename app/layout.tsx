import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import SectionThemer from "@/components/SectionThemer";

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Enhanced Exterior Cleaning — Hertfordshire",
  description:
    "Owner-operated exterior cleaning across Hertfordshire. Driveways, patios, roofs, gutters, render and UPVC — soft-wash certified, fully insured, DBS-checked.",
  metadataBase: new URL("https://enhancedexteriorcleaning.co.uk"),
  openGraph: {
    title: "Enhanced Exterior Cleaning — Hertfordshire",
    description:
      "Driveways, patios, roofs, gutters and render — done properly, across Hertfordshire.",
    locale: "en_GB",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={jetbrainsMono.variable}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LenisProvider />
        <SectionThemer />
        {children}
      </body>
    </html>
  );
}
