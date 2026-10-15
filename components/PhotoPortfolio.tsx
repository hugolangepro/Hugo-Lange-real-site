"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { allPhotos, blocks, photoPage, type Photo } from "@/data/photos";
import { site } from "@/data/site";

// ============================================================
// PORTFOLIO PHOTO — page autonome /photo (non répertoriée).
// Contenu et ordre : data/photos.ts.
// La taille d'une image traduit son importance : plein cadre (rouge),
// solo ou paire (orange), trio (sans tag). Clic → lightbox.
// ============================================================

const lg = (p: Photo) => `/photo/lg/${p.src}`;
const sm = (p: Photo) => `/photo/sm/${p.src}`;
const srcSet = (p: Photo) => `${sm(p)} 1000w, ${lg(p)} 2200w`;
const indexOf = (p: Photo) => allPhotos.indexOf(p);
const pad = (n: number) => String(n).padStart(2, "0");
const total = pad(allPhotos.length);

// ---------- Une planche : image + numéro ----------
function Plate({
  photo,
  sizes,
  onOpen,
  className = "",
  imgClassName = "",
}: {
  photo: Photo;
  sizes: string;
  onOpen: (i: number) => void;
  className?: string;
  imgClassName?: string;
}) {
  const i = indexOf(photo);
  return (
    <figure className={className}>
      <button
        type="button"
        onClick={() => onOpen(i)}
        data-cursor="view"
        aria-label={`Open photograph ${i + 1}`}
        className="group block w-full overflow-hidden bg-white/[0.03]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={sm(photo)}
          srcSet={srcSet(photo)}
          sizes={sizes}
          width={photo.w}
          height={photo.h}
          loading="lazy"
          decoding="async"
          alt=""
          className={`h-auto w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.02] ${imgClassName}`}
        />
      </button>
      <figcaption className="mt-3 text-[10px] tabular-nums uppercase tracking-[0.25em] text-white/35">
        {pad(i + 1)}
      </figcaption>
    </figure>
  );
}

// ---------- Lightbox plein écran ----------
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
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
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

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-24 md:pb-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={photo.src}
          src={lg(photo)}
          alt=""
          className="lightbox-img max-h-full max-w-full object-contain"
        />
        {/* Zones de clic gauche / droite */}
        <button
          type="button"
          aria-label="Previous"
          onClick={() => onNav(-1)}
          className="arrow-link absolute inset-y-0 left-0 hidden w-1/4 items-center justify-start pl-8 text-2xl text-white/40 hover:text-white md:flex"
        >
          <span className="arrow arrow-l">←</span>
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => onNav(1)}
          className="arrow-link absolute inset-y-0 right-0 hidden w-1/4 items-center justify-end pr-8 text-2xl text-white/40 hover:text-white md:flex"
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
            className="absolute inset-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lg(hero)}
              alt=""
              fetchPriority="high"
              className="hero-fade h-full w-full object-cover"
            />
          </button>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-10">
            <div>
              <h1 className="hero-line font-(family-name:--font-display) text-6xl leading-[0.95] font-bold uppercase tracking-wide md:text-8xl"
                style={{ animationDelay: "0.4s" }}
              >
                {photoPage.title}
              </h1>
              <p
                className="hero-line mt-4 max-w-md text-sm text-white/70 md:text-base"
                style={{ animationDelay: "0.6s" }}
              >
                {photoPage.subtitle}
              </p>
            </div>
            <p
              className="hero-line hidden pb-3 text-xs tabular-nums uppercase tracking-[0.3em] text-white/70 md:block"
              style={{ animationDelay: "0.8s" }}
            >
              {total} plates ↓
            </p>
          </div>
        </section>

        {/* ===== Séquence ===== */}
        <div className="space-y-24 py-24 md:space-y-40 md:py-40">
          {blocks.map((b, bi) => {
            if (b.layout === "full") {
              return (
                <Reveal key={bi}>
                  <Plate
                    photo={b.photos[0]}
                    sizes="100vw"
                    onOpen={setOpen}
                    className="[&_figcaption]:px-6 md:[&_figcaption]:px-10"
                  />
                </Reveal>
              );
            }
            if (b.layout === "solo") {
              const ph = b.photos[0];
              return (
                <Reveal key={bi} className="flex justify-center px-6">
                  <Plate
                    photo={ph}
                    sizes="(min-width: 768px) 70vh, 90vw"
                    onOpen={setOpen}
                    className="w-full md:w-auto"
                    imgClassName="md:h-[88vh] md:w-auto"
                  />
                </Reveal>
              );
            }
            if (b.layout === "pair") {
              return (
                <div
                  key={bi}
                  className="grid items-start gap-10 px-6 md:grid-cols-2 md:gap-8 md:px-10"
                >
                  {b.photos.map((ph, k) => (
                    <Reveal key={ph.src} delay={k * 130}>
                      <Plate
                        photo={ph}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        onOpen={setOpen}
                      />
                    </Reveal>
                  ))}
                </div>
              );
            }
            // trio — les moins mises en avant : plus petites, plus de marge
            return (
              <div
                key={bi}
                className="mx-auto grid max-w-6xl items-start gap-10 px-12 md:grid-cols-3 md:gap-6 md:px-10"
              >
                {b.photos.map((ph, k) => (
                  <Reveal key={ph.src} delay={k * 110}>
                    <Plate
                      photo={ph}
                      sizes="(min-width: 768px) 33vw, 80vw"
                      onOpen={setOpen}
                    />
                  </Reveal>
                ))}
              </div>
            );
          })}
        </div>

        {/* ===== Index : planche-contact ===== */}
        <section className="border-t border-white/10 px-6 py-20 md:px-10">
          <Reveal>
            <div className="mb-10 flex items-baseline justify-between">
              <h2 className="font-(family-name:--font-display) text-3xl font-bold uppercase md:text-5xl">
                Index
              </h2>
              <p className="text-xs tabular-nums uppercase tracking-[0.2em] text-white/40">
                [{allPhotos.length}]
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-12">
            {allPhotos.map((ph, i) => (
              <button
                key={ph.src}
                type="button"
                onClick={() => setOpen(i)}
                data-cursor="view"
                aria-label={`Open photograph ${i + 1}`}
                className="group relative aspect-square overflow-hidden bg-white/[0.03]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={sm(ph)}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover opacity-60 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0"
                />
                <span className="absolute left-1.5 top-1 text-[9px] tabular-nums text-white/70">
                  {pad(i + 1)}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* ===== Pied de page ===== */}
        <footer className="border-t border-white/10 px-6 py-14 md:px-10">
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
