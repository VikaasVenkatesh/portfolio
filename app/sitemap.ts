import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "localhost:3000";
  return [{ url: `https://${host}/`, changeFrequency: "monthly", priority: 1 }];
}
