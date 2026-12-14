import type { MetadataRoute } from "next";
import { site } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-14");
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1, images: [`${site.url}/images/hero-portrait.jpg`] },
    { url: `${site.url}/llms.txt`, lastModified, changeFrequency: "monthly", priority: 0.3 },
    { url: `${site.url}/llms-full.txt`, lastModified, changeFrequency: "monthly", priority: 0.3 },
    { url: `${site.url}/index.md`, lastModified, changeFrequency: "monthly", priority: 0.3 },
  ];
}
