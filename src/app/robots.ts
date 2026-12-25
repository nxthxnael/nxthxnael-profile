import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Checkout results and client areas use noindex instead, which crawlers must be free to read.
      disallow: ["/api/", "/auth/", "/offline"],
    },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}
