"use client";
import { localizedHref } from "@/lib/localized-routing";
import Link from "next/link";
import { useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "./LanguageProvider";
import { commercial } from "@/lib/commercial";

export default function CommercialHeader({
  agency = false,
}: {
  agency?: boolean;
}) {
  const { language } = useLanguage();
  const c = commercial[language];
  const [open, setOpen] = useState(false);
  const links = [
    "/#services",
    "/#projects",
    "/subcontracting",
    "/#pricing",
    "/#about",
    agency ? "#contact" : "/#contact",
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0d]/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
        <Link
          href={localizedHref("/", language)}
          className="shrink-0 text-[16px] font-semibold tracking-[.15em] sm:text-[19px] sm:tracking-[.19em] text-white"
        >
          FORMORA<span className="text-blue-400">.</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-white/65 xl:flex">
          {c.nav.map((label, i) => (
            <Link key={label} href={localizedHref(links[i], language)} className="hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <Link
            href={localizedHref("/client/login", language)}
            className="hidden rounded-full border border-white/15 px-4 py-2.5 text-sm text-white/80 lg:block"
          >
            {c.portal}
          </Link>
          <Link
            href={localizedHref(agency ? "#contact" : "/#contact", language)}
            className="hidden rounded-full bg-blue-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-400 lg:block"
          >
            {c.cta}
          </Link>
          <button
            type="button"
            aria-label={c.menu}
            aria-expanded={open}
            aria-controls="commercial-menu"
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-xl xl:hidden"
          >
            {open ? (
              "×"
            ) : (
              <span aria-hidden="true" className="flex flex-col gap-1">
                <span className="block h-px w-4 bg-white" />
                <span className="block h-px w-4 bg-white" />
                <span className="block h-px w-4 bg-white" />
              </span>
            )}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="commercial-menu"
          className="border-t border-white/10 px-6 pb-5 pt-2 xl:hidden"
        >
          {c.nav.map((label, i) => (
            <Link
              key={label}
              href={localizedHref(links[i], language)}
              onClick={() => setOpen(false)}
              className="block border-b border-white/10 py-3.5 text-white/85"
            >
              {label}
            </Link>
          ))}
          <Link
            href={localizedHref("/client/login", language)}
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full border border-white/20 py-3 text-center"
          >
            {c.portal}
          </Link>
        </nav>
      )}
    </header>
  );
}
