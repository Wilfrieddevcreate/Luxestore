import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: "Consultez les conditions générales de vente de LuxeStore : commande, paiement, livraison, retour, garantie et droit applicable.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
