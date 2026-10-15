import type { NextConfig } from "next";

// En-tête envoyé pour les pages non répertoriées (cadrage moto, photo) et leurs médias.
// La balise <meta name="robots"> ne protège que du HTML : un PDF ou une photo
// servis depuis /public l'ignorent. Cet en-tête, lui, s'applique à tout fichier.
const NOINDEX = [
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, noimageindex" },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
  async headers() {
    return [
      { source: "/cadrage-moto", headers: NOINDEX },
      { source: "/cadrage-moto/:path*", headers: NOINDEX },
      // Lettre de recommandation et photos de la page.
      { source: "/moto/:path*", headers: NOINDEX },
      // Portfolio photo (page + fichiers image).
      { source: "/photo", headers: NOINDEX },
      { source: "/photo/:path*", headers: NOINDEX },
    ];
  },
};

export default nextConfig;
