"use client";

import { useState } from "react";

// ============================================================
// Lecteur YouTube « façade » : on affiche d'abord la vignette,
// et l'iframe n'est chargée qu'au clic.
//
// Deux avantages : la page ne traîne pas trois scripts YouTube au
// chargement, et la lecture démarre sur place, sans quitter le site.
//
// Si le diffuseur a désactivé l'intégration, le lecteur affichera
// lui-même « Regarder sur YouTube » après le clic — le bouton de
// secours en bas de la vignette reste là pour ce cas.
// ============================================================
export default function YouTubeLite({
  id,
  title,
  watchLabel,
}: {
  id: string;
  title: string;
  watchLabel: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(
    `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`
  );

  if (playing) {
    return (
      <div className="aspect-video w-full overflow-hidden border border-white/10 bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden border border-white/10 bg-white/[0.03]">
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={title}
        className="group absolute inset-0 block h-full w-full cursor-pointer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumb}
          alt=""
          // Toutes les vidéos n'ont pas de vignette en maxres : on retombe sur hqdefault.
          onError={() => setThumb(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/10" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-black/40 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 md:h-20 md:w-20">
            <span className="ml-1 block h-0 w-0 border-y-[11px] border-l-[18px] border-y-transparent border-l-white" />
          </span>
        </span>
      </button>

      {/* Secours : reste accessible si l'intégration est refusée. */}
      <a
        href={`https://www.youtube.com/watch?v=${id}`}
        target="_blank"
        rel="noreferrer"
        className="absolute bottom-4 left-4 z-10 text-[11px] uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white"
      >
        {watchLabel} ↗
      </a>
    </div>
  );
}
