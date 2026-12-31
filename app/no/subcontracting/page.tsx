import type { Metadata } from "next";
import Content from "@/app/subcontracting/SubcontractingContent";
import SeoPage from "@/app/components/SeoPage";
import { publicMetadata } from "@/lib/seo";
export const metadata: Metadata = publicMetadata("/subcontracting", "nb");
export default function Page() {
  return <SeoPage page="/subcontracting" language="nb"><Content /></SeoPage>;
}
