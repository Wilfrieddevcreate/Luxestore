import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const FROM = process.env.SMTP_FROM || "LuxeStore <noreply@luxestore.com>";
const SITE = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

function wrap(title: string, content: string): string {
  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="max-width:560px;margin:0 auto;padding:40px 20px;">
    <div style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.06);">
      <div style="background:#4f46e5;padding:24px 32px;">
        <h1 style="margin:0;color:#ffffff;font-size:20px;font-weight:700;">LuxeStore</h1>
      </div>
      <div style="padding:32px;">
        ${content}
      </div>
    </div>
    <p style="text-align:center;color:#a1a1aa;font-size:12px;margin-top:24px;">
      &copy; ${new Date().getFullYear()} LuxeStore — Tous droits r&eacute;serv&eacute;s<br>
      <a href="${SITE}/politique-confidentialite" style="color:#a1a1aa;">Politique de confidentialit&eacute;</a> &middot;
      <a href="${SITE}/conditions-generales" style="color:#a1a1aa;">Conditions g&eacute;n&eacute;rales</a>
    </p>
  </div>
</body></html>`;
}

export async function sendContactEmail(data: { name: string; email: string; message: string }) {
  const html = wrap("Nouveau message de contact", `
    <h2 style="margin:0 0 16px;color:#18181b;font-size:18px;">Nouveau message de contact</h2>
    <p style="color:#52525b;margin:0 0 8px;"><strong>Nom :</strong> ${data.name}</p>
    <p style="color:#52525b;margin:0 0 8px;"><strong>Email :</strong> ${data.email}</p>
    <p style="color:#52525b;margin:0 0 4px;"><strong>Message :</strong></p>
    <div style="background:#f4f4f5;border-radius:8px;padding:16px;color:#18181b;white-space:pre-wrap;">${data.message}</div>
  `);

  await transporter.sendMail({
    from: FROM,
    to: process.env.SMTP_USER,
    replyTo: data.email,
    subject: `[LuxeStore] Message de ${data.name}`,
    html,
  });
}

export async function sendNewsletterWelcome(email: string) {
  const html = wrap("Bienvenue dans notre newsletter", `
    <h2 style="margin:0 0 16px;color:#18181b;font-size:18px;">Bienvenue ! 🎉</h2>
    <p style="color:#52525b;line-height:1.6;margin:0 0 16px;">
      Merci de vous &ecirc;tre inscrit(e) &agrave; la newsletter LuxeStore.
      Vous serez inform&eacute;(e) en avant-premi&egrave;re de nos nouveaux produits et offres exclusives.
    </p>
    <a href="${SITE}/shop" style="display:inline-block;background:#4f46e5;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:600;font-size:14px;">
      D&eacute;couvrir la boutique
    </a>
    <p style="color:#a1a1aa;font-size:12px;margin-top:24px;">
      Pour vous d&eacute;sabonner, <a href="${SITE}/api/newsletter/unsubscribe?email=${encodeURIComponent(email)}" style="color:#4f46e5;">cliquez ici</a>.
    </p>
  `);

  await transporter.sendMail({
    from: FROM,
    to: email,
    subject: "Bienvenue chez LuxeStore !",
    html,
  });
}

export async function sendNewProductNotification(subscribers: string[], product: { name: string; price: number; image: string; id: string }) {
  const html = wrap("Nouveau produit disponible", `
    <h2 style="margin:0 0 16px;color:#18181b;font-size:18px;">Nouveau produit !</h2>
    <div style="text-align:center;margin-bottom:20px;">
      <img src="${product.image}" alt="${product.name}" style="width:200px;height:200px;object-fit:cover;border-radius:12px;" />
    </div>
    <h3 style="margin:0 0 8px;color:#18181b;font-size:16px;text-align:center;">${product.name}</h3>
    <p style="text-align:center;color:#4f46e5;font-size:20px;font-weight:700;margin:0 0 20px;">${product.price.toFixed(2)} &euro;</p>
    <div style="text-align:center;">
      <a href="${SITE}/product/${product.id}" style="display:inline-block;background:#4f46e5;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:600;font-size:14px;">
        Voir le produit
      </a>
    </div>
  `);

  // Send in batches to avoid SMTP limits
  const batchSize = 10;
  for (let i = 0; i < subscribers.length; i += batchSize) {
    const batch = subscribers.slice(i, i + batchSize);
    await Promise.allSettled(
      batch.map((email) =>
        transporter.sendMail({
          from: FROM,
          to: email,
          subject: `Nouveau : ${product.name} — LuxeStore`,
          html,
        })
      )
    );
  }
}

export async function sendOrderConfirmation(email: string, order: { id: string; total: number; items: Array<{ product: { name: string }; quantity: number; price: number }> }) {
  const itemsHtml = order.items.map((item) => `
    <tr>
      <td style="padding:8px 0;border-bottom:1px solid #f4f4f5;color:#18181b;">${item.product.name}</td>
      <td style="padding:8px 0;border-bottom:1px solid #f4f4f5;color:#52525b;text-align:center;">${item.quantity}</td>
      <td style="padding:8px 0;border-bottom:1px solid #f4f4f5;color:#18181b;text-align:right;font-weight:600;">${(item.price * item.quantity).toFixed(2)} &euro;</td>
    </tr>
  `).join("");

  const html = wrap("Confirmation de commande", `
    <h2 style="margin:0 0 8px;color:#18181b;font-size:18px;">Commande confirm&eacute;e !</h2>
    <p style="color:#52525b;margin:0 0 20px;">Commande <strong>#${order.id.slice(-8)}</strong></p>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <thead>
        <tr style="border-bottom:2px solid #e4e4e7;">
          <th style="text-align:left;padding:8px 0;color:#a1a1aa;font-size:12px;text-transform:uppercase;">Produit</th>
          <th style="text-align:center;padding:8px 0;color:#a1a1aa;font-size:12px;text-transform:uppercase;">Qty</th>
          <th style="text-align:right;padding:8px 0;color:#a1a1aa;font-size:12px;text-transform:uppercase;">Prix</th>
        </tr>
      </thead>
      <tbody>${itemsHtml}</tbody>
    </table>
    <div style="text-align:right;margin-top:16px;padding-top:16px;border-top:2px solid #18181b;">
      <span style="font-size:18px;font-weight:700;color:#18181b;">${order.total.toFixed(2)} &euro;</span>
    </div>
    <div style="text-align:center;margin-top:24px;">
      <a href="${SITE}/account" style="display:inline-block;background:#4f46e5;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:600;font-size:14px;">
        Suivre ma commande
      </a>
    </div>
  `);

  await transporter.sendMail({
    from: FROM,
    to: email,
    subject: `Commande confirmée #${order.id.slice(-8)} — LuxeStore`,
    html,
  });
}
