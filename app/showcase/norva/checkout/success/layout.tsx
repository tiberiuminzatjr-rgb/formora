import type { Metadata } from "next";
import { privateMetadata } from "@/lib/seo";
export const metadata: Metadata = {...privateMetadata,alternates:{canonical:"/showcase/norva/checkout/success"}};
export default function Layout({children}:{children:React.ReactNode}) { return children; }
