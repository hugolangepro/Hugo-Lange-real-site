import type { Metadata } from "next";
import MotoPage from "@/components/MotoPage";
import { copy } from "@/data/moto";

// Unlisted page: not in the menu, not in the sitemap, noindex.
export const metadata: Metadata = {
  // `absolute` overrides the root layout's "%s — Hugo Lange" template.
  title: { absolute: copy.en.metaTitle },
  description: copy.en.metaDesc,
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "/cadrage-moto/en" },
};

export default function Page() {
  return <MotoPage lang="en" />;
}
