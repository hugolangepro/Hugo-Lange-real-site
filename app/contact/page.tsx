import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="flex min-h-svh flex-col justify-center px-6 py-32 md:px-10">
      <p className="mb-6 text-xs uppercase tracking-[0.25em] text-white/40">
        Get in touch
      </p>
      <a
        href={`mailto:${site.email}?subject=Contact%20via%20le%20site`}
        className="font-(family-name:--font-display) text-[7vw] font-black uppercase leading-none break-all transition-opacity hover:opacity-70 md:text-[4.5vw]"
      >
        {site.email}
      </a>
      <div className="mt-16 flex gap-8 text-xs uppercase tracking-[0.2em]">
        {site.socials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="text-white/60 hover:text-white"
          >
            {s.label} ↗
          </a>
        ))}
      </div>
    </section>
  );
}
