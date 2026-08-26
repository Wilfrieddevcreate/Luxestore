import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Découvrez comment LuxeStore collecte, utilise et protège vos données personnelles. Conformité RGPD et droits des utilisateurs.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
