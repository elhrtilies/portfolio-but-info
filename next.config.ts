import type { NextConfig } from "next";

// Configuration standard Next.js pour un déploiement sur Vercel.
// Vercel gère l'optimisation des images avec le loader Next.js par défaut.
const config: NextConfig = {
  trailingSlash: true,
};

export default config;
