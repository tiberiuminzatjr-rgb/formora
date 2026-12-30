// Pachetele FORMORA.
// RO = RON, EN = EUR, NO = NOK. Prețurile NOK sunt propuneri comerciale fixe, nu conversii valutare live.
// Modifică prețurile doar aici: secțiunea de pe site se actualizează automat.

import type { QuoteService } from "./form-translations";

export type PricingCurrency = "RON" | "EUR" | "NOK";
export function currencyFor(language: "ro" | "en" | "nb"): PricingCurrency {
    return language === "ro" ? "RON" : language === "nb" ? "NOK" : "EUR";
}

export type PricingPackage = {
    id: "start" | "business" | "ecommerce";
    service: QuoteService;
    popular?: boolean;
    price: Record<PricingCurrency, number>;
};

export const packages: PricingPackage[] = [
    { id: "start", service: "New Website", price: { RON: 1290, EUR: 350, NOK: 4200 } },
    { id: "business", service: "New Website", popular: true, price: { RON: 2490, EUR: 750, NOK: 9000 } },
    { id: "ecommerce", service: "New Website", price: { RON: 4490, EUR: 1290, NOK: 15500 } },
];

// Pachete pentru modernizarea unui site existent (apar în formular la „Modernizare site web”).
export type RedesignPackage = {
    id: "refresh" | "complete" | "shopRedesign";
    price: Record<PricingCurrency, number>;
};

export const redesignPackages: RedesignPackage[] = [
    { id: "refresh", price: { RON: 1490, EUR: 450, NOK: 5400 } },
    { id: "complete", price: { RON: 2290, EUR: 690, NOK: 8300 } },
    { id: "shopRedesign", price: { RON: 3990, EUR: 1150, NOK: 13800 } },
];

export const redesignCopy = {
    ro: {
        refresh: { name: "Refresh", hint: "Design nou, aceeași structură, până la 5 pagini" },
        complete: { name: "Redesign complet", hint: "Structură și texte noi, SEO, până la 8 pagini" },
        shopRedesign: { name: "Redesign magazin online", hint: "Magazin nou cu produsele tale mutate" },
    },
    en: {
        refresh: { name: "Refresh", hint: "New design, same structure, up to 5 pages" },
        complete: { name: "Complete redesign", hint: "New structure and copy, SEO, up to 8 pages" },
        shopRedesign: { name: "Online store redesign", hint: "New store with your products migrated" },
    },
    nb: { refresh: { name: "Refresh", hint: "Nytt design, samme struktur, opptil 5 sider" }, complete: { name: "Full redesign", hint: "Ny struktur og tekst, SEO, opptil 8 sider" }, shopRedesign: { name: "Redesign av nettbutikk", hint: "Ny nettbutikk med produktene dine flyttet" } },
} as const;

export const carePlan = { RON: 149, EUR: 39, NOK: 470 };

export const addOns = {
    redesign: { RON: 1490, EUR: 450, NOK: 5400 },
    extraPage: { RON: 290, EUR: 90, NOK: 1080 },
    extraLanguage: { RON: 590, EUR: 190, NOK: 2280 },
};

export function formatPrice(value: number, language: "ro" | "en" | "nb") {
    return language === "ro"
        ? `${value.toLocaleString("ro-RO")} lei`
        : language === "nb"
            ? `${value.toLocaleString("nb-NO")} NOK`
            : `€${value.toLocaleString("en-US")}`;
}

export const pricingCopy = {
    ro: {
        eyebrow: "PACHETE ȘI PREȚURI",
        title: "Prețuri clare.",
        subtitle: "Fără surprize.",
        intro:
            "Preț fix, stabilit înainte de start. Lucrăm cu firme din România și din străinătate. Pentru clienții internaționali, prețurile sunt în euro.",
        from: "de la",
        popular: "Pachet recomandat",
        choose: "Alege pachetul",
        delivery: "Livrare",
        packages: {
            start: {
                name: "Start",
                tagline: "O pagină care aduce clienți",
                bestFor: "Pentru: freelanceri, meseriași, evenimente, lansări de produs",
                delivery: "2–3 zile",
                features: [
                    "Landing page cu design personalizat (nu șablon)",
                    "Optimizat pentru telefon, tabletă și desktop",
                    "Formular de contact + buton WhatsApp / apel",
                    "SEO de bază: titluri, descrieri, sitemap",
                    "Profil Google Business configurat",
                    "Google Analytics instalat",
                    "2 runde de modificări",
                    "1 lună suport gratuit după lansare",
                ],
            },
            business: {
                name: "Business",
                tagline: "Site complet de prezentare",
                bestFor: "Pentru: clinici, service-uri, restaurante, firme de construcții",
                delivery: "5–7 zile",
                features: [
                    "Tot ce include Start, plus:",
                    "Până la 6 pagini (Acasă, Servicii, Despre, Galerie, Contact…)",
                    "Ajutor la scrierea textelor",
                    "Formular de cerere ofertă sau programare",
                    "SEO on-page complet și viteză optimizată (în funcție de proiect)",
                    "Domeniu .ro sau .com inclus primul an",
                    "Pagini GDPR: politică de confidențialitate și cookie-uri",
                    "3 luni suport gratuit după lansare",
                ],
            },
            ecommerce: {
                name: "Magazin online",
                tagline: "Vinde online, 24/7",
                bestFor: "Pentru: magazine locale, producători, branduri noi",
                delivery: "1-2 săptămâni",
                features: [
                    "Tot ce include Business, plus:",
                    "Catalog de produse cu categorii și filtre",
                    "Coș de cumpărături și plată cu cardul (Stripe)",
                    "Panou de administrare: produse, stoc, comenzi",
                    "Email automat de confirmare a comenzii",
                    "Până la 30 de produse adăugate de noi",
                    "Pagini legale: termeni, retur, ANPC",
                    "Instruire: cum îți administrezi singur magazinul",
                ],
            },
        },
        care: {
            title: "Mentenanță",
            price: "/ lună",
            text: "Găzduire, certificat SSL, backup, actualizări de securitate, monitorizare și până la 1 oră de modificări pe lună. Opțional, fără contract pe termen lung.",
        },
        addOnsTitle: "Extra",
        addOns: {
            redesign: "Redesign pentru un site existent",
            extraPage: "Pagină suplimentară",
            extraLanguage: "Versiune într-o limbă în plus",
        },
        note: "Ai nevoie de altceva (aplicație web, portal pentru clienți, integrare)? Cere o ofertă personalizată.",
        custom: "Cere ofertă personalizată",
    },
    en: {
        eyebrow: "PACKAGES & PRICING",
        title: "Clear pricing.",
        subtitle: "No surprises.",
        intro:
            "Fixed price agreed before we start. We work with businesses in Romania and abroad, fully remote, in English.",
        from: "from",
        popular: "Recommended package",
        choose: "Choose package",
        delivery: "Delivery",
        packages: {
            start: {
                name: "Start",
                tagline: "One page that brings in clients",
                bestFor: "For: freelancers, tradespeople, events, product launches",
                delivery: "2-3 days",
                features: [
                    "Custom-designed landing page (no templates)",
                    "Optimised for phone, tablet and desktop",
                    "Contact form + WhatsApp / call button",
                    "Basic SEO: titles, descriptions, sitemap",
                    "Google Business Profile setup",
                    "Google Analytics installed",
                    "2 rounds of revisions",
                    "1 month of free support after launch",
                ],
            },
            business: {
                name: "Business",
                tagline: "Complete business website",
                bestFor: "For: clinics, workshops, restaurants, construction companies",
                delivery: "5–7 days",
                features: [
                    "Everything in Start, plus:",
                    "Up to 6 pages (Home, Services, About, Gallery, Contact…)",
                    "Help writing your website copy",
                    "Quote request or booking form",
                    "Full on-page SEO and optimised speed (depending on the project)",
                    "Domain (.com or local) included for the first year",
                    "GDPR pages: privacy and cookie policy",
                    "3 months of free support after launch",
                ],
            },
            ecommerce: {
                name: "Online store",
                tagline: "Sell online, 24/7",
                bestFor: "For: local shops, makers, new brands",
                delivery: "1-2 weeks",
                features: [
                    "Everything in Business, plus:",
                    "Product catalogue with categories and filters",
                    "Shopping cart and card payments (Stripe)",
                    "Admin panel: products, stock, orders",
                    "Automatic order confirmation emails",
                    "Up to 30 products added for you",
                    "Legal pages: terms, returns, consumer info",
                    "Training: how to manage your store yourself",
                ],
            },
        },
        care: {
            title: "Care plan",
            price: "/ month",
            text: "Hosting, SSL certificate, backups, security updates, monitoring and up to 1 hour of edits per month. Optional, no long-term contract.",
        },
        addOnsTitle: "Add-ons",
        addOns: {
            redesign: "Redesign of an existing website",
            extraPage: "Extra page",
            extraLanguage: "Additional language version",
        },
        note: "Need something else (web app, client portal, integrations)? Ask for a custom quote.",
        custom: "Request a custom quote",
    },
    nb: {
      eyebrow:"NETTSIDEPAKKER",title:"Tydelige priser.",subtitle:"Avtalt på forhånd.",intro:"Fastpris avtales før oppstart. Prisene vises i norske kroner (NOK).",from:"fra",popular:"Anbefalt pakke",choose:"Velg pakke",delivery:"Levering",
      packages:{
        start:{name:"Start",tagline:"En tydelig landingsside",bestFor:"For frilansere, håndverkere og produktlanseringer",delivery:"2–3 dager",features:["Tilpasset landingsside","Responsivt design","Kontaktskjema og kontaktknapp","Grunnleggende SEO","Google Business Profile","Google Analytics","2 tilbakemeldingsrunder","1 måned støtte etter lansering"]},
        business:{name:"Business",tagline:"Komplett bedriftsnettsted",bestFor:"For klinikker, verksteder, restauranter og byggfirmaer",delivery:"5–7 dager",features:["Alt i Start, pluss:","Opptil 6 sider","Hjelp med tekst","Tilbuds- eller bestillingsskjema","On-page SEO og hastighetsoptimalisering","Domene inkludert første år","Personvern- og informasjonskapselsider","3 måneders støtte etter lansering"]},
        ecommerce:{name:"Nettbutikk",tagline:"Selg på nett",bestFor:"For butikker, produsenter og nye merkevarer",delivery:"1–2 uker",features:["Alt i Business, pluss:","Produktkatalog med kategorier og filtre","Handlekurv og kortbetaling (Stripe)","Administrasjon av produkter, lager og ordre","Automatiske ordrebekreftelser","Opptil 30 produkter lagt inn","Vilkår, retur og forbrukerinformasjon","Opplæring i administrasjon av butikken"]}
      },
      care:{title:"Vedlikeholdsavtale",price:"/ måned",text:"Hosting, SSL, sikkerhetskopi, oppdateringer, overvåking og opptil én time endringer per måned. Valgfritt."},
      addOnsTitle:"Tillegg",addOns:{redesign:"Redesign av eksisterende nettside",extraPage:"Ekstra side",extraLanguage:"Ekstra språk"},note:"Trenger du en webapp, kundeportal eller integrasjoner? Be om et tilpasset tilbud.",custom:"Be om tilpasset tilbud"
    },
} as const;