"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  // Bloque le scroll de la page quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <div className="flex items-center justify-between px-6 py-6 md:px-10">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="font-(family-name:--font-display) text-xl font-bold uppercase tracking-[0.25em] md:text-2xl"
          >
            {site.name}
          </Link>

          {/* Menu desktop */}
          <nav className="hidden gap-6 md:flex md:gap-10">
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

          {/* Burger mobile */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative flex h-10 w-10 items-center justify-center md:hidden"
          >
            <span
              className={`absolute h-px w-6 bg-current transition-transform duration-300 ${
                open ? "rotate-45" : "-translate-y-[5px]"
              }`}
            />
            <span
              className={`absolute h-px w-6 bg-current transition-transform duration-300 ${
                open ? "-rotate-45" : "translate-y-[5px]"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Overlay mobile plein écran */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 bg-black transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {links.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
            className={`font-(family-name:--font-display) text-4xl font-bold uppercase tracking-wide transition-all duration-300 ${
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </>
  );
}
