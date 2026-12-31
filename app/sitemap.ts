import type { MetadataRoute } from "next";
import { projects } from "@/data/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "a-propos/", "contact/", ...projects.map((p) => `projets/${p.slug}/`)];
  return paths.map((p) => ({ url: `https://portfolio-ilies.vercel.app/${p}` }));
}
