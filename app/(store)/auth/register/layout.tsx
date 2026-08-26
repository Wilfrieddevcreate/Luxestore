import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Créer un compte — Rejoignez LuxeStore",
  description: "Inscrivez-vous gratuitement sur LuxeStore pour profiter d'offres exclusives et suivre vos commandes.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
