import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { Archivo, Inter } from "next/font/google";
import { site } from "@/data/site";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["500", "700", "900"],
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
    locale: "en_US",
    images: ["/og.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: ["/og.jpg"],
  },
};

// ============================================================
// LAYOUT RACINE — uniquement <html>, <body> et les polices.
// La navigation et le pied de page vivent dans app/(main)/layout.tsx,
// pour que les pages du groupe app/(bare)/ puissent s'en passer.
// ============================================================
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning : certaines extensions de navigateur
    // (LanguageTool, Grammarly, Dark Reader…) ajoutent des attributs sur <html>
    // avant l'hydratation de React, ce qui déclenche une fausse alerte.
    // La suppression ne vaut que pour les attributs de cette balise : les vraies
    // erreurs d'hydratation dans les pages continuent d'être signalées.
    <html lang="en" suppressHydrationWarning>
      <body className={`${archivo.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
