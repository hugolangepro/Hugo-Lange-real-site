"use client";

import { useState } from "react";
import FilmCard from "@/components/FilmCard";
import Reveal from "@/components/Reveal";
import { Category, Film, categoryLabels } from "@/data/films";

const allCategories: Category[] = ["narratif", "documentaire", "commercial"];

// Direct grid with project-type filters.
// A filter button only appears if at least one film exists in that category.
export default function WorkGrid({ films }: { films: Film[] }) {
  const [active, setActive] = useState<Category | "all">("all");
  const shown = active === "all" ? films : films.filter((f) => f.category === active);

  const available = allCategories.filter((c) => films.some((f) => f.category === c));
  const filters: (Category | "all")[] = available.length > 1 ? ["all", ...available] : [];

  return (
    <div>
      <div className={filters.length > 0 ? "mb-10 flex flex-wrap gap-3" : "hidden"}>
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`border px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] transition-colors ${
              active === f
                ? "border-white bg-white text-black"
                : "border-white/25 text-white/60 hover:border-white/60 hover:text-white"
            }`}
          >
            {f === "all" ? "All" : categoryLabels[f]}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="py-20 text-center text-sm uppercase tracking-[0.2em] text-white/40">
          No projects in this category yet.
        </p>
      ) : (
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {shown.map((film, i) => (
            <Reveal key={film.slug} delay={(i % 2) * 130}>
              <FilmCard film={film} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
