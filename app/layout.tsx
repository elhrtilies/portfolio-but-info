import type { Metadata } from "next";
import { Geist, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import RevealObserver from "@/components/RevealObserver";
import { profile } from "@/data/content";
import "./globals.css";

// Geist for reading text, Space Grotesk kept for headings and display type, JetBrains Mono for technical labels.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-ilies.vercel.app"),
  title: { default: `${profile.name}, ${profile.title}`, template: `%s | ${profile.name}` },
  description: profile.heroText,
  openGraph: { type: "website", locale: "fr_FR", images: [profile.heroImage.src] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang="fr" className={`${geist.variable} ${grotesk.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh font-sans antialiased">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-bg">
          Aller au contenu
        </a>
        <Nav />
        <main id="contenu">{children}</main>
        <RevealObserver />
        <Footer />
      </body>
    </html>
  );
}
