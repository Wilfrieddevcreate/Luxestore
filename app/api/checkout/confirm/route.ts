import { prisma } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { sendOrderConfirmation } from "@/lib/email";

export async function POST(request: Request) {
  const { sessionId, orderId: directOrderId } = await request.json();

  // ── Handle direct order ID (from Kkiapay/demo) ──
  if (directOrderId && !sessionId) {
    const order = await prisma.order.findUnique({
      where: { id: directOrderId },
      include: { items: { include: { product: { select: { name: true, image: true } } } } },
    });
    if (!order) {
      return Response.json({ error: "Commande introuvable" }, { status: 404 });
    }
    return Response.json({ order, alreadyCreated: true });
  }

  // ── Handle Stripe session ──
  if (!sessionId) {
    return Response.json({ error: "Session ID manquant" }, { status: 400 });
  }

  // Idempotency: check if order already exists
  const existing = await prisma.order.findFirst({
    where: { stripeSessionId: sessionId },
    include: { items: { include: { product: { select: { name: true, image: true } } } } },
  });

  if (existing) {
    return Response.json({ order: existing, alreadyCreated: true });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return Response.json({ error: "Paiement non complété" }, { status: 400 });
    }

    const meta = session.metadata || {};
    let items: Array<{ productId: string; quantity: number; price: number }> = [];
    try {
      items = JSON.parse(meta.items || "[]");
    } catch {
      return Response.json({ error: "Données de session invalides" }, { status: 400 });
    }

    if (!items.length || !meta.userId) {
      return Response.json({ error: "Données de session invalides" }, { status: 400 });
    }

    // Validate stock
    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product || product.stock < item.quantity) {
        return Response.json({ error: `Stock insuffisant pour "${product?.name || "un produit"}"` }, { status: 400 });
      }
    }

    // Create order
    const order = await prisma.order.create({
      data: {
        userId: meta.userId,
        total: (session.amount_total || 0) / 100,
        address: meta.address || "",
        city: meta.city || "",
        zip: meta.zip || "",
        promoCode: meta.promoCode || null,
        discount: Number(meta.discount) || 0,
        stripeSessionId: sessionId,
        stripePaymentId: session.payment_intent as string || null,
        status: "confirmed",
        items: {
          create: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: { items: { include: { product: { select: { name: true, image: true } } } } },
    });

    // Decrement stock
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    // Send confirmation email
    const customerEmail = session.customer_email || meta.email || "";
    if (customerEmail) {
      sendOrderConfirmation(customerEmail, order)
        .catch((err) => console.error("Stripe order email error:", err));
    }

    return Response.json({ order, alreadyCreated: false });
  } catch (err) {
    console.error("Stripe confirm error:", err);
    return Response.json({ error: "Erreur de vérification Stripe" }, { status: 500 });
  }
}
