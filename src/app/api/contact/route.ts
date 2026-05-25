import { NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "@/lib/resend";

// Input validation schema using Zod
const ContactFormSchema = z.object({
  nom: z.string().min(2, "Le nom doit comporter au moins 2 caractères."),
  email: z.string().email("Adresse e-mail invalide."),
  telephone: z.string().min(8, "Numéro de téléphone invalide."),
  sujet: z.string().min(2, "Le sujet doit comporter au moins 2 caractères."),
  message: z.string().min(5, "Le message doit comporter au moins 5 caractères."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = ContactFormSchema.parse(body);

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; background-color: #080808; color: #F5F0E8; padding: 40px; border-radius: 16px; border: 1px solid rgba(212,175,55,0.15); max-width: 600px; margin: 0 auto;">
        <h2 style="font-family: 'Playfair Display', serif; color: #D4AF37; border-bottom: 1px solid rgba(212,175,55,0.15); pb-10px; margin-top: 0;">NOUVEAU MESSAGE DE CONTACT ✉️</h2>
        <p>Un visiteur a soumis un message depuis le site KTE :</p>
        
        <div style="background-color: #141414; padding: 20px; border-radius: 12px; border: 1px solid rgba(212,175,55,0.1); margin: 20px 0;">
          <ul style="list-style: none; padding: 0; margin: 0; font-size: 14px; line-height: 1.6;">
            <li>👤 <strong>Nom complet :</strong> ${validatedData.nom}</li>
            <li>✉️ <strong>Adresse E-mail :</strong> ${validatedData.email}</li>
            <li>📞 <strong>Téléphone :</strong> ${validatedData.telephone}</li>
            <li>📂 <strong>Sujet :</strong> ${validatedData.sujet}</li>
            <li>💬 <strong>Message :</strong> ${validatedData.message}</li>
          </ul>
        </div>
        
        <p style="font-size: 12px; color: #888888;">
          Répondez directement à l'adresse de l'expéditeur en cliquant sur son email ci-dessus.
        </p>
      </div>
    `;

    // Deliver email directly to KTE primary mailbox
    await sendEmail({
      to: "kimiapriméevents@gmail.com",
      subject: `[KTE SITE] Nouveau message : ${validatedData.sujet}`,
      html: emailHtml,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Contact API Route Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    return NextResponse.json({ error: "Une erreur est survenue lors de l'envoi du message." }, { status: 500 });
  }
}
