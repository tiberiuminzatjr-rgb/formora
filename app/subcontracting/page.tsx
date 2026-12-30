"use client";
import CommercialHeader from "../components/CommercialHeader";
import CommercialFooter from "../components/CommercialFooter";
import QuoteForm from "../components/QuoteForm";
import { useLanguage } from "../components/LanguageProvider";
import { commercial } from "@/lib/commercial";
export default function Subcontracting() {
  const { language } = useLanguage();
  const c = commercial[language];
  return (
    <main className="min-h-screen bg-[#0b0b0d] text-white">
      <CommercialHeader agency />
      <section className="relative overflow-hidden px-6 py-20 lg:py-28">
        <div className="absolute -right-32 -top-32 size-[600px] rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-sm text-blue-300">{c.location}</p>
          <h1 className="mt-6 max-w-5xl text-[clamp(2.2rem,10vw,3rem)] font-semibold leading-[1.04] tracking-[-.05em] sm:text-7xl">
            {c.agencyTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
            {c.agencyLead}
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex rounded-full bg-blue-500 px-6 py-4 text-sm font-semibold hover:bg-blue-400"
          >
            {c.agencyCta} →
          </a>
        </div>
      </section>
      <section className="border-t border-white/10 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-semibold tracking-tight">
            {c.agencyServicesTitle}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.agencyServices.map(([title, desc]) => (
              <article
                key={title}
                className="rounded-2xl border border-white/10 bg-[#15161b] p-6"
              >
                <h3 className="text-xl font-medium">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-white/10 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-semibold tracking-tight">
            {c.processTitle}
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {c.steps.map(([title, desc], i) => (
              <article
                key={title}
                className="rounded-2xl border border-white/10 p-6"
              >
                <span className="text-blue-300">{i + 1}</span>
                <h3 className="mt-4 text-xl font-medium">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{desc}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-white/60">{c.agencyNote}</p>
        </div>
      </section>
      <QuoteForm variant="all" initialService="IT Subcontracting" />
      <CommercialFooter />
    </main>
  );
}
