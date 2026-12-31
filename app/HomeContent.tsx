"use client";
import { localizedHref } from "@/lib/localized-routing";
import Link from "next/link";
import Image from "next/image";
import CommercialHeader from "./components/CommercialHeader";
import CommercialFooter from "./components/CommercialFooter";
import Portfolio from "./components/Portfolio";
import QuoteForm from "./components/QuoteForm";
import Pricing from "./components/Pricing";
import ServicesV2 from "./components/ServicesV2";
import AboutMe from "./components/AboutMe";
import { useLanguage } from "./components/LanguageProvider";
import { commercial } from "@/lib/commercial";

export default function Home() {
  const { language } = useLanguage();
  const c = commercial[language];
  return (
    <main className="min-h-screen bg-[#0b0b0d] text-white">
      <CommercialHeader />
      <section className="relative isolate overflow-hidden px-5 py-16 sm:px-6 lg:py-24">
        <div className="pointer-events-none absolute -right-36 -top-32 -z-10 h-[650px] w-[650px] rounded-full bg-blue-700/15 blur-[120px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.03fr_1fr]">
          <div>
            <p className="text-sm font-medium text-blue-300">{c.location}</p>
            <h1 className="mt-5 text-[clamp(2.6rem,6.1vw,5.6rem)] font-semibold leading-[1.03] tracking-[-.058em]">
              {c.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
              {c.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-full bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-400"
              >
                {c.cta} →
              </a>
              <a
                href="#projects"
                className="rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium hover:border-white/50"
              >
                {c.projectsCta}
              </a>
            </div>
            <Link
              href={localizedHref("/subcontracting", language)}
              className="mt-6 inline-flex text-sm text-blue-300 hover:text-blue-200"
            >
              {c.partnerCta} →
            </Link>
          </div>
          <div className="relative min-w-0 pb-8">
            <div className="rounded-[24px] border border-white/15 bg-[#15171e] p-2.5 shadow-2xl shadow-blue-900/20">
              <div className="flex items-center gap-1.5 px-3 py-2.5">
                <span className="size-2 rounded-full bg-white/25" />
                <span className="size-2 rounded-full bg-white/25" />
                <span className="size-2 rounded-full bg-white/25" />
                <span className="ml-auto text-[11px] text-white/50">
                  Măiestru · {c.screenshot}
                </span>
              </div>
              <Image
                src="/portfolio/maiestru-desktop.png"
                width={1440}
                height={1000}
                alt="Măiestru — desktop"
                priority
                className="w-full rounded-xl"
              />
            </div>
            <div className="absolute -bottom-1 right-2 w-[27%] overflow-hidden rounded-[19px] border-[5px] border-[#24262f] shadow-2xl sm:right-6">
              <Image
                src="/portfolio/maiestru-mobile.png"
                width={780}
                height={1688}
                alt="Măiestru — mobile"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>
      <ServicesV2 />
      <Portfolio />
      <section className="px-5 pb-20 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-[30px] border border-blue-400/20 bg-gradient-to-br from-blue-950/50 to-[#14151a] p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div>
            <h2 className="max-w-3xl text-4xl font-semibold tracking-tight">
              {c.partnerTitle}
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/65">
              {c.partnerLead}
            </p>
          </div>
          <Link
            href={localizedHref("/subcontracting", language)}
            className="w-fit rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black hover:bg-blue-100"
          >
            {c.partnerLink} →
          </Link>
        </div>
      </section>
      <Pricing />
      <AboutMe />
      <QuoteForm variant="web" />
      <CommercialFooter />
    </main>
  );
}
