# Hugo Lange — Site réalisateur (v2)

Refonte inspirée de la grammaire danikbartolini.com : home vidéo plein écran,
grille de projets avec vidéo au survol, une page par film, footer riche.

## Lancer en local

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Où éditer le contenu

Tout le contenu est dans deux fichiers, aucun besoin de toucher aux composants :

- **`data/films.ts`** — tes films : titre, année, catégorie (narratif /
  documentaire / commercial), logline, synopsis, sélections & récompenses,
  crédits d'équipe, photogrammes. Les champs marqués `TODO` sont à compléter.
  Ajouter un film = ajouter un objet au tableau.
- **`data/site.ts`** — email, ville, réseaux sociaux, bio, vidéo de home.

## Médias à fournir

- **`public/hero.mp4`** — ton montage best-of pour la home (recommandé :
  H.264, 1080p, < 15 Mo, sans son). Tant qu'il n'existe pas, l'image
  `heroPoster` s'affiche à la place.
- **`public/posters/…`** — affiches des films (sinon la miniature YouTube est utilisée).
- **`public/stills/…`** — photogrammes pour les pages films.
- **`public/portrait.jpg`** — portrait pour la page About (décommenter dans `app/about/page.tsx`).

## Structure

- `/` — hero vidéo + selected work + bande festivals
- `/work` — grille complète, filtres Narratif / Documentaire / Commercial
- `/films/[slug]` — page dédiée par film
- `/about`, `/contact`

## Déploiement

Compatible Vercel sans configuration : pousser sur GitHub puis importer le repo.
