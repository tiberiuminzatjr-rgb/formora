"use client";
import Image from "next/image";
import { useLanguage } from "./LanguageProvider";
import { commercial } from "@/lib/commercial";
import { marketing } from "@/lib/marketing-v2";
export default function AboutMe() {
  const { language } = useLanguage();
  const c = commercial[language];
  const m = marketing[language];
  const people = [
    {
      name: "Tiberiu Minzat",
      role: m.tRole,
      bio: m.tBio,
      facts: m.tFacts,
      photo: "/tiberiu.jpg",
      initials: "TM",
    },
    {
      name: "Lavinia-Lidia Minzat",
      role: m.lRole,
      bio: m.lBio,
      facts: m.lFacts,
      photo: null,
      initials: "LM",
    },
  ];
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-white/10 px-5 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
          <h2 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
            {m.teamTitle}
          </h2>
          <p className="max-w-xl text-base leading-7 text-white/65">
            {m.teamIntro}
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {people.map((p) => (
            <article
              key={p.name}
              className="flex flex-col rounded-[26px] border border-white/12 bg-[#14151a] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 sm:gap-5">
                {p.photo ? (
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-white/15 sm:size-28">
                    <Image
                      src={p.photo}
                      alt={p.name}
                      fill
                      sizes="112px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="grid size-16 shrink-0 place-items-center rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-950/50 to-[#252b37] text-3xl font-semibold tracking-tight text-blue-200 sm:size-28"
                  >
                    {p.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="break-words text-xl font-semibold tracking-tight sm:text-2xl">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-blue-300">
                    {p.role}
                  </p>
                </div>
              </div>
              <p className="mt-7 text-sm leading-7 text-white/70 sm:text-base">
                {p.bio}
              </p>
              <ul
                className="mt-auto space-y-3 border-t border-white/10 pt-5"
                style={{ marginTop: "1.5rem" }}
              >
                {p.facts.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-white/70">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-400"
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="rounded-full bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-400"
          >
            {c.cta} →
          </a>
          <a
            href="https://github.com/tiberiuminzatjr-rgb"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-white/65 hover:text-white"
          >
            GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}
