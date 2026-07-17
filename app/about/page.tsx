import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const [firstLine, ...rest] = site.bio.split("\n").filter(Boolean);

  return (
    <section className="px-6 pt-32 pb-24 md:px-10">
      <p className="mb-6 text-xs uppercase tracking-[0.25em] text-white/40">
        About
      </p>
      <div className="grid gap-12 md:grid-cols-[3fr_2fr]">
        <div>
          <h1 className="max-w-4xl font-(family-name:--font-display) text-3xl font-bold leading-tight md:text-5xl">
            {firstLine}
          </h1>
          <div className="mt-10 max-w-2xl space-y-4 leading-relaxed text-white/70">
            {rest.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="mt-10 max-w-2xl leading-relaxed text-white/70">
            {site.studio.blurb}{" "}
            <a
              href={site.studio.url}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:opacity-70"
            >
              {site.studio.name} ↗
            </a>
          </p>
        </div>
        <div>
          {/* Portrait — put your photo at /public/portrait.jpg */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.portrait}
            alt={site.name}
            className="w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
