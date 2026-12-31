import type { Metadata } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { profile } from "@/data/content";
import "./globals.css";

// Bricolage Grotesque for headings (width axis used by the condensed name on the home page), Hanken Grotesk for reading text.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-bricolage" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-ilies.vercel.app"),
  title: { default: `${profile.name}, ${profile.title}`, template: `%s | ${profile.name}` },
  description: profile.heroText,
  openGraph: { type: "website", locale: "fr_FR" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${bricolage.variable} ${hanken.variable}`}>
      <body className="min-h-dvh font-sans antialiased">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-bg">
          Aller au contenu
        </a>
        <Nav />
        <main id="contenu">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
