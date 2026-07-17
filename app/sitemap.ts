import type { MetadataRoute } from "next";
import { publishedFilms } from "@/data/films";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/work`, priority: 0.9 },
    ...publishedFilms.map((f) => ({
      url: `${site.url}/films/${f.slug}`,
      priority: 0.8,
    })),
    { url: `${site.url}/about`, priority: 0.6 },
    { url: `${site.url}/contact`, priority: 0.6 },
  ];
}
