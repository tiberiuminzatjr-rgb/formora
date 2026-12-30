import Content from "@/app/3d/ThreeDContent";
import SeoPage from "@/app/components/SeoPage";
import { publicMetadata } from "@/lib/seo";
export const metadata = publicMetadata("/3d", "en");
export default function Page() {
  return <SeoPage page="/3d" language="en"><Content /></SeoPage>;
}
