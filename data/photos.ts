// ============================================================
// PORTFOLIO PHOTO — page non répertoriée /photo
// Tout se règle ici, aucun composant à toucher.
//
// · hero : la photo d'ouverture, plein écran (public/photo/hero.jpg, 4200 px).
// · photos : la grille, dans l'ordre d'affichage. L'importance descend :
//   tier 1 = tag rouge, 2 = tag orange, 3 = sans tag.
//   Toutes les photos ont la même hauteur dans la grille ; un paysage
//   occupe deux colonnes, un portrait une seule.
// Fichiers : public/photo/lg (3000 px, lightbox) et public/photo/md
// (1400 px, grille). Les portraits sont recadrés en 4:5 (bas coupé).
// ============================================================

export interface Photo {
  src: string; // nom de fichier dans public/photo/lg et /md
  w: number;
  h: number;
  tier: 1 | 2 | 3;
}

const p = (src: string, w: number, h: number, tier: 1 | 2 | 3): Photo => ({
  src,
  w,
  h,
  tier,
});

export const photoPage = {
  title: "Photography",
  hero: p("20230923-dsc04525.jpg", 3000, 2000, 1),
};

export const photos: Photo[] = [
  p("20230710-a7402869-2.jpg", 3000, 2000, 1),
  p("20230714-a7403471.jpg", 2400, 3000, 1),
  p("20230626-a7402296.jpg", 3000, 2000, 1),
  p("20240303-dsc02537.jpg", 2400, 3000, 1),
  p("20231027-dsc08292-2.jpg", 3000, 2000, 1),
  p("20240420-dsc04359.jpg", 1787, 2234, 1),
  p("20230413-dsc08814.jpg", 3000, 2000, 1),
  p("20230811-a7405130.jpg", 2400, 3000, 2),
  p("20240606-dsc05502.jpg", 2400, 3000, 2),
  p("20230720-a7404046.jpg", 2400, 3000, 2),
  p("20230718-a7403710.jpg", 2400, 3000, 2),
  p("20230923-dsc04517.jpg", 2218, 2772, 2),
  p("20230924-dsc04681.jpg", 2400, 3000, 2),
  p("20240420-dsc04339.jpg", 1710, 2137, 2),
  p("20240605-dsc05414.jpg", 2400, 3000, 2),
  p("20230831-dsc03931.jpg", 2252, 2815, 2),
  p("20230816-a7406020.jpg", 2400, 3000, 2),
  p("20230712-a7403095.jpg", 3000, 2000, 2),
  p("20230616-dsc02369.jpg", 2400, 3000, 2),
  p("20230713-a7403269.jpg", 3000, 2000, 2),
  p("dji_fly_20230612_200706_233_1686636863890_photo.jpg", 2400, 3000, 2),
  p("dsc04463.jpg", 2400, 3000, 2),
  p("20230718-a7403625.jpg", 2400, 3000, 3),
  p("20230521-dsc00259.jpg", 2400, 3000, 3),
  p("20230527-dsc01126.jpg", 2400, 3000, 3),
  p("20230527-dsc01252.jpg", 2400, 3000, 3),
  p("20230719-a7403858.jpg", 2400, 3000, 3),
  p("20230720-a7404098.jpg", 2400, 3000, 3),
  p("20230720-a7404126.jpg", 2400, 3000, 3),
  p("20230721-dji_0615.jpg", 2400, 3000, 3),
  p("20230710-a7402850.jpg", 2400, 3000, 3),
  p("20230704-a7402587.jpg", 2400, 3000, 3),
  p("20230905-a7406655.jpg", 2157, 2696, 3),
  p("20230711-a7402954.jpg", 3000, 2000, 3),
  p("20230923-dsc04458.jpg", 2400, 3000, 3),
  p("20230711-a7402996.jpg", 3000, 2000, 3),
  p("20230923-dsc04528.jpg", 2400, 3000, 3),
  p("20230924-dsc04566.jpg", 2400, 3000, 3),
  p("20230624-a7402156-2.jpg", 3000, 2000, 3),
  p("20231027-dsc08250.jpg", 2400, 3000, 3),
  p("20240302-dsc02447.jpg", 2400, 3000, 3),
  p("20240420-dsc04284.jpg", 2400, 3000, 3),
  p("20230624-a7402176.jpg", 3000, 2000, 3),
  p("20240420-dsc04317-copie.jpg", 2400, 3000, 3),
  p("20230624-a7402227.jpg", 3000, 2000, 3),
  p("20240324-dsc03634-2.jpg", 2400, 3000, 3),
  p("20240605-dsc05445.jpg", 2400, 3000, 3),
  p("20230626-a7402332-2.jpg", 3000, 2000, 3),
  p("20240605-dsc05461.jpg", 2400, 3000, 3),
  p("a7c00314.jpg", 2400, 3000, 3),
];

// Ordre de lecture complet (lightbox) : la photo d'ouverture est la n°1.
export const allPhotos: Photo[] = [photoPage.hero, ...photos];
