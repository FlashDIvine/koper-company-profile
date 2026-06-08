import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://koper-kopi.vercel.app"),
  title: "KOPER | Kopinya Para Pelajar - Kopi Berkualitas Harga Pelajar",
  description: "KOPER (Kopi Pelajar) menyajikan kopi premium seduhan Moka Pot dengan harga terjangkau yang ramah di kantong pelajar dan mahasiswa. Pesan mudah via WhatsApp!",
  keywords: ["kopi pelajar", "koper kopi", "kopi murah mahasiswa", "kopi moka pot", "kopi susu gula aren", "kopi terdekat"],
  authors: [{ name: "KOPER Kopi Pelajar" }],
  openGraph: {
    title: "KOPER | Kopinya Para Pelajar",
    description: "Kopi berkualitas tinggi dengan harga yang tetap ramah untuk kantong pelajar dan mahasiswa. Pesan sekarang langsung antar via WhatsApp!",
    url: "https://koper-kopi.vercel.app",
    siteName: "KOPER Kopi Pelajar",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/hero-coffee.png",
        width: 1200,
        height: 630,
        alt: "KOPER Kopi Pelajar - Kopinya Para Pelajar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KOPER | Kopinya Para Pelajar",
    description: "Kopi berkualitas tinggi dengan harga yang tetap ramah untuk kantong pelajar dan mahasiswa.",
    images: ["/images/hero-coffee.png"],
  },
  icons: {
    icon: "/logo/logo.png",
    shortcut: "/logo/logo.png",
    apple: "/logo/logo.png",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#362217", // Beautiful browser bar styling for mobile devices
  width: "device-width",
  initialScale: 1,
  maximumScale: 5, // Accessibility: allow standard text-zooming
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth`}>
      <body className="antialiased text-primary-dark bg-cream">
        {children}
      </body>
    </html>
  );
}
