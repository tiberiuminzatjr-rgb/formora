"use client";
import { useLanguage } from "./LanguageProvider";
import { localizedPath } from "@/lib/localized-routing";
import type { Language } from "@/lib/translations";
export default function LanguageSwitcher({
  legacy = false,
}: {
  legacy?: boolean;
}) {
  const { language, setLanguage } = useLanguage();
  const options: [Language, string][] = [
    ["ro", "RO"],
    ["en", "EN"],
    ...(legacy ? [] : ([["nb", "NO"]] as [Language, string][])),
  ];
  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-full border border-white/15 bg-white/5 p-1"
      role="group"
      aria-label="Website language"
    >
      {options.map(([value, label]) => (
        <button
          type="button"
          key={value}
          lang={value}
          aria-pressed={
            language === value ||
            (legacy && language === "nb" && value === "en")
          }
          onClick={() => {
            if (legacy) {
              setLanguage(value);
              return;
            }
            const destination = localizedPath("/", value);
            window.scrollTo({ top: 0, behavior: "instant" });
            if (
              window.location.pathname +
                window.location.search +
                window.location.hash ===
              destination
            )
              return;
            window.location.assign(destination);
          }}
          className={`rounded-full px-2.5 py-2 text-xs font-semibold transition ${language === value || (legacy && language === "nb" && value === "en") ? "bg-white text-black" : "text-white/65 hover:text-white"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
