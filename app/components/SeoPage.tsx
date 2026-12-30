import type { ReactNode } from "react";
import type { Language } from "@/lib/translations";
import type { PublicPage } from "@/lib/localized-routing";
import { structuredData } from "@/lib/seo";

export default function SeoPage({page,language,children}:{page:PublicPage;language:Language;children:ReactNode}) {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData(page,language)).replace(/</g,"\\u003c")}} />
    {children}
  </>;
}
