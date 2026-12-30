import type { Metadata } from "next";
import { headers } from "next/headers";
import { isLanguage } from "@/lib/localized-routing";
import { SITE_URL } from "@/lib/seo";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "./components/LanguageProvider";

const geistSans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900", display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900", display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "FORMORA", template: "%s | FORMORA" },
  authors: [{ name: "FORMORA" }],
  creator: "FORMORA",
  publisher: "FORMORA",
  icons: { icon: "/icon.png", shortcut: "/icon.png", apple: "/icon.png" },
};

export default async function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
  const header = (await headers()).get("x-formora-language");
  const language = isLanguage(header) ? header : "ro";
  return (
      <html
          lang={language}
          className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
          suppressHydrationWarning
      >
      <body className="min-h-full flex flex-col">
      <LanguageProvider initialLanguage={language}>
        {children}
      </LanguageProvider>
      </body>
      </html>
  );
}
