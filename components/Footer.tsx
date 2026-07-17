import Link from "next/link";
import Clock from "@/components/Clock";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-14 md:px-10">
      <div className="grid gap-10 md:grid-cols-4">
        <div className="space-y-2 text-xs uppercase tracking-[0.15em]">
          <p className="text-white/40">Menu</p>
          <p><Link href="/" className="hover:opacity-70">Home</Link></p>
          <p><Link href="/work" className="hover:opacity-70">Work</Link></p>
          <p><Link href="/about" className="hover:opacity-70">About</Link></p>
          <p><Link href="/contact" className="hover:opacity-70">Contact</Link></p>
        </div>
        <div className="space-y-2 text-xs uppercase tracking-[0.15em]">
          <p className="text-white/40">Socials</p>
          {site.socials.map((s) => (
            <p key={s.label}>
              <a href={s.url} target="_blank" rel="noreferrer" className="hover:opacity-70">
                {s.label} ↗
              </a>
            </p>
          ))}
        </div>
        <div className="space-y-2 text-xs uppercase tracking-[0.15em]">
          <p className="text-white/40">Contact</p>
          <p>
            <a href={`mailto:${site.email}`} className="hover:opacity-70">
              {site.email}
            </a>
          </p>
        </div>
        <div className="space-y-2 text-xs uppercase tracking-[0.15em] md:text-right">
          <p className="text-white/40">
            <Clock />
          </p>
          <p className="text-white/40">{site.location}</p>
        </div>
      </div>
      <div className="mt-14">
        <p className="font-(family-name:--font-display) text-[12vw] leading-none font-black uppercase text-white/90">
          {site.name}
        </p>
        <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-white/30">
          © {new Date().getFullYear()} {site.name} — {site.role}
        </p>
      </div>
    </footer>
  );
}
