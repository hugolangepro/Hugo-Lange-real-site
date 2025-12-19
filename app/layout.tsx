import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Hugo Lange",
  description: "Réalisateur de courts-métrages",
};

import { Poiret_One } from "next/font/google";

const poiret = Poiret_One({ weight: "400", subsets: ["latin"] });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className={`bg-black text-white ${poiret.className}`}>
        <header className="p-6 flex justify-between items-center border-b border-white/20">
          <h1 className="text-xl font-semibold">HUGO LANGE</h1>
          <nav className="flex gap-6">
            <a href="/" className="hover:opacity-70">FILMS</a>
            <a href="/contact" className="hover:opacity-70">CONTACT</a>
          </nav>
        </header>
        <main className="p-8 max-w-4xl mx-auto">{children}</main>
      </body>
    </html>
  );
}