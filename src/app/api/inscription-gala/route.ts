import { NextResponse } from "next/server";
import { z } from "zod";
import { supabase, isSupabaseConfigured, mockDb } from "@/lib/supabase";
import { sendEmail } from "@/lib/resend";

// Input validation schema using Zod
const InscriptionSchema = z.object({
  nom: z.string().min(2, "Le nom doit comporter au moins 2 caractères."),
  email: z.string().email("Adresse e-mail invalide."),
  telephone: z.string().min(8, "Numéro de téléphone invalide."),
  pass: z.enum(["bachelier", "vip"]),
  lycee: z.string().min(2, "Le lycée doit comporter au moins 2 caractères."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = InscriptionSchema.parse(body);

    const record = {
      nom: validatedData.nom,
      email: validatedData.email,
      telephone: validatedData.telephone,
      type_pass: validatedData.pass,
      lycee: validatedData.lycee,
      statut: "En attente",
    };

    let savedRecord = null;

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from("inscriptions_gala")
        .insert([record])
        .select()
        .single();

      if (error) {
        throw error;
      }
      savedRecord = data;
    } else {
      // Fallback to server-side mock db insert
      savedRecord = mockDb.insert("inscriptions_gala", record);
    }

    // Prepare confirmation email HTML content
    const passLabel = validatedData.pass === "vip" ? "VIP PRESTIGE" : "CLASSIQUE BACHELIER";
    const passPrice = validatedData.pass === "vip" ? "25 000 FCFA" : "15 000 FCFA";
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; background-color: #080808; color: #F5F0E8; padding: 40px; border-radius: 16px; border: 1px solid rgba(212,175,55,0.15); max-width: 600px; margin: 0 auto;">
        <h2 style="font-family: 'Playfair Display', serif; color: #D4AF37; border-bottom: 1px solid rgba(212,175,55,0.15); pb-10px; margin-top: 0;">RÉSERVATION GALA CONFIRMÉE 🎉</h2>
        <p>Félicitations <strong>${validatedData.nom}</strong> !</p>
        <p>Ta demande de pass pour la 5ème édition du <strong>Gala des Bacheliers KTE</strong> à Pointe-Noire a été bien enregistrée.</p>
        
        <div style="background-color: #141414; padding: 20px; border-radius: 12px; border: 1px solid rgba(212,175,55,0.1); margin: 20px 0;">
          <h4 style="color: #D4AF37; margin: 0 0 10px 0;">DÉTAILS DE TA RÉSERVATION :</h4>
          <ul style="list-style: none; padding: 0; margin: 0; font-size: 14px; line-height: 1.6;">
            <li>🎟️ <strong>Type de Ticket :</strong> Pass ${passLabel}</li>
            <li>💰 <strong>Montant :</strong> ${passPrice}</li>
            <li>🏫 <strong>Lycée de provenance :</strong> ${validatedData.lycee}</li>
            <li>📞 <strong>Numéro de téléphone :</strong> ${validatedData.telephone}</li>
          </ul>
        </div>

        <p style="font-size: 13px; color: #888888; line-height: 1.5;">
          ⚠️ <strong>Prochaine étape :</strong> Notre équipe administrative te contactera par WhatsApp sous 24 heures pour procéder à la validation de ton paiement par virement Mobile Money (MTN *105# ou Airtel *128#) et t'envoyer ton e-ticket nominatif sécurisé.
        </p>
        
        <p style="border-t: 1px solid rgba(212,175,55,0.15); pt-20px; margin-bottom: 0; font-style: italic; color: #D4AF37;">
          "L'avenir commence ici." — Kimia Events Team
        </p>
      </div>
    `;

    // Send email using Resend
    await sendEmail({
      to: validatedData.email,
      subject: `Confirmation de réservation Pass Gala - ${validatedData.nom}`,
      html: emailHtml,
    });

    return NextResponse.json({ success: true, record: savedRecord });
  } catch (error: any) {
    console.error("Gala API Route Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    return NextResponse.json({ error: "Une erreur est survenue lors de l'inscription." }, { status: 500 });
  }
}
