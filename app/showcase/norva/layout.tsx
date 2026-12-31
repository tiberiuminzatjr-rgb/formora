import { demoMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = demoMetadata("/showcase/norva", "NORVA e-commerce demo");
import type { ReactNode } from "react";
import CartProvider from "./components/CartProvider";

export default function NorvaLayout({
                                        children,
                                    }: {
    children: ReactNode;
}) {
    return (
        <CartProvider>
            {children}
        </CartProvider>
    );
}