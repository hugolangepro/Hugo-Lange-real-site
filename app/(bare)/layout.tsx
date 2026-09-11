import { ReactNode } from "react";

// ============================================================
// PAGES AUTONOMES — aucune navigation, aucun pied de page,
// aucun lien vers le reste du site.
//
// Les pages placées ici sont volontairement isolées : on n'y accède
// qu'en connaissant l'adresse exacte. Elles doivent toutes déclarer
//   export const metadata = { robots: { index: false, follow: false } }
// et ne jamais être ajoutées à app/sitemap.ts ni à components/Nav.tsx.
//
// ⚠️ Ne jamais les lister dans app/robots.ts : robots.txt est public,
// un Disallow y révélerait l'adresse que l'on cherche à garder discrète.
// ============================================================
export default function BareLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
