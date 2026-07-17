import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { categoryLabels, getFilm, publishedFilms } from "@/data/films";

export function generateStaticParams() {
  return publishedFilms.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const film = getFilm((await params).slug);
  return {
    title: film?.title ?? "Film",
    description: film?.logline || film?.synopsis || undefined,
  };
}

export default async function FilmPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const film = getFilm((await params).slug);
  if (!film) notFound();

  const awards = film.festivals?.filter((f) => f.award) ?? [];
  const selections = film.festivals?.filter((f) => !f.award) ?? [];

  return (
    <article className="px-6 pt-32 pb-24 md:px-10">
      {/* ===== Header ===== */}
      <header className="mb-10">
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-white/40">
          {categoryLabels[film.category]}
        </p>
        <h1 className="font-(family-name:--font-display) text-5xl font-black uppercase md:text-8xl">
          {film.title}
        </h1>
        <p className="mt-4 text-sm uppercase tracking-[0.15em] text-white/60">
          {film.role} by Hugo Lange
        </p>
        {film.production && (
          <p className="mt-2 text-xs uppercase tracking-[0.15em] text-white/40">
            {film.production}
          </p>
        )}
      </header>

      {/* ===== Film ===== */}
      {film.youtubeId && <YouTubeEmbed id={film.youtubeId} title={film.title} />}

      {/* ===== AWARDS & SELECTIONS — mise en avant principale ===== */}
      {(awards.length > 0 || selections.length > 0) && (
        <Reveal>
        <section className="mt-16 border-y border-white/10 py-12">
          {awards.length > 0 && (
            <div className="mb-10">
              <h2 className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/40">
                Awards
              </h2>
              <div className="space-y-4">
                {awards.map((f, i) => (
                  <p key={i}>
                    <span className="font-(family-name:--font-display) text-3xl font-bold uppercase md:text-5xl">
                      ✦ {f.award}
                    </span>
                    <span className="mt-1 block text-sm uppercase tracking-[0.15em] text-white/50">
                      {f.name}
                      {f.year ? ` — ${f.year}` : ""}
                    </span>
                  </p>
                ))}
              </div>
            </div>
          )}
          {selections.length > 0 && (
            <div>
              <h2 className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/40">
                Official Selections
              </h2>
              <div className="flex flex-wrap gap-x-10 gap-y-3">
                {selections.map((f, i) => (
                  <p
                    key={i}
                    className="font-(family-name:--font-display) text-lg font-medium uppercase text-white/80 md:text-xl"
                  >
                    {f.name}
                    {f.year ? (
                      <span className="ml-2 text-sm text-white/40">{f.year}</span>
                    ) : null}
                  </p>
                ))}
              </div>
            </div>
          )}
        </section>
        </Reveal>
      )}

      <div className="mt-16 grid gap-16 md:grid-cols-[2fr_1fr]">
        <div className="space-y-12">
          {/* ===== Logline + synopsis ===== */}
          {(film.logline || film.synopsis) && (
            <section>
              {film.logline && (
                <p className="font-(family-name:--font-display) text-2xl font-medium leading-snug md:text-3xl">
                  {film.logline}
                </p>
              )}
              {film.synopsis && (
                <p className="mt-6 max-w-2xl leading-relaxed text-white/70 whitespace-pre-line">
                  {film.synopsis}
                </p>
              )}
            </section>
          )}

          {/* ===== Stills ===== */}
          {film.stills && film.stills.length > 0 && (
            <section className="grid gap-4 sm:grid-cols-2">
              {film.stills.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt={`${film.title} — still`}
                  className="aspect-video w-full object-cover"
                />
              ))}
            </section>
          )}

          {/* ===== Credits — volontairement plus discrets ===== */}
          {film.creditSections && film.creditSections.length > 0 && (
            <section>
              <h2 className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
                Credits
              </h2>
              <div className="grid gap-8 sm:grid-cols-2">
                {film.creditSections.map((section) => {
                  const hasRoles = section.entries.some((e) => e.role);
                  return (
                    <div key={section.title}>
                      <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
                        {section.title}
                      </h3>
                      {hasRoles ? (
                        <dl className="text-xs leading-relaxed">
                          {section.entries.map((c, i) => (
                            <div key={i} className="mb-1 flex justify-between gap-4">
                              <dt className="text-white/40">{c.role}</dt>
                              <dd className="text-right text-white/70">{c.name}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : (
                        <p className="text-xs leading-relaxed text-white/60">
                          {section.entries.map((c) => c.name).join(", ")}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* ===== Thanks + note ===== */}
          {film.thanks && film.thanks.length > 0 && (
            <section>
              <h2 className="mb-3 text-[10px] uppercase tracking-[0.25em] text-white/30">
                Special Thanks
              </h2>
              <p className="max-w-2xl text-xs leading-relaxed text-white/50">
                {film.thanks.join(" · ")}
              </p>
            </section>
          )}
          {film.note && (
            <p className="text-xs italic text-white/40">{film.note}</p>
          )}
        </div>

        {/* ===== Side column ===== */}
        <aside className="space-y-10 text-sm">
          <section>
            <h2 className="mb-3 text-[10px] uppercase tracking-[0.25em] text-white/40">
              Role
            </h2>
            <p className="text-white/80">{film.role}</p>
          </section>

          {film.tech && (
            <section>
              <h2 className="mb-3 text-[10px] uppercase tracking-[0.25em] text-white/40">
                Technical
              </h2>
              <p className="text-white/70">{film.tech}</p>
            </section>
          )}
        </aside>
      </div>

      {/* ===== Behind the scenes ===== */}
      {film.bts && film.bts.length > 0 && (
        <Reveal>
          <section className="mt-24">
            <h2 className="mb-8 text-[10px] uppercase tracking-[0.25em] text-white/40">
              Behind the Scenes
            </h2>
            <div className="columns-2 gap-4 md:columns-3">
              {film.bts.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt={`${film.title} — behind the scenes`}
                  loading="lazy"
                  className="mb-4 w-full"
                />
              ))}
            </div>
          </section>
        </Reveal>
      )}

      {/* ===== Film navigation ===== */}
      <nav className="mt-24 flex justify-between border-t border-white/10 pt-8 text-xs uppercase tracking-[0.2em]">
        <Link href="/work" className="arrow-link text-white/50 hover:text-white">
          <span className="arrow arrow-l">←</span> All work
        </Link>
        <NextFilmLink slug={film.slug} />
      </nav>
    </article>
  );
}

function NextFilmLink({ slug }: { slug: string }) {
  const idx = publishedFilms.findIndex((f) => f.slug === slug);
  const next = publishedFilms[(idx + 1) % publishedFilms.length];
  if (!next || next.slug === slug) return null;
  return (
    <Link href={`/films/${next.slug}`} className="arrow-link hover:opacity-70">
      Next film: {next.title} <span className="arrow arrow-r">→</span>
    </Link>
  );
}
