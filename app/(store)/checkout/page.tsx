"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { HiOutlineLockClosed, HiOutlineTag, HiOutlineCheck, HiOutlineX, HiOutlineCreditCard, HiOutlineDeviceMobile } from "react-icons/hi";
import { useCart } from "@/hooks/useCart";
import { showToast } from "@/components/ToastContainer";
import { formatPrice } from "@/lib/utils";

type PaymentMethod = "stripe" | "kkiapay" | "demo";

export default function CheckoutPage() {
  const { items, total, clearCart, count } = useCart();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", zip: "" });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("demo");

  const [promoInput, setPromoInput] = useState("");
  const [promoLoading, setPromoLoading] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);

  useEffect(() => { setMounted(true); }, []);

  function update(field: string, value: string) {
    setForm((p) => ({ ...p, [field]: value }));
  }

  const discount = appliedPromo ? appliedPromo.discount : 0;
  const discountAmount = total * (discount / 100);
  const finalTotal = total - discountAmount;
  // Convert EUR to XOF approximation for Kkiapay (1 EUR ≈ 656 XOF)
  const finalTotalXOF = Math.round(finalTotal * 656);

  async function applyPromo() {
    if (!promoInput.trim()) return;
    setPromoLoading(true);
    const res = await fetch("/api/promo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: promoInput }),
    });
    const data = await res.json();
    setPromoLoading(false);
    if (data.valid) {
      setAppliedPromo({ code: data.code, discount: data.discount });
      showToast(`Code ${data.code} appliqué : -${data.discount}%`);
    } else {
      showToast("Code invalide ou expiré", "error");
    }
  }

  function removePromo() {
    setAppliedPromo(null);
    setPromoInput("");
  }

  function validateForm(): boolean {
    if (!form.name || !form.email || !form.address || !form.city || !form.zip) {
      showToast("Veuillez remplir tous les champs", "error");
      return false;
    }
    return true;
  }

  const cartPayload = items.map((i) => ({
    productId: i.id, name: i.name, price: i.price, quantity: i.quantity, image: i.image,
  }));

  // ── Stripe payment ──
  async function payWithStripe() {
    if (!validateForm()) return;
    setLoading(true);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cartPayload, address: form.address, city: form.city, zip: form.zip,
        promoCode: appliedPromo?.code || null,
      }),
    });
    let data;
    try { data = await res.json(); } catch { setLoading(false); showToast("Erreur serveur", "error"); return; }
    setLoading(false);
    if (!res.ok) { showToast(data.error || "Erreur", "error"); return; }
    if (data.url) {
      // Stripe: don't clear cart yet — cart will be cleared on success page after confirmation
      // Store cart in sessionStorage as backup in case user returns
      sessionStorage.setItem("luxe-checkout-pending", "stripe");
      window.location.href = data.url;
    } else {
      // Demo mode: order already created
      clearCart();
      showToast("Commande confirmée !");
      router.push(`/checkout/success?orderId=${data.orderId}`);
    }
  }

  // ── Kkiapay payment (Mobile Money) ──
  async function payWithKkiapay() {
    if (!validateForm()) return;
    setLoading(true);

    try {
      const { openKkiapayWidget, addSuccessListener, removeKkiapayListener } = await import("kkiapay");

      const kkiapayKey = process.env.NEXT_PUBLIC_KKIAPAY_PUBLIC_KEY || "";
      const isConfigured = kkiapayKey && !kkiapayKey.includes("PLACEHOLDER");

      if (!isConfigured) {
        // Demo mode
        showToast("Kkiapay en mode démo — commande simulée", "info");
        const res = await fetch("/api/checkout/kkiapay", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            transactionId: `demo_${Date.now()}`,
            items: cartPayload, address: form.address, city: form.city, zip: form.zip,
            promoCode: appliedPromo?.code || null, total: finalTotal,
          }),
        });
        const data = await res.json();
        setLoading(false);
        if (data.success) { clearCart(); showToast("Commande confirmée !"); router.push(`/checkout/success?orderId=${data.orderId}`); }
        else { showToast(data.error || "Erreur", "error"); }
        return;
      }

      // Real Kkiapay
      const isSandbox = process.env.NEXT_PUBLIC_KKIAPAY_SANDBOX !== "false";
      openKkiapayWidget({
        amount: finalTotalXOF,
        key: kkiapayKey,
        sandbox: isSandbox,
        name: form.name,
        email: form.email,
        theme: "#4f46e5",
      });

      addSuccessListener(async (data) => {
        removeKkiapayListener("success");
        const res = await fetch("/api/checkout/kkiapay", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            transactionId: data.transactionId,
            items: cartPayload, address: form.address, city: form.city, zip: form.zip,
            promoCode: appliedPromo?.code || null, total: finalTotal,
          }),
        });
        const result = await res.json();
        setLoading(false);
        if (result.success) { clearCart(); showToast("Paiement MoMo confirmé !"); router.push(`/checkout/success?orderId=${result.orderId}`); }
        else { showToast("Erreur de confirmation", "error"); }
      });
    } catch (err) {
      console.error("Kkiapay error:", err);
      setLoading(false);
      showToast("Erreur de paiement", "error");
    }
  }

  // ── Demo payment ──
  async function payDemo() {
    if (!validateForm()) return;
    setLoading(true);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cartPayload, address: form.address, city: form.city, zip: form.zip,
        promoCode: appliedPromo?.code || null,
      }),
    });
    let data;
    try { data = await res.json(); } catch { setLoading(false); showToast("Erreur serveur", "error"); return; }
    setLoading(false);
    if (!res.ok) { showToast(data.error || "Erreur", "error"); return; }
    clearCart();
    showToast("Commande confirmée !");
    router.push("/checkout/success");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (paymentMethod === "stripe") await payWithStripe();
    else if (paymentMethod === "kkiapay") await payWithKkiapay();
    else await payDemo();
  }

  useEffect(() => {
    if (mounted && count === 0) router.push("/cart");
  }, [mounted, count, router]);

  if (!mounted) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="skeleton h-10 w-48 rounded-xl mb-8" />
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-4"><div className="skeleton h-48 rounded-2xl" /><div className="skeleton h-48 rounded-2xl" /></div>
          <div className="lg:col-span-2"><div className="skeleton h-64 rounded-2xl" /></div>
        </div>
      </div>
    );
  }

  if (count === 0) return null;

  const inputClass = "w-full px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all placeholder:text-text-muted";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 sm:mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Checkout</h1>
        <p className="text-text-secondary text-sm mt-1">Finalisez votre commande</p>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-6 lg:gap-12">
        <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit} className="lg:col-span-3 space-y-4 sm:space-y-5">
          {/* Step 1 — Personal info */}
          <div className="bg-bg-card border border-border rounded-xl sm:rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent-subtle flex items-center justify-center text-accent text-xs sm:text-sm font-bold">1</div>
              <h2 className="font-semibold text-sm sm:text-base">Informations</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-[11px] sm:text-xs font-medium mb-1.5 text-text-secondary">Nom complet</label>
                <input type="text" value={form.name} onChange={(e) => update("name", e.target.value)} className={inputClass} placeholder="Jean Dupont" />
              </div>
              <div>
                <label className="block text-[11px] sm:text-xs font-medium mb-1.5 text-text-secondary">Email</label>
                <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputClass} placeholder="jean@email.com" />
              </div>
            </div>
          </div>

          {/* Step 2 — Shipping */}
          <div className="bg-bg-card border border-border rounded-xl sm:rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent-subtle flex items-center justify-center text-accent text-xs sm:text-sm font-bold">2</div>
              <h2 className="font-semibold text-sm sm:text-base">Adresse de livraison</h2>
            </div>
            <div>
              <label className="block text-[11px] sm:text-xs font-medium mb-1.5 text-text-secondary">Adresse</label>
              <input type="text" value={form.address} onChange={(e) => update("address", e.target.value)} className={inputClass} placeholder="123 rue de la Paix" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-[11px] sm:text-xs font-medium mb-1.5 text-text-secondary">Ville</label>
                <input type="text" value={form.city} onChange={(e) => update("city", e.target.value)} className={inputClass} placeholder="Cotonou" />
              </div>
              <div>
                <label className="block text-[11px] sm:text-xs font-medium mb-1.5 text-text-secondary">Code postal</label>
                <input type="text" value={form.zip} onChange={(e) => update("zip", e.target.value)} className={inputClass} placeholder="00000" />
              </div>
            </div>
          </div>

          {/* Step 3 — Promo code */}
          <div className="bg-bg-card border border-border rounded-xl sm:rounded-2xl p-4 sm:p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent-subtle flex items-center justify-center text-accent text-xs sm:text-sm font-bold">3</div>
              <h2 className="font-semibold text-sm sm:text-base">Code promo</h2>
            </div>
            <AnimatePresence mode="wait">
              {appliedPromo ? (
                <motion.div key="applied" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="flex items-center justify-between bg-success-subtle rounded-xl px-4 py-3">
                  <div className="flex items-center gap-3">
                    <HiOutlineCheck className="w-5 h-5 text-success" />
                    <div>
                      <span className="text-sm font-semibold text-success">{appliedPromo.code}</span>
                      <span className="text-xs text-text-secondary ml-2">-{appliedPromo.discount}%</span>
                    </div>
                  </div>
                  <button type="button" onClick={removePromo} className="p-1.5 rounded-lg hover:bg-bg-elevated transition-colors">
                    <HiOutlineX className="w-4 h-4 text-text-muted" />
                  </button>
                </motion.div>
              ) : (
                <motion.div key="input" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="flex gap-2">
                  <div className="relative flex-1">
                    <HiOutlineTag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input type="text" value={promoInput} onChange={(e) => setPromoInput(e.target.value.toUpperCase())} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), applyPromo())} className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all placeholder:text-text-muted font-mono uppercase" placeholder="Ex: LUXE20" />
                  </div>
                  <motion.button whileTap={{ scale: 0.95 }} type="button" onClick={applyPromo} disabled={promoLoading || !promoInput.trim()} className="px-5 py-3 bg-bg-elevated hover:bg-accent hover:text-white rounded-xl text-sm font-semibold transition-all disabled:opacity-40 shrink-0 active:scale-95">
                    {promoLoading ? <div className="w-4 h-4 border-2 border-text-muted/30 border-t-text-muted rounded-full animate-spin" /> : "Appliquer"}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Step 4 — Payment method */}
          <div className="bg-bg-card border border-border rounded-xl sm:rounded-2xl p-4 sm:p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-accent-subtle flex items-center justify-center text-accent text-xs sm:text-sm font-bold">4</div>
              <h2 className="font-semibold text-sm sm:text-base">Moyen de paiement</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
              {/* Stripe */}
              <button
                type="button"
                onClick={() => setPaymentMethod("stripe")}
                className={`flex items-center gap-3 p-3.5 sm:p-4 rounded-xl border-2 transition-all text-left ${
                  paymentMethod === "stripe"
                    ? "border-accent bg-accent-subtle"
                    : "border-border hover:border-border-strong"
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${paymentMethod === "stripe" ? "bg-accent text-white" : "bg-bg-elevated text-text-muted"}`}>
                  <HiOutlineCreditCard className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold">Carte bancaire</p>
                  <p className="text-[10px] sm:text-xs text-text-muted">Visa, Mastercard</p>
                </div>
              </button>

              {/* Kkiapay / Mobile Money */}
              <button
                type="button"
                onClick={() => setPaymentMethod("kkiapay")}
                className={`flex items-center gap-3 p-3.5 sm:p-4 rounded-xl border-2 transition-all text-left ${
                  paymentMethod === "kkiapay"
                    ? "border-accent bg-accent-subtle"
                    : "border-border hover:border-border-strong"
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${paymentMethod === "kkiapay" ? "bg-amber-500 text-white" : "bg-bg-elevated text-text-muted"}`}>
                  <HiOutlineDeviceMobile className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold">Mobile Money</p>
                  <p className="text-[10px] sm:text-xs text-text-muted">MTN, Moov</p>
                </div>
              </button>

              {/* Demo */}
              <button
                type="button"
                onClick={() => setPaymentMethod("demo")}
                className={`flex items-center gap-3 p-3.5 sm:p-4 rounded-xl border-2 transition-all text-left ${
                  paymentMethod === "demo"
                    ? "border-accent bg-accent-subtle"
                    : "border-border hover:border-border-strong"
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${paymentMethod === "demo" ? "bg-emerald-500 text-white" : "bg-bg-elevated text-text-muted"}`}>
                  <HiOutlineCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold">Mode démo</p>
                  <p className="text-[10px] sm:text-xs text-text-muted">Simulation</p>
                </div>
              </button>
            </div>

            {paymentMethod === "kkiapay" && (
              <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="mt-3 text-xs text-text-muted bg-bg-elevated rounded-lg p-3">
                Montant en FCFA : <span className="font-semibold text-text-primary">{finalTotalXOF.toLocaleString("fr-FR")} XOF</span>
                <br />Paiement via MTN Mobile Money ou Moov Money
              </motion.p>
            )}
          </div>

          {/* Submit */}
          <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={loading} className="w-full bg-text-primary text-text-inverse py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-semibold text-sm flex items-center justify-center gap-3 relative overflow-hidden group disabled:opacity-60 active:scale-[0.98]">
            {loading ? (
              <div className="w-5 h-5 border-2 border-text-inverse/30 border-t-text-inverse rounded-full animate-spin" />
            ) : (
              <span className="relative z-10 flex items-center gap-3">
                <HiOutlineLockClosed className="w-4 h-4" />
                {paymentMethod === "kkiapay"
                  ? `Payer ${finalTotalXOF.toLocaleString("fr-FR")} XOF`
                  : `Payer ${formatPrice(finalTotal)}`
                }
              </span>
            )}
          </motion.button>

          <p className="text-center text-[11px] text-text-muted">
            {paymentMethod === "stripe" && "Paiement sécurisé via Stripe."}
            {paymentMethod === "kkiapay" && "Paiement sécurisé via Kkiapay — MTN MoMo / Moov Money."}
            {paymentMethod === "demo" && "Mode démo — aucun débit réel."}
          </p>
        </motion.form>

        {/* Summary sidebar */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="lg:col-span-2 lg:sticky lg:top-24 h-fit order-first lg:order-last">
          <div className="bg-bg-card border border-border rounded-xl sm:rounded-2xl p-4 sm:p-6">
            <h2 className="font-bold text-sm sm:text-base mb-4 sm:mb-5">Votre commande ({count})</h2>
            <div className="space-y-3 mb-4 sm:mb-6 max-h-52 sm:max-h-72 overflow-y-auto">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl overflow-hidden bg-bg-deep shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-medium truncate">{item.name}</p>
                    <p className="text-[10px] sm:text-xs text-text-muted">x{item.quantity}</p>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold shrink-0">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>
            <div className="space-y-2 border-t border-border pt-3 sm:pt-4">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-text-secondary">Sous-total</span>
                <span>{formatPrice(total)}</span>
              </div>
              {appliedPromo && (
                <div className="flex justify-between text-xs sm:text-sm text-success">
                  <span>Promo {appliedPromo.code} (-{appliedPromo.discount}%)</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-text-secondary">Livraison</span>
                <span className="text-success font-semibold">Gratuite</span>
              </div>
              <div className="flex justify-between text-base sm:text-lg font-bold pt-2 sm:pt-3 border-t border-border">
                <span>Total</span>
                <span>{formatPrice(finalTotal)}</span>
              </div>
              {paymentMethod === "kkiapay" && (
                <p className="text-[11px] text-text-muted text-right">{finalTotalXOF.toLocaleString("fr-FR")} XOF</p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
