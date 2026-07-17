"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Défilement inertiel doux (désactivé automatiquement sur écrans tactiles par Lenis).
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 0.7 });
    let id = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  return null;
}
