import Link from "next/link";
import Reveal from "@/components/Reveal";
import WorkGrid from "@/components/WorkGrid";
import { publishedFilms } from "@/data/films";
import { site } from "@/data/site";

export default function HomePage() {
  return (
    <>
      {/* ===== HERO: fullscreen video ===== */}
      <section className="relative h-svh w-full overflow-hidden">
        <video
          className="hero-fade absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={site.heroPoster}
        >
          <source src={site.heroVideo} type="video/mp4" />
        </video>
        {/* Dégradé léger en bas uniquement : la vidéo reste claire, le texte lisible */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-10">
          <h1 className="font-(family-name:--font-display) text-6xl leading-[0.95] font-bold uppercase tracking-wide md:text-8xl">
            {site.role.split(" & ").map((part, i) => (
              <span
                key={i}
                className="hero-line block"
                style={{ animationDelay: `${0.4 + i * 0.15}s` }}
              >
                {part}
              </span>
            ))}
          </h1>
          <p
            className="hero-line hidden pb-3 text-xs uppercase tracking-[0.3em] text-white/70 md:block"
            style={{ animationDelay: "0.9s" }}
          >
            Short films ↓
          </p>
        </div>
      </section>

      {/* ===== SELECTED WORK ===== */}
      <section className="px-6 py-24 md:px-10">
        <Reveal>
          <div className="mb-12 flex items-baseline justify-between">
            <h2 className="font-(family-name:--font-display) text-3xl font-bold uppercase md:text-5xl">
              Selected Work
            </h2>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">
              [{publishedFilms.length}]
            </p>
          </div>
        </Reveal>
        <WorkGrid films={publishedFilms} />
        <div className="mt-16 text-center">
          <Link
            href="/work"
            className="inline-block border border-white/30 px-8 py-3 text-xs uppercase tracking-[0.25em] transition-colors hover:bg-white hover:text-black"
          >
            View all work
          </Link>
        </div>
      </section>
    </>
  );
}
