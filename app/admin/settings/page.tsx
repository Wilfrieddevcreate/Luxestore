"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineDownload, HiOutlineExclamation } from "react-icons/hi";
import { showToast } from "@/components/ToastContainer";

export default function AdminSettings() {
  const [maintenance, setMaintenance] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings").then((r) => r.json()).then((data) => {
      setMaintenance(data.maintenanceMode);
      setMessage(data.maintenanceMessage || "");
      setLoading(false);
    });
  }, []);

  async function save() {
    setSaving(true);
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ maintenanceMode: maintenance, maintenanceMessage: message }),
    });
    setSaving(false);
    if (res.ok) showToast("Paramètres enregistrés");
    else showToast("Erreur", "error");
  }

  async function exportCSV() {
    showToast("Préparation de l'export...", "info");
    const res = await fetch("/api/admin/export");
    if (!res.ok) { showToast("Erreur d'export", "error"); return; }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `commandes-luxestore-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Export téléchargé !");
  }

  if (loading) {
    return <div className="space-y-4"><div className="skeleton h-8 w-48 rounded-xl" /><div className="skeleton h-40 rounded-2xl" /></div>;
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <p className="text-text-secondary text-sm">Configuration générale du site</p>
      </div>

      {/* Maintenance mode */}
      <div className="bg-bg-card border border-border rounded-2xl p-5 sm:p-6">
        <div className="flex items-start gap-4 mb-5">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${maintenance ? "bg-warning-subtle text-warning" : "bg-bg-elevated text-text-muted"}`}>
            <HiOutlineExclamation className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-sm sm:text-base">Mode maintenance</h3>
            <p className="text-xs text-text-muted mt-0.5">Affiche une page de maintenance aux visiteurs. Les admins peuvent toujours accéder au site.</p>
          </div>
          <button
            onClick={() => setMaintenance(!maintenance)}
            className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${maintenance ? "bg-warning" : "bg-bg-elevated"}`}
          >
            <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${maintenance ? "left-6" : "left-1"}`} />
          </button>
        </div>

        {maintenance && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
            <label className="block text-xs font-medium mb-2 text-text-secondary">Message affiché</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 resize-y min-h-[80px]"
              placeholder="Le site est en maintenance..."
            />
          </motion.div>
        )}

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={save}
          disabled={saving}
          className="mt-4 bg-accent hover:bg-accent-hover text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-60"
        >
          {saving ? "Enregistrement..." : "Enregistrer"}
        </motion.button>
      </div>

      {/* Export */}
      <div className="bg-bg-card border border-border rounded-2xl p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-bg-elevated flex items-center justify-center shrink-0">
            <HiOutlineDownload className="w-5 h-5 text-text-muted" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-sm sm:text-base">Exporter les commandes</h3>
            <p className="text-xs text-text-muted mt-0.5">Téléchargez un fichier CSV avec toutes les commandes, clients et produits.</p>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={exportCSV}
              className="mt-3 flex items-center gap-2 bg-bg-elevated hover:bg-accent hover:text-white px-4 py-2 rounded-lg text-xs font-semibold transition-all"
            >
              <HiOutlineDownload className="w-3.5 h-3.5" />
              Télécharger le CSV
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
