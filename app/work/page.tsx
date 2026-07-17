import type { Metadata } from "next";
import WorkGrid from "@/components/WorkGrid";
import { publishedFilms } from "@/data/films";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <section className="px-6 pt-32 pb-24 md:px-10">
      <h1 className="mb-12 font-(family-name:--font-display) text-5xl font-black uppercase md:text-7xl">
        Work
      </h1>
      <WorkGrid films={publishedFilms} />
    </section>
  );
}
