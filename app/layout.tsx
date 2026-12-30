import type { Metadata } from "next";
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
  metadataBase: new URL("https://www.formora.ro"),

  title: {
    default: "FORMORA — Dezvoltare software, web și subcontractare IT",
    template: "%s | FORMORA",
  },

  description:
      "Aplicații software, portaluri, dezvoltare web, e-commerce și subcontractare IT pentru firme și agenții din România și Norvegia. FORMORA, Cluj-Napoca.",

  keywords: [
    "FORMORA",
    "web development Cluj",
    "web design Cluj",
    "website redesign Cluj",
    "creare site Cluj",
    "creare site web Cluj-Napoca",
    "3D scanning Cluj",
    "scanare 3D Cluj",
    "3D printing Cluj",
    "printare 3D Cluj",
    "website development Romania",
    "web developer Romania",
    "website design Eastern Europe",
    "pret site prezentare",
    "magazin online Cluj",
  ],

  authors: [{ name: "FORMORA" }],
  creator: "FORMORA",
  publisher: "FORMORA",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "ro_RO",
    alternateLocale: ["en_US", "nb_NO"],
    url: "https://www.formora.ro",
    siteName: "FORMORA",
    title: "FORMORA — Digital ideas. Made real.",
    description:
        "Dezvoltare software, web și subcontractare IT pentru România și Norvegia.",
  },

  twitter: {
    card: "summary_large_image",
    title: "FORMORA — Digital ideas. Made real.",
    description:
        "Software · Web · E-commerce · Subcontractare IT",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};


export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
  return (
      <html
          lang="ro"
          className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
          suppressHydrationWarning
      >
      <body className="min-h-full flex flex-col">
      <LanguageProvider>
        {children}
      </LanguageProvider>
      </body>
      </html>
  );
}
