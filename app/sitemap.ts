import type { MetadataRoute } from "next";
import { site } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-18");
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1, images: [`${site.url}/opengraph-image.jpg`, `${site.url}/images/about-portrait.jpg`] },
    { url: `${site.url}/llms.txt`, lastModified, changeFrequency: "monthly", priority: 0.3 },
    { url: `${site.url}/llms-full.txt`, lastModified, changeFrequency: "monthly", priority: 0.3 },
    { url: `${site.url}/index.md`, lastModified, changeFrequency: "monthly", priority: 0.3 },
  ];
}
