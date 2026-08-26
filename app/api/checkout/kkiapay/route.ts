import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { sendOrderConfirmation } from "@/lib/email";

interface CartItem {
  productId: string;
  quantity: number;
  price: number;
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Non authentifié" }, { status: 401 });
  }

  const { transactionId, items, address, city, zip, promoCode } = await request.json() as {
    transactionId: string;
    items: CartItem[];
    address: string;
    city: string;
    zip: string;
    promoCode: string | null;
  };

  if (!items?.length || !address || !city || !zip) {
    return Response.json({ error: "Données manquantes" }, { status: 400 });
  }

  // ── Idempotency: check if order already exists for this transaction ──
  if (transactionId) {
    const existing = await prisma.order.findFirst({
      where: { stripePaymentId: `kkiapay_${transactionId}` },
    });
    if (existing) {
      return Response.json({ orderId: existing.id, success: true, alreadyCreated: true });
    }
  }

  // ── Validate stock ──
  for (const item of items) {
    const product = await prisma.product.findUnique({ where: { id: item.productId } });
    if (!product) {
      return Response.json({ error: "Produit introuvable" }, { status: 400 });
    }
    if (product.stock < item.quantity) {
      return Response.json({ error: `Stock insuffisant pour "${product.name}"` }, { status: 400 });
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

  // ── Recalculate total server-side ──
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const calculatedTotal = Math.round(subtotal * (1 - discount / 100) * 100) / 100;

  try {
    // ── Verify real Kkiapay transaction ──
    if (transactionId && !transactionId.startsWith("demo_")) {
      const verify = await fetch("https://api.kkiapay.me/api/v1/transactions/status", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.KKIAPAY_PRIVATE_KEY || "",
        },
        body: JSON.stringify({ transactionId }),
      });
      const verifyData = await verify.json();
      if (verifyData.status !== "SUCCESS") {
        console.error("Kkiapay verification failed:", verifyData);
        return Response.json({ error: "Paiement non vérifié par Kkiapay" }, { status: 400 });
      }
    }

    // ── Create order ──
    const order = await prisma.order.create({
      data: {
        userId: session.userId,
        total: calculatedTotal,
        address,
        city,
        zip,
        promoCode: appliedCode,
        discount,
        stripePaymentId: transactionId ? `kkiapay_${transactionId}` : null,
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

    // ── Decrement stock ──
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    // ── Send confirmation email ──
    const orderWithProducts = await prisma.order.findUnique({
      where: { id: order.id },
      include: { items: { include: { product: { select: { name: true } } } } },
    });
    if (orderWithProducts) {
      sendOrderConfirmation(session.email, orderWithProducts)
        .catch((err) => console.error("Kkiapay order email error:", err));
    }

    return Response.json({ orderId: order.id, success: true });
  } catch (err) {
    console.error("Kkiapay order error:", err);
    return Response.json({ error: "Erreur lors de la confirmation" }, { status: 500 });
  }
}
