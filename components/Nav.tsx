import Link from "next/link";
import { site } from "@/data/site";

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <div className="flex items-center justify-between px-6 py-6 md:px-10">
        <Link
          href="/"
          className="font-(family-name:--font-display) text-xl font-bold uppercase tracking-[0.25em] md:text-2xl"
        >
          {site.name}
        </Link>
        <nav className="flex gap-6 md:gap-10">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link text-base uppercase tracking-[0.2em] opacity-80 transition-opacity hover:opacity-100 md:text-lg"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
