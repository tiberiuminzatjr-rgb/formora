import type { Metadata } from "next";
import type { Language } from "./translations";
import { locales, localizedPath, type PublicPage } from "./localized-routing";

// Existing canonical host, retained to avoid an unintended domain migration.
export const SITE_URL = "https://www.formora.ro";
const copy: Record<PublicPage, Record<Language, {title:string;description:string; service:string}>> = {
  "/": {
    ro: {title:"Dezvoltare software, web și subcontractare IT",description:"Aplicații software, portaluri, dezvoltare web, e-commerce și subcontractare IT pentru firme și agenții din România și Norvegia. FORMORA, Cluj-Napoca.",service:"Dezvoltare software și web"},
    en: {title:"Software & web development, IT subcontracting",description:"FORMORA develops web applications, custom software, e-commerce and integrations for companies and agencies in Romania and Norway, from Cluj-Napoca.",service:"Software and web development"},
    nb: {title:"Programvareutvikling, web og IT-underleverandør",description:"FORMORA utvikler webapplikasjoner, nettbutikker, skreddersydd programvare og integrasjoner for bedrifter og byråer i Norge og Romania.",service:"Programvare- og webutvikling"},
  },
  "/subcontracting": {
    ro: {title:"Subcontractare IT pentru agenții și firme",description:"Echipă de dezvoltare software pentru agenții din România și Norvegia. React, Next.js, TypeScript, integrări și proiecte pilot.",service:"Subcontractare IT"},
    en: {title:"IT subcontracting & software development partner",description:"A software development team for agencies and companies in Romania and Norway. React, Next.js, TypeScript, integrations and pilot projects.",service:"IT subcontracting"},
    nb: {title:"IT-underleverandør og utviklingspartner",description:"Utviklingspartner for norske og rumenske byråer og bedrifter. React, Next.js, TypeScript, integrasjoner og pilotprosjekter.",service:"IT-underleverandør"},
  },
  "/3d": {
    ro: {title:"Scanare și printare 3D în Cluj-Napoca",description:"Scanare 3D, modelare și printare 3D în Cluj-Napoca: piese de schimb, prototipuri și obiecte personalizate.",service:"Scanare, modelare și printare 3D"},
    en: {title:"3D scanning & 3D printing in Cluj-Napoca",description:"3D scanning, modelling and printing in Cluj-Napoca for replacement parts, prototypes and custom objects.",service:"3D scanning, modelling and printing"},
    nb: {title:"3D-skanning og 3D-printing i Cluj-Napoca",description:"3D-skanning, modellering og 3D-printing i Cluj-Napoca for reservedeler, prototyper og spesialtilpassede objekter.",service:"3D-skanning, modellering og printing"},
  },
};
const ogLocale = {ro:"ro_RO",en:"en_GB",nb:"nb_NO"} as const;
const shareImage = {url:"/portfolio/formora-desktop.png",width:1440,height:1000,alt:"FORMORA — website"};
export function absolutePage(page: PublicPage, language: Language): string {
  const path = localizedPath(page, language);
  return path === "/" ? SITE_URL : SITE_URL + path;
}
export function languageAlternates(page: PublicPage) {
  return {ro:absolutePage(page,"ro"),en:absolutePage(page,"en"),nb:absolutePage(page,"nb"),"x-default":absolutePage(page,"ro")};
}
export function publicMetadata(page: PublicPage, language: Language): Metadata {
  const {title,description} = copy[page][language];
  const url = absolutePage(page,language);
  return {
    title: {absolute:`${title} | FORMORA`}, description,
    alternates:{canonical:url,languages:languageAlternates(page)},
    robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},
    openGraph:{type:"website",siteName:"FORMORA",title:`${title} | FORMORA`,description,url,
      locale:ogLocale[language],alternateLocale:locales.filter(l=>l!==language).map(l=>ogLocale[l]),images:[shareImage]},
    twitter:{card:"summary_large_image",title:`${title} | FORMORA`,description,images:[shareImage.url]},
  };
}
export const privateMetadata: Metadata = {
  robots:{index:false,follow:false,googleBot:{index:false,follow:false}},
};
export function demoMetadata(path:string, title:string):Metadata {
  const description = `${title} — FORMORA portfolio website demonstration.`;
  return {title,description,alternates:{canonical:path},robots:{index:false,follow:true},
    openGraph:{type:"website",siteName:"FORMORA",title:`${title} | FORMORA`,description,url:path,locale:"en_GB",images:[shareImage]},
    twitter:{card:"summary_large_image",title,description,images:[shareImage.url]}};
}
export function structuredData(page:PublicPage, language:Language) {
  const { title,description,service } = copy[page][language];
  const url = absolutePage(page,language);
  const organizationId = SITE_URL+"/#organization";
  const websiteId = SITE_URL+"/#website";
  return {
    "@context":"https://schema.org",
    "@graph":[
      {"@type":"Organization","@id":organizationId,name:"FORMORA",url:SITE_URL,logo:SITE_URL+"/icon.png"},
      {"@type":"WebSite","@id":websiteId,name:"FORMORA",url:SITE_URL,inLanguage:["ro","en","nb"],publisher:{"@id":organizationId}},
      {"@type":"WebPage","@id":url+"#webpage",url,name:title,description,inLanguage:language,isPartOf:{"@id":websiteId},about:{"@id":url+"#service"}},
      {"@type":"Service","@id":url+"#service",name:service,description,provider:{"@id":organizationId},url,
        areaServed:page==="/3d"?{"@type":"City",name:"Cluj-Napoca"}:[{"@type":"Country",name:"Romania"},{"@type":"Country",name:"Norway"}]},
    ],
  };
}
