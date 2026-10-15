import type { Metadata } from "next";
import PhotoPortfolio from "@/components/PhotoPortfolio";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import { photoPage } from "@/data/photos";

// Page non répertoriée : absente du menu, absente du sitemap, noindex
// (+ en-tête X-Robots-Tag sur /photo et /photo/* dans next.config.ts).
// Accessible uniquement par le lien direct hugolange.com/photo.
export const metadata: Metadata = {
  title: { absolute: `${photoPage.title} — Hugo Lange` },
  description: "Photographs by Hugo Lange.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "/photo" },
  openGraph: {
    title: `${photoPage.title} — Hugo Lange`,
    description: "Photographs by Hugo Lange.",
    images: ["/photo/og.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/photo/og.jpg"],
  },
};

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <PhotoPortfolio />
    </>
  );
}
