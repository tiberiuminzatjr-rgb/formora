import Content from "@/app/subcontracting/SubcontractingContent";
import SeoPage from "@/app/components/SeoPage";
import { publicMetadata } from "@/lib/seo";
export const metadata = publicMetadata("/subcontracting", "ro");
export default function Page() {
  return <SeoPage page="/subcontracting" language="ro"><Content /></SeoPage>;
}
