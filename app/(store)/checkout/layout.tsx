import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Finaliser ma commande",
  description: "Complétez votre commande LuxeStore. Paiement sécurisé par carte bancaire ou Mobile Money (MTN MoMo, Moov).",
  robots: { index: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
