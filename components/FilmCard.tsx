"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Film, categoryLabels, youtubeThumb } from "@/data/films";

// Grid card: film image, video plays (muted) on hover.
// On touch devices (no real hover), the preview is disabled so a single
// tap goes straight to the film page.
export default function FilmCard({ film }: { film: Film }) {
  const [hovered, setHovered] = useState(false);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  return (
    <Link
      href={`/films/${film.slug}`}
      className="group block"
      data-cursor="play"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-video overflow-hidden bg-white/5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={film.poster ?? youtubeThumb(film.youtubeId)}
          alt={film.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {canHover && hovered && film.youtubeId && (
          <iframe
            className="pointer-events-none absolute inset-0 h-full w-full scale-[1.35]"
            src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist=${film.youtubeId}&modestbranding=1&rel=0`}
            title={film.title}
            allow="autoplay; encrypted-media"
          />
        )}
      </div>
      <div className="mt-3 flex items-baseline justify-between">
        <h3 className="font-(family-name:--font-display) text-xl font-bold uppercase md:text-2xl">
          {film.title}
        </h3>
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
          {categoryLabels[film.category]}
        </p>
      </div>
    </Link>
  );
}
