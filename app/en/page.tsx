import type { Metadata } from "next";
import Content from "@/app/HomeContent";
import SeoPage from "@/app/components/SeoPage";
import { publicMetadata } from "@/lib/seo";
export const metadata: Metadata = publicMetadata("/", "en");
export default function Page() {
  return <SeoPage page="/" language="en"><Content /></SeoPage>;
}
