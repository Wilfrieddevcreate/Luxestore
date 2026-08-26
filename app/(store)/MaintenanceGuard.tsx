"use client";

import { useEffect, useState } from "react";
import { HiOutlineWrenchScrewdriver } from "react-icons/hi2";
import Logo from "@/components/Logo";

export default function MaintenanceGuard({ children }: { children: React.ReactNode }) {
  const [maintenance, setMaintenance] = useState(false);
  const [message, setMessage] = useState("");
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((data) => {
        setMaintenance(data.maintenanceMode === true);
        setMessage(data.maintenanceMessage || "");
      })
      .catch(() => {})
      .finally(() => setChecked(true));
  }, []);

  if (!checked) return null;

  if (maintenance) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <Logo size={48} className="mx-auto mb-6" />
          <div className="w-16 h-16 rounded-2xl bg-warning-subtle flex items-center justify-center mx-auto mb-6">
            <HiOutlineWrenchScrewdriver className="w-8 h-8 text-warning" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-3">Site en maintenance</h1>
          <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
            {message || "Nous effectuons des améliorations. Le site sera de retour très bientôt !"}
          </p>
          <p className="text-text-muted text-xs mt-8">LuxeStore — Nous revenons vite</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
