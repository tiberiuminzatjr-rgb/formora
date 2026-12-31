import type { Metadata } from "next";
import { demoMetadata } from "@/lib/seo";
export const metadata: Metadata = demoMetadata("/showcase/noir", "NOIR restaurant demo");
export default function Layout({children}:{children:React.ReactNode}) { return children; }
