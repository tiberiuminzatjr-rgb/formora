import Content from "@/app/HomeContent";
import SeoPage from "@/app/components/SeoPage";
import { publicMetadata } from "@/lib/seo";
export const metadata = publicMetadata("/", "en");
export default function Page() {
  return <SeoPage page="/" language="en"><Content /></SeoPage>;
}
