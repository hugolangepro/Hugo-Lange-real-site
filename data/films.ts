// ============================================================
// FILMS — all site content is edited here.
// Add a film = add an object to the array.
// Optional fields can be omitted: the page adapts.
// Set `published: false` to keep a film hidden (data ready, not shown).
// ============================================================

export type Category = "narratif" | "documentaire" | "commercial";

export const categoryLabels: Record<Category, string> = {
  narratif: "Narrative",
  documentaire: "Documentary",
  commercial: "Commercial",
};

export interface Festival {
  name: string;
  year?: string;
  award?: string; // e.g. "Grand Jury Prize" — leave out for a simple selection
}

export interface Credit {
  name: string;
  role?: string; // character or job — omit for a plain name list (extras…)
}

export interface CreditSection {
  title: string; // e.g. "Crew", "Cast", "Score Musicians"
  entries: Credit[];
}

export interface Film {
  slug: string; // used in the URL: /films/<slug>
  title: string;
  year?: string;
  duration?: string; // e.g. "4 min"
  category: Category;
  role: string; // your role on the project
  logline?: string;
  synopsis?: string;
  youtubeId?: string; // the YouTube video ID (after watch?v=)
  poster?: string; // path in /public (e.g. "/posters/terminus.jpg")
  stills?: string[]; // stills in /public
  bts?: string[]; // behind-the-scenes photos in /public
  production?: string; // e.g. "A Leama Prod × Sonmi451 production"
  festivals?: Festival[];
  creditSections?: CreditSection[];
  thanks?: string[]; // special thanks
  note?: string; // e.g. "No animals were harmed…"
  tech?: string; // e.g. "Shot on Sony FX3, 4K, 2.39:1"
  published?: boolean; // default true — false hides the film everywhere
}

export const films: Film[] = [
  {
    slug: "feline",
    title: "Feline",
    year: "2026",
    duration: "2 min 20",
    category: "narratif",
    role: "Written, directed and scored",
    youtubeId: "PE9HRJEIKpo",
    // poster: "/posters/feline.jpg", // TODO: décommenter une fois l'affiche déposée dans public/posters/
    production: "A Leama Prod × Sonmi451 production",
    bts: [
      "/stills/feline/JUL06798.jpg",
      "/stills/feline/JUL06929.jpg",
      "/stills/feline/JUL06997.jpg",
      "/stills/feline/JUL07018.jpg",
      "/stills/feline/JUL07024.jpg",
      "/stills/feline/JUL07047.jpg",
      "/stills/feline/JUL07051.jpg",
      "/stills/feline/JUL07053.jpg",
      "/stills/feline/JUL07074.jpg",
    ],
    festivals: [
      { name: "67e Rencontres de Prades", year: "2026" },
      { name: "Troubadours_org", year: "2026" },
      { name: "Festival de courts-métrages d'Entraigues (Le choix des anges)", year: "2026" },
      {
        name: "12e Festival International du Film de Fiction Historique",
        award: "Out of Competition Screening",
      },
    ],
    creditSections: [
      {
        title: "Cast",
        entries: [
          { role: "Pierre", name: "Audran Cattin" },
          { role: "Franz", name: "Robin Migné" },
          { role: "The Germans", name: "Sven & Bernd" },
        ],
      },
      {
        title: "Crew",
        entries: [
          { role: "Original score", name: "Hugo Lange" },
          { role: "Sound engineer", name: "Lucas Soundararadjou" },
          { role: "Casting director & costume designer", name: "Julie Clery" },
          { role: "BTS photo & video", name: "Jules Cecotti" },
          { role: "Editing, color grading & sound design", name: "Hugo Lange" },
        ],
      },
    ],
    thanks: [
      "Grenoble INP Foundation",
      "Salomé",
      "Julie Clery",
      "Marques",
      "Guillaume Desjardins",
      "Elodie",
      "Arthur from Les Animaux de Film",
      "And special thanks to Feline",
    ],
    note: "No animals were harmed during the making of this film.",
  },
  {
    slug: "aigre-doux",
    title: "Aigre-doux",
    year: "2026",
    duration: "4 min",
    category: "narratif",
    role: "Written, filmed and edited",
    youtubeId: "", // TODO: add when released
    published: false, // ← passe à true (ou supprime la ligne) pour publier
    festivals: [
      {
        name: "Concours CROUS du film court",
        award: "1st Regional Prize", // en attente des résultats nationaux
      },
    ],
    creditSections: [
      {
        title: "Cast",
        entries: [{ name: "Julie Clery" }, { name: "Robin Migné" }],
      },
      {
        title: "Crew",
        entries: [
          { role: "Sound engineer", name: "Martin Lavallée & Victor Maucout" },
          { role: "Original score", name: "Victor Maucout" },
        ],
      },
    ],
  },
  {
    slug: "if-not-now-when",
    title: "if not now, when ?",
    year: "", // TODO
    duration: "", // TODO
    category: "narratif",
    role: "Written, directed, edited & co-composed",
    youtubeId: "SL5EPjoZ8ZI",
    festivals: [
      { name: "Festival du Court-Métrage CineMovida (3e édition)" }, // TODO: distinction "?" à confirmer
      { name: "On court à la baleine" },
      { name: "Courts Sur la Ville", award: "Grand Prix" },
      { name: "Trevad Festival" },
      { name: "Concours CROUS du film court", award: "2nd Regional Prize" },
    ],
    creditSections: [
      {
        title: "Crew",
        entries: [
          { role: "Director & DP", name: "Hugo Lange" },
          { role: "Original score", name: "Victor Maucout & Hugo Lange" },
          { role: "Assistant director", name: "Émelie Mougin" },
          { role: "Sound", name: "Clément Petiteau" },
          { role: "Camera & lighting", name: "Hugo Lange" },
          { role: "Costumes", name: "Émelie Mougin" },
          { role: "BTS", name: "Anya Kulibyakina" },
          { role: "Picture & sound editing", name: "Hugo Lange" },
          { role: "Score mixing", name: "Hugo Jolas" },
          { role: "Color grading & sound design", name: "Hugo Lange" },
        ],
      },
      {
        title: "Score Musicians",
        entries: [
          { role: "Alto saxophone", name: "Hugo Jolas" },
          { role: "Drums", name: "Lalie Michalon" },
          { role: "Bass", name: "Adniel Lopes" },
          { role: "Guitar", name: "Victor Maucout" },
          { role: "Tenor saxophone", name: "Nadir Agha" },
          { role: "Trumpet", name: "Romain Tarride" },
          { role: "Piano", name: "Hugo Lange" },
        ],
      },
      {
        title: "Cast",
        entries: [
          { role: "Ella", name: "Julie Cléry" },
          { role: "The father", name: "Stéphane Lavallée" },
          { role: "Jam coordinator", name: "Émelie Mougin" },
          { role: "Kebab shop owner", name: "Olivier Escalon" },
          { role: "The sax who knows Cantaloupe", name: "Hugo Jolas" },
        ],
      },
      {
        title: "Featured Musicians",
        entries: [
          { role: "Guitar", name: "Matias Miranda" },
          { role: "Bass", name: "Silvio Clement" },
          { role: "Trumpet", name: "Florian Wager" },
          { role: "Percussion", name: "Gaspard Maucout" },
          { role: "Drums", name: "Elie Lassius" },
          { role: "Saxophone", name: "Esteban Virot-Galera" },
          { role: "Drums", name: "Baptiste Ferraro" },
          { role: "Trumpet", name: "Romain Tarride" },
        ],
      },
      {
        title: "Extras",
        entries: [
          "Albin Horlaville", "Anthony Rougé", "Noémie Coulon", "Colin Bethenod",
          "Hugo Naglieri", "Alicia Sokolik", "Noémie Joussement", "Anouk Caillon",
          "Nicolas Girod", "Zoé Catinaud", "Yanis Hammadi", "Mathéo Ginet-Mouraret",
          "Malo Petit", "Maël Hollo", "Adrien", "Nathan", "Grégoire", "Chloé",
          "Mélissa", "Matisse",
        ].map((name) => ({ name })),
      },
    ],
    thanks: [
      "Gregory Miège",
      "Michel Musique",
      "Murielle Brachotte & the INP Foundation",
      "Octavox Studio",
      "Le Kebab O Syphax",
      "Hugo Lopez-Rioz",
      "Vincent Armand",
    ],
  },
  {
    slug: "feu-dhiver",
    title: "Feu d'hiver",
    year: "2024",
    duration: "2 min 20",
    category: "narratif",
    role: "Written, directed, filmed and edited",
    youtubeId: "kVCZ2_vpTo4",
    creditSections: [
      {
        title: "Crew",
        entries: [
          { role: "Director & DP", name: "Hugo Lange" },
          { role: "Sound", name: "Charlotte Lesouef" },
          { role: "Editor", name: "Hugo Lange" },
        ],
      },
      {
        title: "Cast",
        entries: [
          { role: "Titouan", name: "Louis Sassier" },
          { role: "Audrey", name: "Emelie Mougin" },
          { role: "TV host", name: "Aymeric Baron" },
          { role: "Gislaine", name: "Lili Berat" },
          { role: "Inspector Brillard", name: "Jules Roques" },
          { role: "TikToker", name: "Leila Dufresne" },
          { role: "TikToker", name: "Martin Lavallée" },
          { role: "Felix, cat lover", name: "Antoine Etienne" },
        ],
      },
    ],
  },
  {
    slug: "terminus",
    title: "Terminus",
    year: "", // TODO
    duration: "4 min",
    category: "narratif",
    role: "Written, directed and edited",
    youtubeId: "qJq-tS2wkIA",
    festivals: [
      { name: "Le Rush Film Contest", award: "Grand Jury Prize" },
      { name: "Le Rush Film Contest", award: "Best Screenplay" },
    ],
    creditSections: [
      {
        title: "Crew",
        entries: [{ role: "Camera", name: "Lélia Boddaert" }],
      },
      {
        title: "Cast",
        entries: [{ name: "Antoine Etienne" }, { name: "Hugo Lange" }],
      },
    ],
  },
];

// Only published films are shown on the site.
export const publishedFilms = films.filter((f) => f.published !== false);

export function getFilm(slug: string): Film | undefined {
  return publishedFilms.find((f) => f.slug === slug);
}

export function youtubeThumb(id?: string): string {
  return id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : "/posters/placeholder.jpg";
}
