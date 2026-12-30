"use client";
import { localizedHref } from "@/lib/localized-routing";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { commercial } from "@/lib/commercial";
import { marketing } from "@/lib/marketing-v2";

export default function ServicesV2() {
  const { language } = useLanguage();
  const c = commercial[language];
  const m = marketing[language];
  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-white/10 px-5 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <h2 className="min-w-0 max-w-3xl break-words text-4xl font-semibold tracking-[-.045em] sm:text-6xl">
            {m.servicesTitle}
          </h2>
          <p className="min-w-0 max-w-xl text-base leading-7 text-white/65">
            {m.servicesIntro}
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {m.services.map(([title, desc, features, stack], i) => (
            <article
              key={title}
              className="group flex flex-col rounded-[26px] border border-white/12 bg-[#14151a] p-6 sm:p-8 transition hover:border-blue-400/40"
            >
              <div className="flex items-center justify-between gap-5">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 font-mono text-lg text-blue-300"
                >
                  {["</>", "↗", "⇄", "↔"][i]}
                </span>
                <span className="text-right text-xs leading-5 text-white/50">
                  {stack}
                </span>
              </div>
              <h3 className="mt-7 text-2xl font-semibold tracking-tight sm:text-[28px]">
                {title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
                {desc}
              </p>
              <ul className="mb-7 mt-5 space-y-3 border-t border-white/8 pt-5">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 text-sm text-white/75"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-400"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={localizedHref(i === 3 ? "/subcontracting" : "#contact", language)}
                className="mt-auto inline-flex w-fit items-center gap-2 text-sm font-medium text-blue-300 hover:text-white"
              >
                {i === 3 ? c.partnerLink : c.cta}{" "}
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
        <aside className="mt-5 grid gap-5 rounded-2xl border border-white/10 bg-white/[.025] p-6 sm:p-7 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-xs font-medium text-white/50">{m.secondary}</p>
            <h3 className="mt-2 text-xl font-semibold">{m.threeDTitle}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-white/60">
              {m.threeDDesc}
            </p>
          </div>
          <Link
            href={localizedHref("/3d", language)}
            className="w-fit rounded-full border border-white/20 px-5 py-3 text-sm text-white/85 hover:border-blue-400"
          >
            {m.threeDCta} →
          </Link>
        </aside>
      </div>
    </section>
  );
}
