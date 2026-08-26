import { sendContactEmail } from "@/lib/email";

export async function POST(request: Request) {
  const { name, email, message } = await request.json();

  if (!name || !email || !message) {
    return Response.json({ error: "Tous les champs sont requis" }, { status: 400 });
  }

  try {
    await sendContactEmail({ name, email, message });
    return Response.json({ success: true });
  } catch (err) {
    console.error("Contact email error:", err);
    return Response.json({ error: "Erreur lors de l'envoi du message" }, { status: 500 });
  }
}
