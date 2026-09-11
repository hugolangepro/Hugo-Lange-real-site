import { ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";

// ============================================================
// SITE PUBLIC (réalisation) — navigation, curseur, scroll fluide.
// Toutes les pages listées dans le menu vivent ici.
// ============================================================
export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  );
}
