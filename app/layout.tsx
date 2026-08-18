import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "GLV PROJECT — Immobilier",
  description: "Le jeu de stratégie où chaque joueur dirige son agence immobilière.",
  openGraph: {
    title: "GLV PROJECT — Immobilier",
    description: "Décrochez les meilleurs mandats et bâtissez l’agence la plus performante.",
    type: "website",
    images: [{ url: "/og.png", width: 1536, height: 864, alt: "GLV PROJECT — Immobilier" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GLV PROJECT — Immobilier",
    description: "Dirigez votre agence et remportez les mandats les plus rentables.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
