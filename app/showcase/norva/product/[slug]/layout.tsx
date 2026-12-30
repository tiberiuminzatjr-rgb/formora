import type { Metadata } from "next";
import { demoMetadata } from "@/lib/seo";
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> {
  const {slug} = await params;
  return demoMetadata("/showcase/norva/product/"+encodeURIComponent(slug),"NORVA product demo");
}
export default function Layout({children}:{children:React.ReactNode}) { return children; }
