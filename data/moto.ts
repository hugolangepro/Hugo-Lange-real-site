// ============================================================
// PAGE CADRAGE MOTO — tout le contenu s'édite ici.
//
// Cette page est volontairement isolée du site de réalisation :
// elle n'est ni dans le menu, ni dans le sitemap, et porte un noindex.
// On y accède uniquement par son adresse directe.
//   FR : /cadrage-moto        EN : /cadrage-moto/en
//
// ⚠️ Les champs marqués TODO sont vides : la page masque
// automatiquement toute section non renseignée. Remplis-les au fur
// et à mesure, rien ne casse tant qu'ils restent vides.
// ============================================================

export interface Race {
  name: string;
  days?: number;
  prod?: string; // société de production — omettre si non renseigné, rien ne s'affiche
  level?: string; // classification UCI, ex. "UCI 2.1" — laisser vide si incertain
}

export interface Season {
  year: string;
  races: Race[];
}

// ------------------------------------------------------------
// COURSES — source : compta_courses_de_velo_faites
// ------------------------------------------------------------
export const seasons: Season[] = [
  {
    year: "2026",
    races: [
      // TODO : nombre de jours sur l'Avenir 2026 (7 étapes du 20 au 26 août ;
      // tu en avais fait 7 en 2024 et 6 en 2025) + société de production.
      { name: "Tour de l'Avenir", prod: "", level: "Coupe des Nations U23" },
      { name: "Ain Bugey Valromey Tour", days: 5, prod: "Explora" },
      { name: "Alpes Isère Tour", days: 5, prod: "Explora" },
      { name: "Tour de l'Ain", days: 3, prod: "AVEO", level: "UCI 2.1" },
      // TODO : productions des quatre courses ci-dessous.
      { name: "Classique Puisaye-Forterre", days: 1, level: "UCI Juniors · Coupe de France" },
      { name: "À travers les Hauts-de-France", days: 1 },
      { name: "Triathlon Séries — Albi", days: 1, level: "D1/D2 · Championnat de France des clubs" },
      { name: "Alpes Grésivaudan Classique", days: 1, prod: "Explora" },
      { name: "Classique des Alpes", days: 1, prod: "Explora" },
      { name: "Paris–Troyes", days: 1, prod: "AVEO" },
      { name: "Grand Prix de Chambéry", days: 1, prod: "Explora" },
      // À AJOUTER après le week-end : Triathlon Séries — Cabourg
      // (finale du circuit + Championnats de France de Paratriathlon, 3-4 octobre)
    ],
  },
  {
    year: "2025",
    races: [
      { name: "Tour de l'Avenir", days: 6, prod: "AVEO", level: "Coupe des Nations U23" },
      { name: "Ain Bugey Valromey Tour", days: 5, prod: "Explora" },
      { name: "Alpes Isère Tour", days: 5, prod: "Explora" },
      { name: "Tour du Bocage et de l'Ernée", days: 3, prod: "Explora" },
      { name: "Tour Ambert Livradois Forez", days: 2, prod: "Explora" },
      { name: "Championnat de l'Avenir — La Tour du Pin", days: 1, prod: "Vision Live" },
      { name: "Classique des Alpes", days: 1, prod: "Explora" },
      { name: "Alpes Grésivaudan Classique", days: 1, prod: "Explora" },
      { name: "Critérium de Dole", days: 1, prod: "Explora" },
      { name: "GP Berra Immobilier", days: 1, prod: "Explora" },
      { name: "À travers les Hauts-de-France", days: 1, prod: "Explora" },
    ],
  },
  {
    year: "2024",
    races: [
      { name: "Tour de l'Avenir", days: 7, prod: "Explora", level: "Coupe des Nations U23" },
      { name: "Alpes Isère Tour", days: 5, prod: "Blackowl" },
      { name: "Ain Bugey Valromey Tour", days: 5, prod: "Blackowl" },
      { name: "Tour d'Eure-et-Loir", days: 4, prod: "Blackowl" },
      { name: "Championnats de Suisse", days: 2, prod: "Blackowl" },
      { name: "Tour Ambert Livradois Forez", days: 2, prod: "Blackowl" },
      { name: "À travers les Hauts-de-France", days: 1, prod: "Blackowl" },
    ],
  },
  {
    year: "2023",
    races: [
      // TODO : nombre de jours du Tour de l'Avenir 2023 (absent de ta compta)
      { name: "Tour de l'Avenir", prod: "Blackowl", level: "Coupe des Nations U23" },
      { name: "À travers les Hauts-de-France", days: 1, prod: "Blackowl" },
    ],
  },
];

// ------------------------------------------------------------
// INFOS MÉTIER — la partie qui te rend crédible auprès du milieu.
// C'est le vocabulaire précis qui distingue quelqu'un qui a fait
// le travail de quelqu'un qui en parle.
// ------------------------------------------------------------
export const craft = {
  // Postes tenus en course. Volontairement formulé par fonction et non par
  // numéro de moto : la numérotation varie d'une course à l'autre, la fonction
  // non — et c'est elle que lit un réalisateur.
  positions: {
    fr: [
      "Moto 2 — peloton sur course avec échappée (Tour de l'Ain 2026, UCI 2.1)",
      "Moto échappée",
      "Moto peloton",
      "Moto arrière de peloton",
    ],
    en: [
      "Moto 2 — peloton with a breakaway out front (Tour de l'Ain 2026, UCI 2.1)",
      "Breakaway moto",
      "Peloton moto",
      "Rear-of-peloton moto",
    ],
  },

  // Matériel effectivement opéré en course.
  // ⚠️ Ne jamais citer ici de caméra de cinéma. Sur un direct, ce qui compte
  // est la chaîne broadcast : monture B4, genlock, tally, retour, liaison HF.
  // L'URSA Broadcast G2 en fait partie ; l'URSA Mini Pro EF non.
  gear: {
    fr: [
      "Blackmagic URSA Broadcast G2, monture B4",
      "Canon XF305",
      "Liaison HF Mobile Viewpoint",
      "Intercom course, retour réalisateur",
    ],
    en: [
      "Blackmagic URSA Broadcast G2, B4 mount",
      "Canon XF305",
      "Mobile Viewpoint RF link",
      "Race intercom, director's return feed",
    ],
  },

  // Diffuseurs — la lettre de recommandation mentionne « des chaînes
  // régionales jusqu'à Eurosport ». C'est un marqueur de niveau, à garder.
  broadcast: {
    fr: ["France 3 Auvergne-Rhône-Alpes", "Eurosport", "Chaînes régionales"],
    en: ["France 3 Auvergne-Rhône-Alpes", "Eurosport", "Regional networks"],
  },

  // Conditions maîtrisées — repris de la lettre Blackowl.
  conditions: {
    fr: [
      "Étapes de montagne (col de l'Iseran, col de la Loze)",
      "Pluie et forte chaleur",
      "Courses à étapes jusqu'à 7 jours consécutifs",
    ],
    en: [
      "Mountain stages (Col de l'Iseran, Col de la Loze)",
      "Rain and extreme heat",
      "Stage races up to 7 consecutive days",
    ],
  },

  languages: {
    fr: [
      "Français — langue maternelle",
      "Allemand — bilingue",
      "Anglais — B2 (TOEIC)",
    ],
    en: ["French — native", "German — bilingual", "English — B2 (TOEIC)"],
  },

  // À remplir quand la préparation physique sera engagée (pas avant).
  // Répond par avance à la seule objection qu'on t'a formulée.
  physical: { fr: "", en: "" }, // TODO
};

// ------------------------------------------------------------
// RECOMMANDATIONS — deux lignes d'un réalisateur valent plus que
// toute la page. À demander chez Explora ou AVEO.
// ------------------------------------------------------------
export interface Quote {
  text: { fr: string; en: string };
  author: string;
  role: { fr: string; en: string };
}

// Extraits de la lettre de recommandation de Vincent Chatellet
// (dirigeant et réalisateur, Blackowl — 25 octobre 2024).
export const quotes: Quote[] = [
  {
    text: {
      fr: "Une stabilité exceptionnelle durant l'intégralité d'un direct, au point qu'il est souvent possible d'utiliser presque exclusivement ses images.",
      en: "Exceptional stability throughout an entire live broadcast, to the point that it is often possible to use almost exclusively his footage.",
    },
    author: "Vincent Chatellet",
    role: {
      fr: "Dirigeant et réalisateur, Blackowl",
      en: "Founder and director, Blackowl",
    },
  },
  {
    text: {
      fr: "Son excellente compréhension de la course lui permet d'avoir les bons réflexes pour communiquer efficacement avec le motard et choisir le meilleur angle de vue, tout en respectant les règles de la bulle de course.",
      en: "His excellent reading of the race gives him the right reflexes to communicate effectively with the pilot and choose the best angle, while respecting the rules of the race convoy.",
    },
    author: "Vincent Chatellet",
    role: {
      fr: "Dirigeant et réalisateur, Blackowl",
      en: "Founder and director, Blackowl",
    },
  },
];

// Lettre complète, consultable en PDF. Mettre "" pour masquer le lien.
export const recommendationPdf = "/moto/recommandation-blackowl.pdf";

// ------------------------------------------------------------
// VIDÉOS — identifiants YouTube (la partie après "watch?v=")
//
// `main` = la vidéo mise en avant. Aujourd'hui un direct intégral :
// c'est une preuve solide, mais personne ne regarde trois heures.
// Un montage de 90 s reste la pièce la plus utile à produire, et il
// prendra cette place le jour où il existera.
// ------------------------------------------------------------
export const videos = {
  main: {
    id: "KWtn953T7Pw",
    // true  : lecture sur place. On affiche la vignette, et l'iframe se charge
    //         au clic (voir components/YouTubeLite.tsx).
    // false : simple lien sortant vers YouTube.
    // Si le diffuseur a désactivé l'intégration, le lecteur affichera
    // « Regarder sur YouTube » après le clic ; passe alors à false.
    playInline: true,
    label: {
      fr: "Tour de l'Ain 2026 — moto 2, direct intégral. Production AVEO pour France 3 Auvergne-Rhône-Alpes.",
      en: "Tour de l'Ain 2026 — moto 2, full live broadcast. AVEO production for France 3 Auvergne-Rhône-Alpes.",
    },
  },
  clips: [] as { id: string; label: { fr: string; en: string } }[], // TODO
};

// ------------------------------------------------------------
// PHOTOS
// hero.jpg    — tiré de IMG_6559 (5456 px), la meilleure image dont tu
//               disposes : on te voit, on voit la caméra et la liaison HF.
// portrait.jpg — recadrage sur toi au travail, visage visible.
// moto-01/02  — exports AVEO compressés à 1600 px, métadonnées supprimées.
//               Les originaux existent chez le photographe : demande-les.
// ------------------------------------------------------------
// Image d'ouverture. ⚠️ moto-02.jpg ne fait que 1600 px de large : en pleine
// largeur sur un grand écran, elle sera légèrement molle. Demande l'original
// au photographe AVEO pour régler ça.
export const hero = {
  src: "/moto/moto-02.jpg",
  alt: "Moto caméra sur une course cycliste",
};

export const photos = [
  { src: "/moto/portrait.jpg", alt: "Hugo Lange, caméra à l'épaule sur la moto" },
  // Fichier nommé hero.jpg pour raisons historiques : c'est IMG_6559 (5456 px).
  { src: "/moto/hero.jpg", alt: "Hugo Lange en cadrage moto sur une course cycliste" },
];

// ------------------------------------------------------------
// CONTACT
// ------------------------------------------------------------
export const contact = {
  name: "Hugo Lange",
  email: "hugo.lange.pro@gmail.com",
  // Format international : la page anglaise s'adresse aussi à des prods étrangères.
  phone: "+33 6 44 39 55 98",
  location: "Grenoble, France",
};

// ------------------------------------------------------------
// STATISTIQUES — calculées automatiquement à partir des saisons
// ------------------------------------------------------------
export const totals = {
  races: seasons.reduce((n, s) => n + s.races.length, 0),
  days: seasons.reduce(
    (n, s) => n + s.races.reduce((d, r) => d + (r.days ?? 0), 0),
    0
  ),
  since: "2023",
  prods: 4, // Blackowl, Explora Production, AVEO, Vision Live
};

// ============================================================
// TRADUCTIONS
// ============================================================
export type Lang = "fr" | "en";

export const copy = {
  fr: {
    htmlLang: "fr",
    metaTitle: "Hugo Lange — Cadreur moto, cyclisme",
    metaDesc:
      "Cadreur moto pour la retransmission télévisée en direct de courses cyclistes. Explora Production, AVEO, Vision Live.",
    role: "Cadreur moto — direct TV, cyclisme",
    intro:
      "Captation en direct depuis la moto pour la retransmission télévisée de courses cyclistes.",
    statRaces: "courses",
    statDays: "jours de course",
    statSince: "depuis",
    statProds: "productions",
    sImages: "Images",
    sRaces: "Courses",
    sCraft: "Métier",
    sQuotes: "Ils ont travaillé avec moi",
    sContact: "Contact",
    positions: "Postes tenus",
    gear: "Matériel",
    broadcast: "Diffusion",
    conditions: "Conditions",
    languages: "Langues",
    physical: "Préparation physique",
    prods: "Productions",
    readLetter: "Lire la lettre complète (PDF)",
    watchOnYoutube: "Voir sur YouTube",
    day: "j",
    days: "jours",
    firstLive: "premiers directs",
    availability: "Disponible en France et à l'étranger.",
    otherLang: "English",
    otherHref: "/cadrage-moto/en",
    reelPlaceholder:
      "Showreel — renseigne l'identifiant YouTube dans data/moto.ts",
  },
  en: {
    htmlLang: "en",
    metaTitle: "Hugo Lange — Motorcycle Camera Operator, Road Cycling",
    metaDesc:
      "Motorcycle camera operator for live television coverage of road cycling races. Explora Production, AVEO, Vision Live.",
    role: "Motorcycle camera operator — live TV, road cycling",
    intro:
      "Live camera work from the motorcycle for television coverage of road cycling races.",
    statRaces: "races",
    statDays: "race days",
    statSince: "since",
    statProds: "productions",
    sImages: "Footage",
    sRaces: "Races",
    sCraft: "Craft",
    sQuotes: "References",
    sContact: "Contact",
    positions: "Roles covered",
    gear: "Equipment",
    broadcast: "Broadcast",
    conditions: "Conditions",
    languages: "Languages",
    physical: "Physical preparation",
    prods: "Productions",
    readLetter: "Read the full letter (PDF)",
    watchOnYoutube: "Watch on YouTube",
    day: "d",
    days: "days",
    firstLive: "first live broadcasts",
    availability: "Available in France and internationally.",
    otherLang: "Français",
    otherHref: "/cadrage-moto",
    reelPlaceholder: "Showreel — add the YouTube ID in data/moto.ts",
  },
} satisfies Record<Lang, Record<string, string>>;
