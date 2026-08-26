"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlinePhone } from "react-icons/hi";
import { showToast } from "@/components/ToastContainer";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      showToast("Veuillez remplir tous les champs", "error");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    if (res.ok) {
      showToast("Message envoyé avec succès !");
      setForm({ name: "", email: "", message: "" });
    } else {
      showToast("Erreur lors de l'envoi", "error");
    }
  }

  const inputClass = "w-full px-4 py-3.5 rounded-xl border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all placeholder:text-text-muted";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12 sm:mb-16">
        <span className="text-xs font-semibold tracking-widest text-accent uppercase mb-3 block">Contact</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          Parlons ensemble
        </h1>
        <p className="text-text-secondary max-w-lg mx-auto">
          Une question, un conseil ? Notre équipe est là pour vous aider.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
        {/* Info */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2 space-y-6">
          {[
            { icon: HiOutlineMail, label: "Email", value: "contact@luxestore.com" },
            { icon: HiOutlinePhone, label: "Téléphone", value: "+33 1 23 45 67 89" },
            { icon: HiOutlineLocationMarker, label: "Adresse", value: "12 rue du Commerce, 75015 Paris" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-accent-subtle flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-0.5">{label}</p>
                <p className="text-sm font-medium">{value}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="lg:col-span-3 bg-bg-card border border-border rounded-2xl p-5 sm:p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-2 text-text-secondary">Nom</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} placeholder="Jean Dupont" required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-2 text-text-secondary">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} placeholder="jean@email.com" required />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium mb-2 text-text-secondary">Message</label>
            <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} min-h-[140px] resize-y`} placeholder="Votre message..." required />
          </div>
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-text-primary text-text-inverse py-3.5 rounded-xl font-semibold text-sm relative overflow-hidden group active:scale-[0.98]"
          >
            <span className="relative z-10">Envoyer le message</span>
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
}
