"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { allPhotos, photoPage, photos, type Photo } from "@/data/photos";
import { site } from "@/data/site";

// ============================================================
// PORTFOLIO PHOTO — page autonome /photo (non répertoriée).
// Contenu et ordre : data/photos.ts.
// Ouverture plein écran, puis une grille où toutes les photos ont la
// même hauteur (paysage = 2 colonnes, portrait = 1). L'importance
// descend du haut vers le bas. Clic sur une photo → plein écran.
// ============================================================

const lg = (p: Photo) => `/photo/lg/${p.src}`;
const md = (p: Photo) => `/photo/md/${p.src}`;
const isLandscape = (p: Photo) => p.w > p.h;
const pad = (n: number) => String(n).padStart(2, "0");
const total = pad(allPhotos.length);

// ---------- Plein écran ----------
function Lightbox({
  index,
  onClose,
  onNav,
}: {
  index: number;
  onClose: () => void;
  onNav: (dir: 1 | -1) => void;
}) {
  const photo = allPhotos[index];
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [onClose, onNav]);

  // Précharge les voisines pour une navigation instantanée
  useEffect(() => {
    [1, -1].forEach((d) => {
      const n = allPhotos[(index + d + allPhotos.length) % allPhotos.length];
      const img = new Image();
      img.src = lg(n);
    });
  }, [index]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-lenis-prevent
      className="lightbox-in fixed inset-0 z-[90] flex flex-col bg-ink"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) onNav(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-6 py-5 text-xs uppercase tracking-[0.25em] md:px-10">
        <span className="tabular-nums text-white/50">
          {pad(index + 1)} / {total}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="nav-link text-white/80 hover:text-white"
        >
          Close
        </button>
      </div>

      {/* Clic sur le fond noir = fermer */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-4 md:px-24 md:pb-10"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={photo.src}
          src={lg(photo)}
          alt=""
          className="lightbox-img max-h-full max-w-full object-contain"
        />
        <button
          type="button"
          aria-label="Previous"
          onClick={() => onNav(-1)}
          className="arrow-link absolute inset-y-0 left-0 hidden w-24 items-center justify-center text-2xl text-white/40 hover:text-white md:flex"
        >
          <span className="arrow arrow-l">←</span>
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => onNav(1)}
          className="arrow-link absolute inset-y-0 right-0 hidden w-24 items-center justify-center text-2xl text-white/40 hover:text-white md:flex"
        >
          <span className="arrow arrow-r">→</span>
        </button>
      </div>
    </div>
  );
}

// ---------- Page ----------
export default function PhotoPortfolio() {
  const [open, setOpen] = useState<number | null>(null);
  const hero = photoPage.hero;

  const close = useCallback(() => setOpen(null), []);
  const nav = useCallback(
    (dir: 1 | -1) =>
      setOpen((i) =>
        i === null ? i : (i + dir + allPhotos.length) % allPhotos.length
      ),
    []
  );

  return (
    <>
      {/* ===== En-tête minimal ===== */}
      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <div className="flex items-center justify-between px-6 py-6 md:px-10">
          <a
            href="/"
            className="font-(family-name:--font-display) text-xl font-bold uppercase tracking-[0.25em] md:text-2xl"
          >
            {site.name}
          </a>
          <span className="text-sm uppercase tracking-[0.2em] opacity-80 md:text-base">
            {photoPage.title}
          </span>
        </div>
      </header>

      <main>
        {/* ===== Ouverture plein écran ===== */}
        <section className="relative h-svh w-full overflow-hidden">
          <button
            type="button"
            onClick={() => setOpen(0)}
            data-cursor="view"
            aria-label="Open photograph 1"
            className="absolute inset-0 cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photo/hero.jpg"
              alt=""
              width={hero.w}
              height={hero.h}
              fetchPriority="high"
              className="hero-fade h-full w-full object-cover"
            />
          </button>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-10">
            <h1
              className="hero-line font-(family-name:--font-display) text-6xl leading-[0.95] font-bold uppercase tracking-wide md:text-8xl"
              style={{ animationDelay: "0.4s" }}
            >
              {photoPage.title}
            </h1>
            <p
              className="hero-line hidden pb-3 text-xs uppercase tracking-[0.3em] text-white/70 md:block"
              style={{ animationDelay: "0.7s" }}
            >
              Scroll ↓
            </p>
          </div>
        </section>

        {/* ===== Grille : même hauteur pour toutes les photos ===== */}
        <section className="px-6 py-6 md:px-10 md:py-10">
          <div className="photo-grid-wrap">
          <div className="photo-grid grid grid-flow-row-dense grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {photos.map((ph, k) => {
            const i = k + 1; // index dans allPhotos (le hero est 0)
            const wide = isLandscape(ph);
            return (
              <button
                key={ph.src}
                type="button"
                onClick={() => setOpen(i)}
                data-cursor="view"
                aria-label={`Open photograph ${i + 1}`}
                className={`photo-cell group relative cursor-pointer overflow-hidden bg-white/[0.03] ${
                  wide ? "col-span-2" : "col-span-1"
                }`}
                style={{ animationDelay: `${Math.min(k, 8) * 60}ms` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={md(ph)}
                  srcSet={`${md(ph)} 1400w, ${lg(ph)} 3000w`}
                  sizes={
                    wide
                      ? "(min-width: 768px) 66vw, 100vw"
                      : "(min-width: 768px) 33vw, 50vw"
                  }
                  width={ph.w}
                  height={ph.h}
                  loading={k < 6 ? "eager" : "lazy"}
                  decoding="async"
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute bottom-2 left-2.5 text-[10px] tabular-nums tracking-[0.2em] text-white/0 transition-colors duration-300 group-hover:text-white/80">
                  {pad(i + 1)}
                </span>
              </button>
            );
          })}
          </div>
          </div>
        </section>

        {/* ===== Pied de page ===== */}
        <footer className="mt-16 border-t border-white/10 px-6 py-14 md:px-10">
          <div className="flex flex-col gap-6 text-xs uppercase tracking-[0.15em] md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="text-white/40">Contact</p>
              <a
                href={`mailto:${site.email}?subject=Photography`}
                className="nav-link font-(family-name:--font-display) text-2xl font-bold normal-case tracking-normal md:text-4xl"
              >
                {site.email}
              </a>
            </div>
            <div className="flex gap-8">
              <a href="/" className="nav-link text-white/60 hover:text-white">
                Films →
              </a>
              {site.socials
                .filter((s) => s.label === "Instagram")
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="nav-link text-white/60 hover:text-white"
                  >
                    {s.label} ↗
                  </a>
                ))}
            </div>
          </div>
          <p className="mt-14 text-[10px] uppercase tracking-[0.2em] text-white/30">
            © {new Date().getFullYear()} {site.name} — All photographs
          </p>
        </footer>
      </main>

      {open !== null && <Lightbox index={open} onClose={close} onNav={nav} />}
    </>
  );
}
