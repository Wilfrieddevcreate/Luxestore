"use client";

import { motion } from "framer-motion";
import { HiOutlineShoppingBag, HiOutlineTruck, HiOutlineShieldCheck, HiOutlineArrowPath, HiOutlineHeart, HiStar } from "react-icons/hi2";
import { useCart } from "@/hooks/useCart";
import { showToast } from "@/components/ToastContainer";
import { formatPrice } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";
import { useState, useEffect } from "react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
}

interface Review {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  user: { name: string };
}

function StarRating({ rating, size = 16, interactive = false, onChange }: {
  rating: number;
  size?: number;
  interactive?: boolean;
  onChange?: (r: number) => void;
}) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onMouseEnter={() => interactive && setHover(star)}
          onMouseLeave={() => interactive && setHover(0)}
          onClick={() => interactive && onChange?.(star)}
          className={interactive ? "cursor-pointer" : "cursor-default"}
        >
          <HiStar
            style={{ width: size, height: size }}
            className={`${(hover || rating) >= star ? "text-amber-400" : "text-border-strong"} transition-colors`}
          />
        </button>
      ))}
    </div>
  );
}

export default function ProductDetails({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { addItem } = useCart();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [qty, setQty] = useState(1);

  // Reviews state
  const [reviews, setReviews] = useState<Review[]>([]);
  const [avgRating, setAvgRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/reviews/${product.id}`)
      .then((r) => r.json())
      .then((data) => {
        setReviews(data.reviews || []);
        setAvgRating(data.average || 0);
        setReviewCount(data.count || 0);
      });
  }, [product.id]);

  function handleAdd() {
    if (product.stock <= 0) { showToast("Produit en rupture de stock", "error"); return; }
    for (let i = 0; i < qty; i++) {
      addItem({ id: product.id, name: product.name, price: product.price, image: product.image });
    }
    showToast(`${product.name} ajouté au panier`);
  }

  async function submitReview(e: React.FormEvent) {
    e.preventDefault();
    if (newRating === 0) { showToast("Sélectionnez une note", "error"); return; }
    if (newComment.trim().length < 3) { showToast("Commentaire trop court", "error"); return; }

    setSubmitting(true);
    const res = await fetch(`/api/reviews/${product.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating: newRating, comment: newComment }),
    });
    const data = await res.json();
    setSubmitting(false);

    if (!res.ok) {
      showToast(data.error || "Erreur", "error");
      return;
    }

    if (data.updated) {
      setReviews((prev) => prev.map((r) => r.id === data.review.id ? data.review : r));
      showToast("Avis mis à jour");
    } else {
      setReviews((prev) => [data.review, ...prev]);
      showToast("Avis publié !");
    }

    // Recalculate average
    const allReviews = data.updated
      ? reviews.map((r) => r.id === data.review.id ? data.review : r)
      : [data.review, ...reviews];
    const avg = allReviews.reduce((s: number, r: Review) => s + r.rating, 0) / allReviews.length;
    setAvgRating(Math.round(avg * 10) / 10);
    setReviewCount(allReviews.length);
    setNewRating(0);
    setNewComment("");
  }

  const outOfStock = product.stock <= 0;

  return (
    <div className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 items-start">
          {/* Image */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="relative lg:sticky lg:top-24">
            <div className="relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-bg-deep">
              {!imageLoaded && <div className="absolute inset-0 skeleton" />}
              <motion.img src={product.image} alt={product.name} onLoad={() => setImageLoaded(true)} initial={{ scale: 1.05 }} animate={{ scale: 1 }} transition={{ duration: 0.6 }} className="w-full h-full object-cover" />
              {outOfStock && (
                <div className="absolute inset-0 bg-bg/60 flex items-center justify-center">
                  <span className="bg-danger text-white text-sm font-bold px-4 py-2 rounded-full">Rupture de stock</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="py-1 sm:py-4">
            <div className="hidden sm:flex items-center gap-2 text-xs text-text-muted mb-4 sm:mb-6">
              <span>Boutique</span><span>/</span><span>{product.category}</span><span>/</span><span className="text-text-secondary truncate">{product.name}</span>
            </div>

            <span className="inline-flex items-center gap-1.5 bg-accent-subtle text-accent text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full mb-4 sm:mb-5">
              {product.category}
            </span>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3 sm:mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Real rating */}
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <StarRating rating={Math.round(avgRating)} size={16} />
              <span className="text-xs sm:text-sm font-medium">{avgRating > 0 ? avgRating : "–"}</span>
              <span className="text-[11px] sm:text-xs text-text-muted">
                ({reviewCount} avis)
              </span>
              {product.stock > 0 && product.stock <= 5 && (
                <span className="text-[11px] text-warning font-semibold ml-2">Plus que {product.stock} en stock</span>
              )}
            </div>

            <p className="text-text-secondary leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">{product.description}</p>

            {/* Price */}
            <div className="flex items-baseline gap-2 sm:gap-3 mb-6 sm:mb-8 flex-wrap">
              <span className="text-3xl sm:text-4xl font-bold">{formatPrice(product.price)}</span>
              <span className="text-base sm:text-lg text-text-muted line-through">{formatPrice(product.price * 1.2)}</span>
              <span className="bg-danger-subtle text-danger text-[11px] sm:text-xs font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full">-20%</span>
            </div>

            {/* Qty + Add */}
            <div className="flex flex-col gap-3 mb-6 sm:mb-8">
              <div className="flex gap-3">
                <div className="flex items-center border border-border rounded-xl overflow-hidden">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-11 h-11 flex items-center justify-center text-lg hover:bg-bg-elevated transition-colors active:scale-95">&minus;</button>
                  <span className="w-10 h-11 flex items-center justify-center text-sm font-semibold border-x border-border">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="w-11 h-11 flex items-center justify-center text-lg hover:bg-bg-elevated transition-colors active:scale-95">+</button>
                </div>
                <motion.button whileTap={{ scale: 0.9 }} className="w-11 h-11 rounded-xl border border-border flex items-center justify-center hover:border-danger hover:text-danger hover:bg-danger-subtle transition-all shrink-0">
                  <HiOutlineHeart className="w-5 h-5" />
                </motion.button>
              </div>
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleAdd}
                disabled={outOfStock}
                className="w-full bg-text-primary text-text-inverse px-6 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-semibold text-sm flex items-center justify-center gap-3 transition-all group relative overflow-hidden active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <HiOutlineShoppingBag className="w-5 h-5" />
                {outOfStock ? "Indisponible" : "Ajouter au panier"}
              </motion.button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { icon: HiOutlineTruck, label: "Livraison", desc: "Gratuite" },
                { icon: HiOutlineShieldCheck, label: "Garantie", desc: "2 ans" },
                { icon: HiOutlineArrowPath, label: "Retour", desc: "30 jours" },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="bg-bg-card border border-border rounded-xl p-2.5 sm:p-3.5 text-center">
                  <Icon className="w-4 sm:w-5 h-4 sm:h-5 text-accent mx-auto mb-1" />
                  <p className="text-[10px] sm:text-xs font-semibold leading-tight">{label}</p>
                  <p className="text-[9px] sm:text-[10px] text-text-muted mt-0.5">{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Reviews section ── */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Review form */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-1">
              <h3 className="text-lg sm:text-xl font-bold mb-1">Laisser un avis</h3>
              <p className="text-xs text-text-muted mb-6">Partagez votre expérience avec ce produit</p>

              <form onSubmit={submitReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium mb-2 text-text-secondary">Votre note</label>
                  <StarRating rating={newRating} size={28} interactive onChange={setNewRating} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-2 text-text-secondary">Votre commentaire</label>
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Qu'avez-vous pensé de ce produit ?"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-bg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 resize-y min-h-[100px] placeholder:text-text-muted"
                  />
                </div>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-accent hover:bg-accent-hover text-white py-3 rounded-xl text-sm font-semibold transition-colors disabled:opacity-60"
                >
                  {submitting ? "Envoi..." : "Publier mon avis"}
                </motion.button>
              </form>
            </motion.div>

            {/* Reviews list */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold">Avis clients</h3>
                  <p className="text-xs text-text-muted mt-0.5">
                    {reviewCount > 0 ? `${reviewCount} avis · Note moyenne ${avgRating}/5` : "Aucun avis pour le moment"}
                  </p>
                </div>
                {avgRating > 0 && (
                  <div className="text-center">
                    <div className="text-3xl font-bold">{avgRating}</div>
                    <StarRating rating={Math.round(avgRating)} size={14} />
                  </div>
                )}
              </div>

              {reviews.length === 0 ? (
                <div className="bg-bg-card border border-border rounded-2xl p-8 sm:p-12 text-center">
                  <HiStar className="w-8 h-8 text-text-muted mx-auto mb-3" />
                  <p className="font-semibold mb-1">Soyez le premier à donner votre avis</p>
                  <p className="text-sm text-text-muted">Votre retour aide les autres acheteurs</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="bg-bg-card border border-border rounded-xl p-4 sm:p-5">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold shrink-0">
                            {review.user.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-semibold">{review.user.name}</p>
                            <p className="text-[11px] text-text-muted">
                              {new Date(review.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                            </p>
                          </div>
                        </div>
                        <StarRating rating={review.rating} size={14} />
                      </div>
                      <p className="text-sm text-text-secondary leading-relaxed mt-2">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-border bg-bg-deep">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="text-xs font-semibold tracking-widest text-accent uppercase mb-2 block">Vous aimerez aussi</span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight mb-8 sm:mb-10">Produits similaires</h2>
            </motion.div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 lg:gap-7">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} {...p} index={i} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
