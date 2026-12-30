import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Subcontractare IT · Software development partner",
  description:
    "FORMORA — echipă de dezvoltare software pentru agenții din România și Norvegia. React, Next.js, TypeScript, integrări și proiecte pilot.",
  alternates: { canonical: "/subcontracting" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
