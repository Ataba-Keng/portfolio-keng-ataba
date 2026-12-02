import type { MetadataRoute } from "next";

const siteUrl = "https://keng-ataba-portfolio.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/admin" }],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
