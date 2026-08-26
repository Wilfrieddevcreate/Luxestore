import { prisma } from "@/lib/db";
import { sendNewsletterWelcome } from "@/lib/email";

export async function POST(request: Request) {
  const { email } = await request.json();

  if (!email || !email.includes("@")) {
    return Response.json({ error: "Email invalide" }, { status: 400 });
  }

  const existing = await prisma.newsletter.findUnique({ where: { email } });

  if (existing) {
    if (existing.active) {
      return Response.json({ message: "Vous êtes déjà inscrit(e)" });
    }
    // Reactivate
    await prisma.newsletter.update({ where: { email }, data: { active: true } });
  } else {
    await prisma.newsletter.create({ data: { email } });
  }

  // Send welcome email (non-blocking)
  sendNewsletterWelcome(email).catch((err) => console.error("Newsletter welcome email error:", err));

  return Response.json({ success: true, message: "Inscription réussie !" });
}
