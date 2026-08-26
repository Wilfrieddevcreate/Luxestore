import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const { code } = await request.json();

  if (!code) {
    return Response.json({ error: "Code requis" }, { status: 400 });
  }

  const promo = await prisma.promoCode.findUnique({
    where: { code: code.toUpperCase() },
  });

  if (!promo || !promo.active) {
    return Response.json({ valid: false, error: "Code invalide ou expiré" });
  }

  return Response.json({ valid: true, code: promo.code, discount: promo.discount });
}
