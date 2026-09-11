import type { Metadata } from "next";
import MotoPage from "@/components/MotoPage";
import { copy } from "@/data/moto";

// Page non répertoriée : absente du menu, absente du sitemap, noindex.
export const metadata: Metadata = {
  // `absolute` court-circuite le gabarit "%s — Hugo Lange" du layout racine.
  title: { absolute: copy.fr.metaTitle },
  description: copy.fr.metaDesc,
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "/cadrage-moto" },
};

export default function Page() {
  return <MotoPage lang="fr" />;
}
