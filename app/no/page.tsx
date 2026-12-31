import type { Metadata } from "next";
import Content from "@/app/HomeContent";
import SeoPage from "@/app/components/SeoPage";
import { publicMetadata } from "@/lib/seo";
export const metadata: Metadata = publicMetadata("/", "nb");
export default function Page() {
  return <SeoPage page="/" language="nb"><Content /></SeoPage>;
}
