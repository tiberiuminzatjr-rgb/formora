"use client";
import Link from "next/link";
import { useSyncExternalStore, type ComponentProps } from "react";
import { isLanguage, localizedHref } from "@/lib/localized-routing";
import type { Language } from "@/lib/translations";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}
function getLanguage(): Language {
  try {
    const saved = localStorage.getItem("formora-language");
    if (isLanguage(saved)) return saved;
  } catch {}
  return "ro";
}

/** Demo copy is English, but its back links return to the last commercial locale. */
export default function PortfolioReturnLink({href,...props}: Omit<ComponentProps<typeof Link>,"href"> & {href:string}) {
  const language = useSyncExternalStore(subscribe,getLanguage,()=>"ro" as Language);
  return <Link href={localizedHref(href,language)} {...props}/>;
}
