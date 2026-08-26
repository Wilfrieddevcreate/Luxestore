import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { stripe } from "@/lib/stripe";
import { sendOrderConfirmation } from "@/lib/email";

interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Non authentifié" }, { status: 401 });
  }

  const { items, address, city, zip, promoCode } = await request.json() as {
    items: CartItem[];
    address: string;
    city: string;
    zip: string;
    promoCode: string | null;
  };

  if (!items?.length || !address || !city || !zip) {
    return Response.json({ error: "Données manquantes" }, { status: 400 });
  }

  // ── Validate stock availability ──
  for (const item of items) {
    const product = await prisma.product.findUnique({ where: { id: item.productId } });
    if (!product) {
      return Response.json({ error: `Produit "${item.name}" introuvable` }, { status: 400 });
    }
    if (product.stock < item.quantity) {
      return Response.json({
        error: product.stock === 0
          ? `"${product.name}" est en rupture de stock`
          : `Stock insuffisant pour "${product.name}" (${product.stock} disponible${product.stock > 1 ? "s" : ""})`,
      }, { status: 400 });
    }
  }

  // ── Apply promo code ──
  let discount = 0;
  let appliedCode: string | null = null;
  if (promoCode) {
    const promo = await prisma.promoCode.findUnique({ where: { code: promoCode.toUpperCase() } });
    if (promo && promo.active) {
      discount = promo.discount;
      appliedCode = promo.code;
    }
  }

  // ── Calculate total ──
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = Math.round(subtotal * (1 - discount / 100) * 100) / 100;

  // ── Check Stripe configuration ──
  const stripeConfigured = process.env.STRIPE_SECRET_KEY && !process.env.STRIPE_SECRET_KEY.includes("PLACEHOLDER");

  if (stripeConfigured) {
    try {
      const stripeSession = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "payment",
        customer_email: session.email,
        line_items: items.map((item) => ({
          price_data: {
            currency: "eur",
            product_data: { name: item.name, images: [item.image] },
            unit_amount: Math.round(item.price * 100), // prix unitaire en centimes
          },
          quantity: item.quantity,
        })),
        ...(discount > 0 ? {
          discounts: [{
            coupon: (await stripe.coupons.create({
              percent_off: discount,
              duration: "once",
            })).id,
          }],
        } : {}),
        metadata: {
          userId: session.userId,
          address,
          city,
          zip,
          promoCode: appliedCode || "",
          discount: String(discount),
          items: JSON.stringify(items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            price: i.price,
          }))),
        },
        success_url: `${request.headers.get("origin")}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${request.headers.get("origin")}/checkout`,
      });

      return Response.json({ url: stripeSession.url, sessionId: stripeSession.id, mode: "stripe" });
    } catch (err) {
      console.error("Stripe error:", err);
      return Response.json({ error: "Erreur Stripe — paiement non initié" }, { status: 500 });
    }
  } else {
    // ── Demo mode ──
    try {
      const order = await prisma.order.create({
        data: {
          userId: session.userId,
          total,
          address,
          city,
          zip,
          promoCode: appliedCode,
          discount,
          status: "confirmed",
          items: {
            create: items.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
      });

      // Decrement stock
      for (const item of items) {
        await prisma.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      // Send order confirmation email (non-blocking)
      const orderWithProducts = await prisma.order.findUnique({
        where: { id: order.id },
        include: { items: { include: { product: { select: { name: true } } } } },
      });
      if (orderWithProducts) {
        sendOrderConfirmation(session.email, orderWithProducts)
          .catch((err) => console.error("Order confirmation email error:", err));
      }

      return Response.json({ orderId: order.id, mode: "demo" });
    } catch (err) {
      console.error("Order creation error:", err);
      return Response.json({ error: "Erreur lors de la création de la commande" }, { status: 500 });
    }
  }
}
