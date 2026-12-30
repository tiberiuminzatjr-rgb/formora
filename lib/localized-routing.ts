import type { Language } from "./translations";

export const locales = ["ro", "en", "nb"] as const;
export const publicPages = ["/", "/subcontracting", "/3d"] as const;
export type PublicPage = (typeof publicPages)[number];

export function isLanguage(value: unknown): value is Language {
  return value === "ro" || value === "en" || value === "nb";
}

export function parsePublicPath(pathname: string): { language: Language; page: PublicPage } | null {
  const clean = pathname.replace(/\/$/, "") || "/";
  const match = clean.match(/^\/(en|no|ro|nb)(?=\/|$)/);
  const language = match?.[1] === "no" || match?.[1] === "nb" ? "nb" : match?.[1] === "en" ? "en" : "ro";
  const page = (match ? clean.slice(match[0].length) || "/" : clean) as PublicPage;
  return publicPages.includes(page) ? { language, page } : null;
}

export function localizedPath(page: PublicPage, language: Language): string {
  const prefix = language === "ro" ? "" : language === "nb" ? "/no" : "/en";
  return page === "/" ? prefix || "/" : prefix + page;
}

/** Preserve fragment/query and do not prefix private routes, APIs or demos. */
export function localizedHref(href: string, language: Language): string {
  const match = href.match(/^([^?#]+)(.*)$/);
  if (!match) return href;
  const parsed = parsePublicPath(match[1]);
  if (parsed) return localizedPath(parsed.page, language) + match[2];
  if (/^\/(client|admin)(?:\/|$)/.test(match[1])) {
    return href + (href.includes("?") ? "&" : "?") + "lang=" + language;
  }
  return href;
}
