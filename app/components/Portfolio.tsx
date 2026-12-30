"use client";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { commercial } from "@/lib/commercial";
import { marketing } from "@/lib/marketing-v2";
const projects = [
  { slug: "maiestru", desktop: [1440, 1000], mobile: [780, 1688], url: null },
  {
    slug: "auvrelan",
    desktop: [1440, 1000],
    mobile: [390, 844],
    url: "https://auvrelanofficial.com",
  },
  {
    slug: "formora",
    desktop: [1440, 1000],
    mobile: [390, 844],
    url: "/client/login",
  },
] as const;
const demos = ["autoservice", "noir", "novadent", "northbuild", "norva"];
export default function Portfolio() {
  const { language } = useLanguage();
  const c = commercial[language];
  const m = marketing[language];
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-white/10 px-5 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          {c.portfolioTitle}
        </h2>
        <p className="mt-5 max-w-2xl text-white/60">{c.portfolioIntro}</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <article
              key={p.slug}
              className="flex flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#14151a]"
            >
              <div className="relative aspect-[1.85] overflow-hidden bg-[#1d2027] p-4">
                <div className="relative h-full w-[87%] overflow-hidden rounded-lg border border-white/20 shadow-xl">
                  <Image
                    src={`/portfolio/${p.slug}-desktop.png`}
                    alt={`${c.projects[i][0]} — ${c.desktop}`}
                    width={p.desktop[0]}
                    height={p.desktop[1]}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="absolute bottom-3 right-3 h-[80%] w-[28%] overflow-hidden rounded-xl border-[3px] border-[#272a33] bg-[#0b0b0d] shadow-2xl">
                  <Image
                    src={`/portfolio/${p.slug}-mobile.png`}
                    alt={`${c.projects[i][0]} — ${c.mobile}`}
                    width={p.mobile[0]}
                    height={p.mobile[1]}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-blue-300">
                  {c.projects[i][1]}
                </p>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight">
                  {c.projects[i][0]}
                </h3>
                <p className="mt-4 text-sm leading-6 text-white/65">
                  {m.projects[i].summary}
                </p>
                <div className="mt-5 border-t border-white/10 pt-5">
                  <p className="text-sm font-semibold text-white/85">
                    {m.projectHeading}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {m.projects[i].features.map((f) => (
                      <li
                        key={f}
                        className="flex gap-2.5 text-sm leading-6 text-white/70"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 size-1.5 shrink-0 rounded-full bg-blue-400"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-xs font-medium text-white/50">
                    {m.stackHeading}
                  </p>
                  <p className="mt-2 text-sm text-blue-200">
                    {m.projects[i].stack}
                  </p>
                  <p className="mt-3 text-xs leading-5 text-white/50">
                    {m.projects[i].status}
                  </p>
                </div>
                <div className="mt-auto flex flex-wrap gap-3 pt-6 text-xs">
                  <a
                    href={`/portfolio/${p.slug}-desktop.png`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/20 px-3 py-2"
                  >
                    {c.desktop} →
                  </a>
                  <a
                    href={`/portfolio/${p.slug}-mobile.png`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/20 px-3 py-2"
                  >
                    {c.mobile} →
                  </a>
                  {p.url &&
                    (p.url.startsWith("/") ? (
                      <Link
                        href={p.url}
                        className="rounded-full bg-blue-500/15 px-3 py-2 text-blue-200"
                      >
                        {c.portalLink} →
                      </Link>
                    ) : (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-blue-500/15 px-3 py-2 text-blue-200"
                      >
                        {c.visit} →
                      </a>
                    ))}
                </div>
              </div>
            </article>
          ))}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#14151a]">
            <div className="relative flex aspect-[1.85] flex-col items-center justify-center gap-3 overflow-hidden bg-[#12151a]">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(165,220,75,.12),transparent_65%)]" />
              <Image
                src="/portfolio/repymo-app-icon.png"
                alt="REPYMO app icon"
                width={160}
                height={160}
                className="relative w-[26%] max-w-36 rounded-[26%] shadow-2xl shadow-black/50"
              />
              <p className="relative text-xl font-semibold tracking-[.2em] text-white">
                REPYMO
              </p>
              <p className="relative text-xs text-white/50">{m.brandNote}</p>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-medium text-blue-300">
                {language === "ro"
                  ? "Aplicație fitness mobilă"
                  : language === "nb"
                    ? "Mobil treningsapp"
                    : "Mobile fitness application"}
              </p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight">
                REPYMO
              </h3>
              <p className="mt-4 text-sm leading-6 text-white/65">
                {m.projects[3].summary}
              </p>
              <div className="mt-5 border-t border-white/10 pt-5">
                <p className="text-sm font-semibold text-white/85">
                  {m.projectHeading}
                </p>
                <ul className="mt-3 space-y-2">
                  {m.projects[3].features.map((f) => (
                    <li
                      key={f}
                      className="flex gap-2.5 text-sm leading-6 text-white/70"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-blue-400"
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs font-medium text-white/50">
                  {m.stackHeading}
                </p>
                <p className="mt-2 text-sm text-blue-200">
                  {m.projects[3].stack}
                </p>
                <p className="mt-3 text-xs leading-5 text-white/50">
                  {m.projects[3].status}
                </p>
              </div>
            </div>
          </article>
        </div>
        <div className="mt-12 rounded-2xl border border-white/10 p-6">
          <h3 className="text-lg font-semibold">{c.demoTitle}</h3>
          <p className="mt-1 text-sm text-white/55">{c.demoNote}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {demos.map((slug, i) => (
              <Link
                key={slug}
                href={`/showcase/${slug}`}
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 hover:border-blue-400"
              >
                {c.demoLinks[i]} →
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
