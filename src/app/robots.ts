import type { MetadataRoute } from "next";

const siteUrl = "https://goal-make-a-clone-site-of.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}

