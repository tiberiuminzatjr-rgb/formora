import type { MetadataRoute } from "next";
import { locales, publicPages } from "@/lib/localized-routing";
import { absolutePage, languageAlternates } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.flatMap(page => locales.map(language => ({
    url: absolutePage(page,language),
    alternates: {languages:languageAlternates(page)},
  })));
}
