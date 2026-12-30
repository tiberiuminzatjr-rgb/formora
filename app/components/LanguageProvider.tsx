"use client";
import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { parsePublicPath } from "@/lib/localized-routing";
import { translations, type Language } from "../../lib/translations";
type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.ro | typeof translations.en;
};
const LanguageContext = createContext<LanguageContextType | null>(null);
const KEY = "formora-language",
  EVENT = "formora:language";
let fallback: Language = "ro";
function getLanguage(): Language {
  const route = parsePublicPath(location.pathname);
  if (route) return route.language;
  try {
    const requested = new URLSearchParams(location.search).get("lang");
    if (requested === "ro" || requested === "en" || requested === "nb")
      return requested;
    const saved = localStorage.getItem(KEY);
    if (saved === "ro" || saved === "en" || saved === "nb") return saved;
  } catch {}
  return fallback;
}
function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
    window.removeEventListener("popstate", callback);
  };
}
function setLanguage(language: Language) {
  fallback = language;
  try {
    localStorage.setItem(KEY, language);
  } catch {}
  try {
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(history.state, "", url);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}
export function LanguageProvider({ children, initialLanguage }: { children: ReactNode; initialLanguage: Language }) {
  const pathname = usePathname();
  const publicRoute = parsePublicPath(pathname || "/");
  const savedLanguage = useSyncExternalStore(subscribe, getLanguage, () => initialLanguage);
  const isPublic = publicRoute !== null;
  const isShowcase = pathname?.startsWith("/showcase/");
  const language = publicRoute?.language ?? (isShowcase ? "en" : savedLanguage);
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      if (isPublic || new URLSearchParams(location.search).get("lang") === language) {
        localStorage.setItem(KEY, language);
      }
    } catch {}
  }, [language, pathname, isPublic]);
  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language === "nb" ? "en" : language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
