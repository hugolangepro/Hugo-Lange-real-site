// ============================================================
// PORTFOLIO PHOTO — page non répertoriée /photo
// Ordre et mise en page éditables ici, aucun composant à toucher.
//
// Hiérarchie (reprise des tags Finder du dossier « selection photo ») :
//   full  → plein cadre, bord à bord   — photos taguées ROUGE (paysage)
//   solo  → seule, centrée, très haute — photos taguées ROUGE (portrait)
//   pair  → deux côte à côte, grandes  — photos taguées ORANGE
//   trio  → trois côte à côte, petites — photos sans tag
// Fichiers : public/photo/lg (2200 px) et public/photo/sm (1000 px).
// ============================================================

export type Layout = "full" | "solo" | "pair" | "trio";

export interface Photo {
  src: string; // nom de fichier dans public/photo/lg et /sm
  w: number;
  h: number;
}

export interface Block {
  layout: Layout;
  photos: Photo[];
}

const p = (src: string, w: number, h: number): Photo => ({ src, w, h });

export const photoPage = {
  title: "Photography",
  subtitle: "Mountains, light and the people in them.",
  hero: p("20230923-dsc04525.jpg", 2200, 1467),
};

export const blocks: Block[] = [
  { layout: "pair", photos: [p("20230712-a7403095.jpg", 2200, 1467), p("20230713-a7403269.jpg", 2200, 1467)] },
  { layout: "full", photos: [p("20230710-a7402869-2.jpg", 2200, 1467)] },
  { layout: "trio", photos: [p("20230718-a7403625.jpg", 1760, 2200), p("20230521-dsc00259.jpg", 1760, 2200), p("20230527-dsc01126.jpg", 1467, 2200)] },
  { layout: "solo", photos: [p("20230714-a7403471.jpg", 1760, 2200)] },
  { layout: "pair", photos: [p("20230718-a7403710.jpg", 1760, 2200), p("20230720-a7404046.jpg", 1760, 2200)] },
  { layout: "pair", photos: [p("20230624-a7402156-2.jpg", 2200, 1467), p("20230624-a7402176.jpg", 2200, 1467)] },
  { layout: "full", photos: [p("20230626-a7402296.jpg", 2200, 1467)] },
  { layout: "pair", photos: [p("20230811-a7405130.jpg", 1760, 2200), p("20240606-dsc05502.jpg", 1760, 2200)] },
  { layout: "trio", photos: [p("20230719-a7403858.jpg", 1760, 2200), p("20230720-a7404098.jpg", 1760, 2200), p("20230720-a7404126.jpg", 1760, 2200)] },
  { layout: "pair", photos: [p("20230616-dsc02369.jpg", 1760, 2200), p("dji_fly_20230612_200706_233_1686636863890_photo.jpg", 1650, 2200)] },
  { layout: "trio", photos: [p("20230721-dji_0615.jpg", 1650, 2200), p("20230710-a7402850.jpg", 1760, 2200), p("20230704-a7402587.jpg", 1467, 2200)] },
  { layout: "pair", photos: [p("20230527-dsc01252.jpg", 1467, 2200), p("20230905-a7406655.jpg", 1760, 2200)] },
  { layout: "pair", photos: [p("20230923-dsc04517.jpg", 1467, 2200), p("20230816-a7406020.jpg", 1760, 2200)] },
  { layout: "trio", photos: [p("20230923-dsc04458.jpg", 1467, 2200), p("20230923-dsc04528.jpg", 1467, 2200), p("20230924-dsc04566.jpg", 1467, 2200)] },
  { layout: "pair", photos: [p("20230924-dsc04681.jpg", 1467, 2200), p("20230831-dsc03931.jpg", 1760, 2200)] },
  { layout: "pair", photos: [p("20230624-a7402227.jpg", 2200, 1467), p("20230626-a7402332-2.jpg", 2200, 1467)] },
  { layout: "pair", photos: [p("20230711-a7402954.jpg", 2200, 1467), p("20230711-a7402996.jpg", 2200, 1467)] },
  { layout: "full", photos: [p("20231027-dsc08292-2.jpg", 2200, 1467)] },
  { layout: "trio", photos: [p("20231027-dsc08250.jpg", 1467, 2200), p("20240302-dsc02447.jpg", 1760, 2200), p("20240420-dsc04284.jpg", 1467, 2200)] },
  { layout: "solo", photos: [p("20240303-dsc02537.jpg", 1760, 2200)] },
  { layout: "pair", photos: [p("20240420-dsc04339.jpg", 1760, 2200), p("20240605-dsc05414.jpg", 1760, 2200)] },
  { layout: "trio", photos: [p("20240420-dsc04317-copie.jpg", 1467, 2200), p("20240324-dsc03634-2.jpg", 1467, 2200), p("20240605-dsc05445.jpg", 1467, 2200)] },
  { layout: "full", photos: [p("20230413-dsc08814.jpg", 2200, 1467)] },
  { layout: "solo", photos: [p("20240420-dsc04359.jpg", 1760, 2200)] },
  { layout: "trio", photos: [p("20240605-dsc05461.jpg", 1760, 2200), p("a7c00314.jpg", 1760, 2200), p("dsc04463.jpg", 1467, 2200)] },
];

// Liste à plat, dans l'ordre de lecture (lightbox, numérotation, index).
// La photo d'ouverture (hero) est la planche n°1.
export const allPhotos: Photo[] = [
  photoPage.hero,
  ...blocks.flatMap((b) => b.photos),
];
