import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

const baseUrl = "https://maqsoud.tech"; // ← mettre à jour si déployé sur un autre domaine

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Maqsoud TAWALIOU — Links",
  description:
    "Agentic Engineer & Consultant IA — Retrouvez mon portfolio, GitHub, LinkedIn et mes coordonnées en un seul endroit.",
  keywords: [
    "Maqsoud TAWALIOU",
    "Agentic Engineer",
    "Consultant IA",
    "portfolio",
    "développeur",
    "links",
  ],
  authors: [{ name: "Maqsoud TAWALIOU", url: baseUrl }],
  creator: "Maqsoud TAWALIOU",
  openGraph: {
    type: "website",
    url: baseUrl,
    siteName: "Maqsoud TAWALIOU",
    title: "Maqsoud TAWALIOU — Links",
    description:
      "Agentic Engineer & Consultant IA — Portfolio, GitHub, LinkedIn et contact.",
    images: [
      {
        url: "/maqsoud.png",
        alt: "Maqsoud TAWALIOU",
      },
    ],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maqsoud TAWALIOU — Links",
    description:
      "Agentic Engineer & Consultant IA — Portfolio, GitHub, LinkedIn et contact.",
    images: ["/maqsoud.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: baseUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${figtree.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
