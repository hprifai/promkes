
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";



const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Promosi Kesehatan | Puskesmas",
    template: "%s | Promosi Kesehatan",
  },

  description:
    "Portal informasi dan edukasi kesehatan masyarakat. Temukan informasi kesehatan, artikel edukasi, kegiatan, dan layanan promosi kesehatan.",

  applicationName: "Promosi Kesehatan",

  keywords: [
    "promosi kesehatan",
    "edukasi kesehatan",
    "Puskesmas",
    "informasi kesehatan",
    "kesehatan masyarakat",
    "pola hidup sehat",
  ],

  authors: [
    {
      name: "Tim Promosi Kesehatan",
    },
  ],

  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "Promosi Kesehatan",
    title: "Promosi Kesehatan | Puskesmas",
    description:
      "Informasi dan edukasi kesehatan untuk masyarakat.",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Promosi Kesehatan",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Promosi Kesehatan | Puskesmas",
    description:
      "Informasi dan edukasi kesehatan untuk masyarakat.",
    images: ["/images/hero.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="teal" data-scroll-behavior="smooth">
      <body
        className={`${plusJakarta.variable} ${inter.variable} font-body antialiased`}
      >
        <Navbar />
        <div className="min-h-screen">
          {children}
        </div>

        <Footer />
      </body>
    </html>
  );
}
