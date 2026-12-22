import type { MetadataRoute } from "next"
import { siteConfig } from "./metadata"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/", "/login", "/payment/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  }
}
