import Link from "next/link";
import Reveal from "@/components/Reveal";
import YouTubeLite from "@/components/YouTubeLite";
import {
  seasons,
  craft,
  quotes,
  recommendationPdf,
  videos,
  hero,
  photos,
  contact,
  totals,
  copy,
  type Lang,
} from "@/data/moto";

// ============================================================
// PAGE CADRAGE MOTO — composant partagé FR / EN.
// Aucune navigation, aucun lien vers le site de réalisation :
// la page est volontairement étanche dans les deux sens.
// Toute section dont les données sont vides est masquée.
// ============================================================

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-8 text-xs uppercase tracking-[0.25em] text-white/40">
      {children}
    </p>
  );
}

function CraftBlock({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.12em]">
        {title}
      </h3>
      <ul className="space-y-1.5 text-[15px] leading-relaxed text-white/60">
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

export default function MotoPage({ lang }: { lang: Lang }) {
  const t = copy[lang];

  const stats = [
    { n: String(totals.races), label: t.statRaces },
    { n: `${totals.days}+`, label: t.statDays },
    { n: totals.since, label: t.statSince },
    { n: String(totals.prods), label: t.statProds },
  ];

  const physical = craft.physical[lang];
  const hasCraft =
    craft.positions[lang].length > 0 ||
    craft.gear[lang].length > 0 ||
    craft.broadcast[lang].length > 0 ||
    craft.conditions[lang].length > 0 ||
    craft.languages[lang].length > 0 ||
    physical.length > 0;

  return (
    <div lang={t.htmlLang} className="page-enter">
      {/* ===== BASCULE DE LANGUE ===== */}
      <div className="flex justify-end px-6 pt-6 md:px-10">
        <Link
          href={t.otherHref}
          className="text-[11px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white"
        >
          {t.otherLang}
        </Link>
      </div>

      {/* ===== EN-TÊTE ===== */}
      <header className="px-6 pt-14 pb-16 md:px-10 md:pt-20">
        <h1 className="font-(family-name:--font-display) text-5xl leading-[0.95] font-bold uppercase tracking-wide md:text-8xl">
          {contact.name}
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-snug text-white/90 md:text-2xl">
          {t.role}
        </p>
        <p className="mt-4 max-w-xl leading-relaxed text-white/50">{t.intro}</p>
      </header>

      {/* ===== IMAGE D'OUVERTURE ===== */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={hero.src}
        alt={hero.alt}
        className="aspect-[16/9] w-full object-cover"
      />

      {/* ===== CHIFFRES ===== */}
      <section className="px-6 py-16 md:px-10">
        <div className="flex flex-wrap gap-x-14 gap-y-8">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-(family-name:--font-display) text-4xl font-bold md:text-5xl">
                {s.n}
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-white/40">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== IMAGES ===== */}
      <section className="border-t border-white/10 px-6 py-20 md:px-10">
        <Reveal>
          <SectionTitle>{t.sImages}</SectionTitle>
        </Reveal>

        <Reveal>
          {!videos.main.id ? (
            <div className="flex aspect-video w-full items-center justify-center border border-white/10 bg-white/[0.03] px-6 text-center text-sm text-white/30">
              {t.reelPlaceholder}
            </div>
          ) : videos.main.playInline ? (
            <YouTubeLite
              id={videos.main.id}
              title={videos.main.label[lang]}
              watchLabel={t.watchOnYoutube}
            />
          ) : (
            <a
              href={`https://www.youtube.com/watch?v=${videos.main.id}`}
              target="_blank"
              rel="noreferrer"
              className="group relative block aspect-video w-full overflow-hidden border border-white/10 bg-white/[0.03]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.ytimg.com/vi/${videos.main.id}/maxresdefault.jpg`}
                alt={videos.main.label[lang]}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/10" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-black/40 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 md:h-20 md:w-20">
                  <span className="ml-1 block h-0 w-0 border-y-[11px] border-l-[18px] border-y-transparent border-l-white" />
                </span>
              </span>
              <span className="absolute bottom-4 left-4 text-[11px] uppercase tracking-[0.2em] text-white/80">
                {t.watchOnYoutube} ↗
              </span>
            </a>
          )}
          <p className="mt-3 text-[13px] leading-relaxed text-white/40">
            {videos.main.label[lang]}
          </p>
        </Reveal>

        {videos.clips.length > 0 && (
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {videos.clips.map((c, i) => (
              <Reveal key={c.id} delay={i * 80}>
                <div className="aspect-video overflow-hidden border border-white/10 bg-white/[0.03]">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${c.id}`}
                    title={c.label[lang]}
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
                <p className="mt-2 text-[12px] text-white/40">{c.label[lang]}</p>
              </Reveal>
            ))}
          </div>
        )}

        {photos.length > 0 && (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {photos.map((p, i) => (
              <Reveal key={p.src} delay={i * 80}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.src}
                  alt={p.alt}
                  className="aspect-[4/3] w-full object-cover"
                />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* ===== RECOMMANDATIONS ===== */}
      {quotes.length > 0 && (
        <section className="border-t border-white/10 px-6 py-20 md:px-10">
          <Reveal>
            <SectionTitle>{t.sQuotes}</SectionTitle>
          </Reveal>
          <div className="grid gap-10 md:grid-cols-2">
            {quotes.map((q, i) => (
              <Reveal key={q.text[lang]} delay={i * 80}>
                <figure>
                  <blockquote className="text-lg leading-relaxed text-white/85">
                    « {q.text[lang]} »
                  </blockquote>
                  <figcaption className="mt-4 text-xs uppercase tracking-[0.15em] text-white/40">
                    {q.author} — {q.role[lang]}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          {recommendationPdf && (
            <Reveal>
              <a
                href={recommendationPdf}
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-block border-b border-white/30 pb-0.5 text-sm text-white/60 transition-colors hover:border-white hover:text-white"
              >
                {t.readLetter} ↗
              </a>
            </Reveal>
          )}
        </section>
      )}

      {/* ===== MÉTIER ===== */}
      {hasCraft && (
        <section className="border-t border-white/10 px-6 py-20 md:px-10">
          <Reveal>
            <SectionTitle>{t.sCraft}</SectionTitle>
          </Reveal>
          <Reveal>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <CraftBlock title={t.positions} items={craft.positions[lang]} />
              <CraftBlock title={t.gear} items={craft.gear[lang]} />
              <CraftBlock title={t.broadcast} items={craft.broadcast[lang]} />
              <CraftBlock title={t.conditions} items={craft.conditions[lang]} />
              <CraftBlock title={t.languages} items={craft.languages[lang]} />
              {physical && <CraftBlock title={t.physical} items={[physical]} />}
            </div>
          </Reveal>
        </section>
      )}

      {/* ===== COURSES ===== */}
      <section className="border-t border-white/10 px-6 py-20 md:px-10">
        <Reveal>
          <SectionTitle>{t.sRaces}</SectionTitle>
        </Reveal>

        <div className="space-y-12">
          {seasons.map((s) => {
            const d = s.races.reduce((n, r) => n + (r.days ?? 0), 0);
            return (
              <Reveal key={s.year}>
                <div>
                  <div className="mb-4 flex items-baseline gap-4 border-b border-white/10 pb-3">
                    <h2 className="font-(family-name:--font-display) text-2xl font-bold md:text-3xl">
                      {s.year}
                    </h2>
                    <p className="text-xs uppercase tracking-[0.15em] text-white/35">
                      {d > 0 ? `${d} ${t.days}` : t.firstLive}
                    </p>
                  </div>
                  <ul>
                    {s.races.map((r) => (
                      <li
                        key={`${s.year}-${r.name}`}
                        className="flex flex-col gap-0.5 border-b border-white/[0.06] py-2.5 md:flex-row md:items-baseline md:justify-between md:gap-6"
                      >
                        <span className="text-[15px] md:text-base">
                          {r.name}
                          {r.level && (
                            <em className="ml-2 text-[13px] not-italic text-white/35">
                              {r.level}
                            </em>
                          )}
                        </span>
                        <span className="text-[13px] whitespace-nowrap text-white/40">
                          {/* Production et durée sont toutes deux facultatives :
                              on n'assemble que ce qui est renseigné, pour éviter
                              un séparateur « · » orphelin. */}
                          {[r.prod, r.days ? `${r.days} ${t.day}` : null]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section className="border-t border-white/10 px-6 py-20 pb-32 md:px-10">
        <Reveal>
          <SectionTitle>{t.sContact}</SectionTitle>
          <a
            href={`mailto:${contact.email}`}
            className="font-(family-name:--font-display) inline-block border-b-2 border-white/60 pb-1 text-2xl font-bold transition-colors hover:border-white md:text-4xl"
          >
            {contact.email}
          </a>
          {contact.phone && (
            <p className="mt-6 text-white/60">{contact.phone}</p>
          )}
          <p className="mt-6 text-sm text-white/40">{t.availability}</p>
          <p className="mt-2 text-sm text-white/40">{contact.location}</p>
        </Reveal>
      </section>
    </div>
  );
}
