import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
export default function robots(): MetadataRoute.Robots {
  return {
    // Let crawlers see noindex on portal/login pages. Authorization is unchanged.
    rules: {userAgent:"*",allow:"/",disallow:["/api/"]},
    sitemap:SITE_URL+"/sitemap.xml",
  };
}
