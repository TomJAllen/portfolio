import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://tomjallen.me", changeFrequency: "monthly", priority: 1 },
    { url: "https://tomjallen.me/work-with-me", changeFrequency: "monthly", priority: 0.8 },
  ];
}
