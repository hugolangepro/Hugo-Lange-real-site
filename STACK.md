# Stack et déploiement — hugolange.com

Document de référence technique. À jour au 1er octobre 2026.

---

## En une phrase

Site Next.js (App Router) écrit en TypeScript, stylé avec Tailwind CSS v4,
hébergé sur Vercel, déployé automatiquement à chaque push sur la branche `main`
du dépôt GitHub `hugolangepro/Hugo-Lange-real-site`.

---

## Stack technique

| Couche | Technologie | Version installée |
|---|---|---|
| Framework | Next.js — App Router, React Server Components | 16.3.4 |
| UI | React | 19.2.1 |
| Langage | TypeScript | 5.9.3 |
| Styles | Tailwind CSS v4 (configuration en CSS, pas de `tailwind.config`) | 4.3.3 |
| Scroll fluide | Lenis | 1.3.25 |
| Polices | `next/font/google` — Archivo (titres), Inter (texte) | — |
| Build | Turbopack (défaut de Next 16) | — |

Aucune base de données, aucun CMS, aucune API externe. Tout le contenu est
écrit en dur dans des fichiers TypeScript et compilé au build. Les pages sont
pré-rendues en statique, sauf les pages de films qui utilisent
`generateStaticParams` (SSG).

### Commandes

```bash
npm install     # installation des dépendances
npm run dev     # développement local → http://localhost:3000
npm run build   # build de production (à lancer avant de pousser)
npm run start   # sert le build de production en local
```

---

## Structure du projet

```
app/
├── layout.tsx            Layout racine : <html>, <body>, polices, métadonnées globales
│                         Porte suppressHydrationWarning (extensions navigateur)
├── globals.css           Tailwind v4 + variables de thème (@theme) + animations
├── template.tsx          Animation d'entrée rejouée à chaque navigation
├── not-found.tsx         Page 404
├── robots.ts             Génère /robots.txt
├── sitemap.ts            Génère /sitemap.xml
│
├── (main)/               ⟵ SITE PUBLIC — groupe de routes
│   ├── layout.tsx        Nav + Footer + Cursor + SmoothScroll
│   ├── page.tsx          Accueil (hero vidéo plein écran)
│   ├── work/             Grille des projets
│   ├── about/            À propos
│   ├── contact/          Contact
│   └── films/[slug]/     Une page par film (SSG)
│
└── (bare)/               ⟵ PAGES AUTONOMES — aucune nav, aucun footer
    ├── layout.tsx        Rend uniquement ses enfants
    ├── photo/
    │   └── page.tsx      Portfolio photo → /photo (contenu : data/photos.ts)
    └── cadrage-moto/
        ├── page.tsx      Version française  → /cadrage-moto
        └── en/page.tsx   Version anglaise   → /cadrage-moto/en

components/               Composants partagés (Nav, Footer, Cursor, Reveal,
                          WorkGrid, FilmCard, YouTubeLite, MotoPage…)

data/                     TOUT LE CONTENU ÉDITABLE
├── site.ts               Infos globales : nom, rôle, email, réseaux, bio
├── films.ts              Les films : titres, synopsis, crédits, festivals
└── moto.ts               La page cadrage moto (FR + EN dans un seul fichier)

public/                   Fichiers servis tels quels
├── hero.mp4, og.jpg, portrait.jpg
├── stills/<film>/        Photogrammes des films
└── moto/                 Photos + PDF de la lettre de recommandation
```

**Les parenthèses dans `(main)` et `(bare)` sont une convention Next.js** :
ce sont des *groupes de routes*. Elles n'apparaissent pas dans les URL — elles
servent uniquement à appliquer des layouts différents. C'est ce qui permet à la
page cadrage moto de n'avoir ni navigation ni pied de page, sans toucher au
reste du site.

---

## Où éditer le contenu

Aucun composant à modifier pour changer le contenu — tout est dans `data/` :

- **Textes globaux, email, réseaux sociaux** → `data/site.ts`
- **Films** → `data/films.ts`
- **Page cadrage moto** → `data/moto.ts` (contient les versions FR et EN)

---

## Déploiement

### Chaîne complète

```
Dossier local                     GitHub                        Vercel
~/Documents/SITES/REAL/    push   hugolangepro/         webhook  Projet
Hugo-Lange-real-site      ────▶   Hugo-Lange-real-site  ──────▶  hugo-lange-real-site
                                  branche main                   ↓ build
                                                                 hugolange.com
```

**Tout push sur `main` déclenche un déploiement de production automatique.**
Aucune action manuelle sur Vercel n'est nécessaire. Un push sur une autre
branche génère un déploiement de prévisualisation sur une URL temporaire.

### Comptes et accès

| Service | Identité | Rôle |
|---|---|---|
| **GitHub** | `hugolangepro` | Propriétaire du dépôt `Hugo-Lange-real-site` |
| **Vercel — connexion** | Google `hugolange1124@gmail.com` | Méthode de connexion principale |
| **Vercel — connexion** | Email `hugo.lange@orange.fr` | Méthode de secours |
| **Vercel — intégration Git** | GitHub `hugolangepro` | Autorise Vercel à lire le dépôt |

> **Point d'attention.** Un ancien compte GitHub, `lange-hugo`, a existé et était
> à l'origine lié à Vercel. Tout a été basculé sur `hugolangepro` le 1er octobre
> 2026. Si une manipulation GitHub échoue, vérifier **quel compte est connecté
> dans le navigateur** : la page d'autorisation OAuth de GitHub ne propose pas
> de choisir un compte, elle autorise silencieusement celui de la session en
> cours. C'est la cause la plus probable d'un problème d'accès.

### Domaines

- `hugolange.com` — domaine de production
- `hugo-lange-real-site.vercel.app` — URL Vercel par défaut

---

## La page cadrage moto : non répertoriée

`/cadrage-moto` et `/cadrage-moto/en` sont **volontairement introuvables** : on
y accède uniquement par l'URL exacte, typiquement via une signature de mail.
Quatre mécanismes s'additionnent.

1. **Aucun lien entrant.** Absente de `components/Nav.tsx`, de
   `components/Footer.tsx` et de toute page du groupe `(main)`. Elle ne
   contient elle-même aucun lien vers le site de réalisation : l'étanchéité va
   dans les deux sens.
2. **Absente du sitemap.** `app/sitemap.ts` ne déclare que `/`, `/work`,
   `/about`, `/contact` et les films.
3. **`noindex` dans les métadonnées.** Les deux pages exportent
   `robots: { index: false, follow: false, nocache: true }`.
4. **En-tête HTTP `X-Robots-Tag`.** Défini dans `next.config.ts` pour
   `/cadrage-moto*` **et pour `/moto/*`**. Indispensable : une balise `<meta>`
   ne protège que du HTML, alors que le PDF de la lettre de recommandation et
   les photos sont des fichiers statiques qu'un moteur pourrait indexer
   séparément.

> **À ne jamais faire :** ajouter `Disallow: /cadrage-moto` dans
> `app/robots.ts`. Le fichier `robots.txt` est public — y écrire l'adresse
> reviendrait à publier exactement ce qu'on cherche à garder discret.

Ce dispositif rend la page **introuvable, pas secrète** : toute personne
recevant le lien peut le transmettre.

---

## Le portfolio photo : non répertorié

`/photo` suit exactement le même dispositif que `/cadrage-moto` : absent du
menu et du sitemap, `noindex` dans les métadonnées, en-tête `X-Robots-Tag` sur
`/photo` et `/photo/*` (donc aussi sur les fichiers image).

- **Contenu et ordre** → `data/photos.ts`. Ouverture plein écran, puis grille à hauteur égale (paysage = 2 colonnes, portrait = 1), importance décroissante de haut en bas.

  Ordre : tags Finder rouge, puis orange, puis sans tag.
  Portraits recadrés en 4:5 (bas coupé).
- **Fichiers** → `public/photo/lg/` (3000 px, plein écran) et `public/photo/md/` (1400 px, grille), plus `public/photo/hero.jpg` (4200 px),
  servis via `srcset`. Image de partage : `public/photo/og.jpg`.
- **Ajouter une photo** : exporter les deux tailles sous le même nom dans
  `lg/` et `md/`, puis l'ajouter à un bloc de `data/photos.ts` avec ses
  dimensions (largeur, hauteur de la version `lg`).

---

## Pièges connus

**`.git/index.lock` bloquant les commits.** Si GitHub Desktop affiche
« A lock file already exists » ou si git refuse de commiter, supprimer le
résidu puis réessayer :

```bash
rm ~/Documents/SITES/REAL/Hugo-Lange-real-site/.git/index.lock
```

Sans risque si aucun processus git ne tourne.

**Erreur d'hydratation React en local.** Causée par des extensions de
navigateur (LanguageTool, Grammarly, Dark Reader) qui modifient `<html>` avant
le chargement de React. `suppressHydrationWarning` est déjà posé sur la balise
`<html>` dans `app/layout.tsx`. Pour confirmer qu'il s'agit bien d'une
extension et non d'un vrai bug : tester en navigation privée.

**Connecter un dépôt sur Vercel ne déclenche pas de déploiement.** Vercel ne
rejoue pas les commits déjà poussés. Pour forcer une mise en production après
avoir (re)connecté le dépôt :

```bash
git commit --allow-empty -m "Redéploiement"
git push origin main
```

**Vercel n'a pas de fichier de configuration dans le dépôt.** Pas de
`vercel.json`, pas de `.vercel/`. Toute la configuration (domaine, branche de
production, intégration Git) vit dans l'interface Vercel. Elle n'est donc ni
versionnée ni visible depuis le code.
