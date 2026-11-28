import type { MetadataRoute } from "next";

const siteUrl = "https://goal-make-a-clone-site-of.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}

