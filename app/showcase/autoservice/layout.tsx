import type { Metadata } from "next";
import { demoMetadata } from "@/lib/seo";
export const metadata: Metadata = demoMetadata("/showcase/autoservice", "Auto service demo");
export default function Layout({children}:{children:React.ReactNode}) { return children; }
