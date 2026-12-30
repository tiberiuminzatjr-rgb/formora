"use client";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { commercial } from "@/lib/commercial";
export default function CommercialFooter() {
  const { language } = useLanguage();
  const c = commercial[language];
  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="font-semibold tracking-[.2em]">
            FORMORA.
          </Link>
          <p className="mt-2 text-sm text-white/50">{c.footer}</p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-white/65">
          <Link href="/3d">3D</Link>
          <Link href="/subcontracting">{c.nav[2]}</Link>
          <Link href="/client/login">{c.portal}</Link>
          <Link href="/admin/login">{c.admin}</Link>
        </div>
        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} FORMORA
        </p>
      </div>
    </footer>
  );
}
