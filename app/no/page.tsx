import Content from "@/app/HomeContent";
import SeoPage from "@/app/components/SeoPage";
import { publicMetadata } from "@/lib/seo";
export const metadata = publicMetadata("/", "nb");
export default function Page() {
  return <SeoPage page="/" language="nb"><Content /></SeoPage>;
}
