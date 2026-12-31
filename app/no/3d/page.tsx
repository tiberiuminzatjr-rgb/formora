import type { Metadata } from "next";
import Content from "@/app/3d/ThreeDContent";
import SeoPage from "@/app/components/SeoPage";
import { publicMetadata } from "@/lib/seo";
export const metadata: Metadata = publicMetadata("/3d", "nb");
export default function Page() {
  return <SeoPage page="/3d" language="nb"><Content /></SeoPage>;
}
