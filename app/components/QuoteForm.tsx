"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useLanguage } from "./LanguageProvider";
import { formTranslations, type QuoteService } from "../../lib/form-translations";
import { currencyFor, formatPrice, packages, pricingCopy, redesignCopy, redesignPackages } from "../../lib/pricing";

// Aceste valori rămân în engleză în payload, pentru compatibilitate cu /api/quote.
const services: QuoteService[] = [
  "New Website",
  "Website Redesign",
  "Custom Software",
  "E-commerce",
  "Automation & Integrations",
  "IT Subcontracting",
  "3D Scanning",
  "3D Printing",
  "Scan & Reproduce",
];

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  websiteUrl: string;
  projectDetails: string;
  market: string;
  budget: string;
  timeline: string;
};

const emptyForm: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  websiteUrl: "",
  projectDetails: "",
  market: "",
  budget: "",
  timeline: "",
};

const webServices: QuoteService[] = ["New Website", "Website Redesign", "Custom Software", "E-commerce", "Automation & Integrations", "IT Subcontracting"];
const threeDServices: QuoteService[] = ["3D Scanning", "3D Printing", "Scan & Reproduce"];

// Pricing cards dispatch this event to preselect a service and package in the form.
export const PACKAGE_EVENT = "formora:package";
export type PackageChoice =
    | "start" | "business" | "ecommerce"
    | "refresh" | "complete" | "shopRedesign"
    | "unsure";
export type PackageEventDetail = { service: QuoteService; packageId: PackageChoice };

// Values sent to /api/quote (kept in English, like the services).
const packageApiValues: Record<PackageChoice, string> = {
  start: "Start",
  business: "Business",
  ecommerce: "Online store",
  refresh: "Redesign: Refresh",
  complete: "Redesign: Complete",
  shopRedesign: "Redesign: Online store",
  unsure: "Not sure",
};

type QuoteFormProps = {
  /** "web" on the homepage, "3d" on /3d, "all" shows every service. */
  variant?: "web" | "3d" | "all";
  initialService?: QuoteService | "";
};

export default function QuoteForm({ variant = "web", initialService = "" }: QuoteFormProps) {
  const { language } = useLanguage();
  const tr = formTranslations[language];
  const extra = {
    ro:{market:"Piață / țară (opțional)",budget:"Buget estimat (opțional)",timeline:"Termen dorit (opțional)",budgetHint:"Ex. 3.000 EUR / 15.000 lei",timeHint:"Ex. 4 săptămâni",marketHint:"Ex. România / Norvegia",unsure:"Nu știu încă, recomandă-mi",package:"Ce pachet te interesează? (opțional)",web:"Dezvoltare software & web",region:"România și Norvegia",privacy:"Datele sunt folosite pentru a răspunde solicitării tale. Nu include parole sau informații sensibile.",maxFiles:"Maximum 5 fișiere, 3 MB în total."},
    en:{market:"Market / country (optional)",budget:"Estimated budget (optional)",timeline:"Target timeline (optional)",budgetHint:"e.g. EUR 3,000",timeHint:"e.g. 4 weeks",marketHint:"e.g. Romania / Norway",unsure:"Not sure yet, recommend one",package:"Which package are you interested in? (optional)",web:"Software & web development",region:"Romania and Norway",privacy:"We use your details to respond to your request. Do not include passwords or sensitive information.",maxFiles:"Maximum 5 files, 3 MB combined."},
    nb:{market:"Marked / land (valgfritt)",budget:"Anslått budsjett (valgfritt)",timeline:"Ønsket tidsramme (valgfritt)",budgetHint:"F.eks. 30 000 NOK",timeHint:"F.eks. 4 uker",marketHint:"F.eks. Norge / Romania",unsure:"Usikker, anbefal et alternativ",package:"Hvilken pakke er du interessert i? (valgfritt)",web:"Programvare- og webutvikling",region:"Romania og Norge",privacy:"Vi bruker opplysningene for å svare på forespørselen. Ikke oppgi passord eller sensitiv informasjon.",maxFiles:"Maks 5 filer, totalt 3 MB."},
  }[language];
  const visibleServices =
      variant === "web" ? webServices : variant === "3d" ? threeDServices : services;
  const [selectedService, setSelectedService] = useState<QuoteService | "">(initialService);
  const [formData, setFormData] = useState<FormState>({ ...emptyForm });
  const [selectedPackage, setSelectedPackage] = useState<PackageChoice | "">("");
  const showPackages =
      selectedService === "New Website" ||
      selectedService === "Website Redesign" ||
      selectedService === "E-commerce";

  const showWebsite = selectedService === "Website Redesign";
  const showMarket =
      selectedService === "New Website" ||
      selectedService === "E-commerce" ||
      selectedService === "IT Subcontracting";

  const showBudget =
      !!selectedService && !threeDServices.includes(selectedService);

  const showTimeline = !!selectedService;
  const showFiles = !!selectedService && threeDServices.includes(selectedService);

  const visibleExtraFields = (["market", "budget", "timeline"] as const)
      .filter(field =>
          field === "market" ? showMarket :
          field === "budget" ? showBudget : showTimeline
      );
  const pricing = pricingCopy[language];
  const currency = currencyFor(language);
  const isRedesign = selectedService === "Website Redesign";
  const redesign = redesignCopy[language];
  const packageOptions: { id: PackageChoice; label: string; price?: string; hint?: string }[] = [
    ...(isRedesign
        ? redesignPackages.map((pkg) => ({
          id: pkg.id,
          label: redesign[pkg.id].name,
          price: formatPrice(pkg.price[currency], language),
          hint: redesign[pkg.id].hint,
        }))
        : packages.map((pkg) => ({
          id: pkg.id,
          label: pricing.packages[pkg.id].name,
          price: formatPrice(pkg.price[currency], language),
          hint: pricing.packages[pkg.id].tagline,
        }))),
    { id: "unsure", label: extra.unsure },
  ];
  const filteredPackages = packageOptions.filter(option => {
    if (option.id === "unsure") return true;
    if (selectedService === "New Website")
      return option.id === "start" || option.id === "business";
    if (selectedService === "E-commerce")
      return option.id === "ecommerce";
    return true;
  });

  const activeHint = filteredPackages.find(
      option => option.id === selectedPackage
  )?.hint;

  const detailsHints: Record<QuoteService, Record<"ro" | "en" | "nb", string>> = {
    "New Website": {
      ro: "Descrie afacerea, paginile dorite si obiectivul site-ului.",
      en: "Describe your business, desired pages and website goals.",
      nb: "Beskriv bedriften, ønskede sider og målet med nettsiden."
    },
    "Website Redesign": {
      ro: "Ce doresti sa imbunatatesti la site-ul actual?",
      en: "What would you like to improve on your existing website?",
      nb: "Hva ønsker du å forbedre på dagens nettside?"
    },
    "Custom Software": {
      ro: "Descrie aplicatia, utilizatorii si functionalitatile necesare.",
      en: "Describe the application, users and required features.",
      nb: "Beskriv applikasjonen, brukerne og ønsket funksjonalitet."
    },
    "E-commerce": {
      ro: "Ce produse vinzi? Ce functionalitati si metode de plata doresti?",
      en: "What products do you sell? Which features and payment methods do you need?",
      nb: "Hvilke produkter selger du? Hvilke funksjoner og betalingsmetoder trenger du?"
    },
    "Automation & Integrations": {
      ro: "Ce procese doresti sa automatizezi si ce sisteme folosesti?",
      en: "Which processes should be automated and which systems do you use?",
      nb: "Hvilke prosesser skal automatiseres, og hvilke systemer bruker du?"
    },
    "IT Subcontracting": {
      ro: "Descrie proiectul, tehnologiile, durata si disponibilitatea necesara.",
      en: "Describe the project, technologies, duration and required availability.",
      nb: "Beskriv prosjektet, teknologiene, varigheten og ønsket tilgjengelighet."
    },
    "3D Scanning": {
      ro: "Descrie obiectul, dimensiunile si scopul scanarii.",
      en: "Describe the object, dimensions and purpose of the scan.",
      nb: "Beskriv objektet, dimensjonene og formålet med skanningen."
    },
    "3D Printing": {
      ro: "Descrie piesa, dimensiunile, materialul si cantitatea.",
      en: "Describe the part, dimensions, material and quantity.",
      nb: "Beskriv delen, dimensjonene, materialet og antallet."
    },
    "Scan & Reproduce": {
      ro: "Descrie piesa originala, dimensiunile si utilizarea acesteia.",
      en: "Describe the original part, dimensions and intended use.",
      nb: "Beskriv originaldelen, dimensjonene og bruksområdet."
    }
  };

  // "Choose package" buttons in the pricing section preselect service + package.
  useEffect(() => {
    function onPackage(event: Event) {
      const detail = (event as CustomEvent<PackageEventDetail>).detail;
      if (!detail) return;
      setSelectedService(
          detail.packageId === "ecommerce" && detail.service === "New Website"
              ? "E-commerce"
              : detail.service
      );
      setSelectedPackage(detail.packageId);
      setFiles([]);
      setSuccessMessage("");
      setErrorMessage("");
    }
    window.addEventListener(PACKAGE_EVENT, onPackage);
    return () => window.removeEventListener(PACKAGE_EVENT, onPackage);
  }, []);
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef<TurnstileInstance>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const securityMessage = {
    ro: "Te rugăm să finalizezi verificarea de securitate.",
    en: "Please complete the security verification.",
    nb: "Vennligst fullfør sikkerhetskontrollen.",
  }[language];
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");

    if (!selectedService) {
      setErrorMessage(tr.selectService);
      return;
    }
    if (!formData.name.trim()) {
      setErrorMessage(tr.enterName);
      return;
    }
    if (!formData.email.trim()) {
      setErrorMessage(tr.enterEmail);
      return;
    }

    if (files.length > 5 || files.reduce((total,file)=>total+file.size,0)>3*1024*1024) { setErrorMessage(extra.maxFiles); return; }
    if (isSubmitting) return;

    if (!turnstileToken) {
      setErrorMessage(securityMessage);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = new FormData();
      payload.append("turnstileToken", turnstileToken);
      payload.append("service", selectedService);
      payload.append("name", formData.name);
      payload.append("company", formData.company);
      payload.append("email", formData.email);
      payload.append("phone", formData.phone);
      payload.append(
          "website_url",
          showWebsite ? formData.websiteUrl : ""
      );
      payload.append("project_details", formData.projectDetails);
      payload.append("market", showMarket ? formData.market : "");
      payload.append("budget", showBudget ? formData.budget : "");
      payload.append("timeline", showTimeline ? formData.timeline : "");
      payload.append("language", language);
      payload.append("package", showPackages && selectedPackage && filteredPackages.some(option => option.id === selectedPackage) ? packageApiValues[selectedPackage] : "");
      if (showFiles) files.forEach((file) => payload.append("files", file));

      const response = await fetch("/api/quote", {
        method: "POST",
        body: payload,
      });
      const data = await response.json();
      if (!response.ok || data.success !== true) {
        // Erorile necunoscute venite din backend nu sunt neapărat traduse.
        throw new Error(data.error || tr.error);
      }

      setSuccessMessage(tr.success);
      setSelectedService(initialService);
      setSelectedPackage("");
      setFiles([]);
      setFormData({ ...emptyForm });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : tr.error);
    } finally {
      setTurnstileToken("");
      turnstileRef.current?.reset();
      setIsSubmitting(false);
    }
  }

  const inputClass =
      "w-full rounded-2xl border border-white/10 bg-white/[0.045] px-5 py-4 text-sm text-white outline-none transition placeholder:text-white/60 focus:border-blue-500/60";
  const labelClass = "mb-2 block text-xs uppercase tracking-[0.2em] text-white/60";

  return (
      <section id="contact" className="relative overflow-hidden border-t border-white/10 bg-[#0B0B0D] px-5 py-20 sm:px-6 lg:py-28">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.07] blur-[160px]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.35em] text-blue-400">{tr.eyebrow}</p>
              <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
                {tr.title}
                <br />
                <span className="text-white/65">{tr.subtitle}</span>
              </h2>
              <p className="mt-8 max-w-md text-base leading-7 text-white/65">{tr.intro}</p>
              <div className="mt-12 border-t border-white/10 pt-8">
                <p className="text-xs uppercase tracking-[0.25em] text-white/70">FORMORA</p>
                <p className="mt-3 text-sm leading-6 text-white/65">
                  {variant !== "3d" && (
                      <>
                        {extra.web}
                        <br />
                        {extra.region}
                      </>
                  )}
                  {variant === "3d" && (
                      <>
                        {tr.services["3D Scanning"]}
                        <br />
                        {tr.services["3D Printing"]}
                      </>
                  )}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-[32px] border border-white/10 bg-white/[0.025] p-6 md:p-10">
              <p className="mb-5 text-xs uppercase tracking-[0.3em] text-white/60">{tr.question}</p>
              <div className="flex flex-wrap gap-3">
                {visibleServices.map((service) => (
                    <button
                        key={service}
                        type="button"
                        onClick={() => {
                          if (service !== selectedService) {
                            setSelectedPackage("");
                            setFiles([]);
                            setSuccessMessage("");
                          }
                          setSelectedService(service);
                          if (!threeDServices.includes(service)) setFiles([]);
                          setErrorMessage("");
                        }}
                        aria-pressed={selectedService === service}
                        className={`rounded-full border px-5 py-3 text-sm transition ${
                            selectedService === service
                                ? "border-blue-500 bg-blue-500 text-white"
                                : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/25 hover:text-white"
                        }`}
                    >
                      {tr.services[service]}
                    </button>
                ))}
              </div>

              {showPackages && (
                  <fieldset className="mt-8">
                    <legend className="mb-4 text-xs uppercase tracking-[0.3em] text-white/60">
                      {extra.package}
                    </legend>
                    <div className="flex flex-wrap gap-3">
                      {filteredPackages.map((option) => {
                        const active = selectedPackage === option.id;
                        return (
                            <label
                                key={option.id}
                                className={`cursor-pointer rounded-full border px-5 py-3 text-sm transition focus-within:ring-2 focus-within:ring-blue-500/50 ${
                                    active
                                        ? "border-blue-500 bg-blue-500/15 text-white"
                                        : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/25 hover:text-white"
                                }`}
                            >
                              <input
                                  type="radio"
                                  name="package"
                                  value={option.id}
                                  checked={active}
                                  onChange={() => setSelectedPackage(option.id)}
                                  className="sr-only"
                              />
                              {option.label}
                              {option.price && (
                                  <span className={active ? "ml-2 text-blue-300" : "ml-2 text-white/60"}>· {option.price}</span>
                              )}
                            </label>
                        );
                      })}
                    </div>
                    {activeHint && <p className="mt-3 text-xs text-white/60">{activeHint}</p>}
                  </fieldset>
              )}

              <div className="mt-10 grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="quote-name" className={labelClass}>{tr.name}</label>
                  <input id="quote-name" type="text" name="name" maxLength={160} required value={formData.name} onChange={handleChange}
                         placeholder={tr.namePlaceholder} autoComplete="name" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="quote-company" className={labelClass}>{tr.company}</label>
                  <input id="quote-company" type="text" name="company" maxLength={160} value={formData.company} onChange={handleChange}
                         placeholder={tr.companyPlaceholder} autoComplete="organization" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="quote-email" className={labelClass}>{tr.email}</label>
                  <input id="quote-email" type="email" name="email" maxLength={254} required value={formData.email} onChange={handleChange}
                         placeholder="you@company.com" autoComplete="email" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="quote-phone" className={labelClass}>{tr.phone}</label>
                  <input id="quote-phone" type="tel" name="phone" maxLength={60} value={formData.phone} onChange={handleChange}
                         placeholder={language==="nb"?"+47...":"+40..."} autoComplete="tel" className={inputClass} />
                </div>
              </div>

              {showWebsite && (
                  <div className="mt-5">
                    <label htmlFor="quote-website" className={labelClass}>{tr.website}</label>
                    <input id="quote-website" type="text" name="websiteUrl" maxLength={500} value={formData.websiteUrl}
                           onChange={handleChange} placeholder={tr.websitePlaceholder} className={inputClass} />
                  </div>
              )}

              {showFiles && (
                  <div className="mt-5">
                    <p className={labelClass}>{tr.files}</p>
                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-10 text-center transition hover:border-blue-500/50 hover:bg-blue-500/[0.04]">
                      <span className="text-2xl text-blue-400">+</span>
                      <span className="mt-3 text-sm text-white/70">{tr.upload}</span>
                      <span className="mt-2 text-xs text-white/70">{tr.formats} · {extra.maxFiles}</span>
                      <input type="file" multiple className="hidden" accept=".stl,.step,.stp,.obj,.jpg,.jpeg,.png,.webp,.heic"
                             onChange={(event) => setFiles(Array.from(event.target.files || []))} />
                    </label>
                    {files.length > 0 && (
                        <div className="mt-3 space-y-1">
                          {files.map((file, index) => (
                              <p key={`${file.name}-${index}`} className="text-xs text-white/60">{file.name}</p>
                          ))}
                        </div>
                    )}
                  </div>
              )}

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {visibleExtraFields.map((field)=><div key={field}><label htmlFor={`quote-${field}`} className={labelClass}>{extra[field]}</label><input id={`quote-${field}`} type="text" name={field} maxLength={160} value={formData[field]} onChange={handleChange} placeholder={field==="market"?extra.marketHint:field==="budget"?extra.budgetHint:extra.timeHint} className={inputClass}/></div>)}
              </div>
              <div className="mt-5">
                <label htmlFor="quote-details" className={labelClass}>{tr.details}</label>
                <textarea id="quote-details" rows={6} maxLength={9000} name="projectDetails" value={formData.projectDetails}
                          onChange={handleChange} placeholder={selectedService ? detailsHints[selectedService][language] : tr.detailsPlaceholder}
                          className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.045] px-5 py-4 text-sm text-white outline-none transition placeholder:text-white/60 focus:border-blue-500/60" />
              </div>

              {errorMessage && (
                  <div role="alert" className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/[0.08] px-5 py-4 text-sm text-red-300">
                    {errorMessage}
                  </div>
              )}
              {successMessage && (
                  <div role="status" className="mt-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.08] px-5 py-4 text-sm text-emerald-300">
                    {successMessage}
                  </div>
              )}

              <div className="mt-6">
                {siteKey ? (
                  <Turnstile
                    ref={turnstileRef}
                    siteKey={siteKey}
                    onSuccess={setTurnstileToken}
                    onExpire={() => setTurnstileToken("")}
                    onError={() => setTurnstileToken("")}
                    options={{
                      theme: "dark",
                      size: "flexible",
                      action: "quote",
                      language: language === "nb" ? "nb" : language,
                    }}
                  />
                ) : (
                  <p role="alert" className="text-sm text-red-300">
                    {securityMessage}
                  </p>
                )}
              </div>

              <button type="submit" disabled={isSubmitting || !turnstileToken}
                      className="mt-6 w-full rounded-2xl bg-blue-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-50">
                {isSubmitting ? tr.sending : tr.send}
              </button>
              <p className="mt-4 text-center text-xs text-white/70">{tr.note}</p><p className="mt-2 text-center text-xs leading-5 text-white/50">{extra.privacy}</p>
            </form>
          </div>
        </div>
      </section>
  );
}