import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MaintenanceGuard from "./MaintenanceGuard";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MaintenanceGuard>
      <Navbar />
      <main className="flex-1 pt-16 sm:pt-[72px]">{children}</main>
      <Footer />
    </MaintenanceGuard>
  );
}
