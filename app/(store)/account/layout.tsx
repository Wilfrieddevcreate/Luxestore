import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mon compte — Mes commandes et favoris",
  description: "Gérez votre compte LuxeStore : consultez vos commandes, vos favoris et vos informations personnelles.",
  robots: { index: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
