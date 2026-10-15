"use client";

import { useEffect, useRef, useState } from "react";

// Curseur personnalisé : anneau qui suit la souris avec inertie,
// devient une pastille au survol des éléments [data-cursor="…"] :
// la valeur de l'attribut est le texte affiché ("play" → PLAY, "view" → VIEW).
// Rendu uniquement sur les appareils avec souris (pointer: fine).
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const play = label !== null;

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;

    let x = -100;
    let y = -100;
    let cx = -100;
    let cy = -100;
    let id = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hit = target.closest<HTMLElement>("[data-cursor]");
      if (hit?.dataset.cursor) setLabel(hit.dataset.cursor);
      else setLabel(null);
    };
    const tick = () => {
      cx += (x - cx) * 0.35;
      cy += (y - cy) * 0.35;
      el.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      id = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    id = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(id);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`pointer-events-none fixed left-0 top-0 z-[100] hidden items-center justify-center rounded-full border transition-[width,height,background-color] duration-300 md:flex ${
        play
          ? "h-20 w-20 border-white/0 bg-white text-black"
          : "h-4 w-4 border-white/60 bg-transparent"
      }`}
    >
      <span
        className={`text-[10px] font-semibold uppercase tracking-[0.2em] transition-opacity duration-200 ${
          play ? "opacity-100" : "opacity-0"
        }`}
      >
        {label ?? ""}
      </span>
    </div>
  );
}
