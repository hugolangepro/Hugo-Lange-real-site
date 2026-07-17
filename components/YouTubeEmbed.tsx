"use client";

import { useState } from "react";
import { youtubeThumb } from "@/data/films";

// Lecteur léger : affiche la miniature, ne charge l'iframe YouTube qu'au clic.
export default function YouTubeEmbed({ id, title }: { id?: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  // Guard: nothing to render without a video ID.
  if (!id) return null;

  if (playing) {
    return (
      <div className="aspect-video w-full overflow-hidden bg-black">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      onClick={() => setPlaying(true)}
      className="group relative block aspect-video w-full overflow-hidden bg-black"
      data-cursor="play"
      aria-label={`Play ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={youtubeThumb(id)}
        alt={title}
        className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/60 bg-black/40 text-xl backdrop-blur-sm transition-transform group-hover:scale-110">
          ▶
        </span>
      </span>
    </button>
  );
}
