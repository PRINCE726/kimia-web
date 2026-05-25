import { NextResponse } from "next/server";
import { z } from "zod";
import { supabase, isSupabaseConfigured, mockDb } from "@/lib/supabase";
import { sendEmail } from "@/lib/resend";

// Input validation schema using Zod
const CaravaneRequestSchema = z.object({
  lycee: z.string().min(2, "Le nom du lycée doit comporter au moins 2 caractères."),
  arrondissement: z.string().min(2, "L'arrondissement doit comporter au moins 2 caractères."),
  responsable: z.string().min(2, "Le nom du responsable doit comporter au moins 2 caractères."),
  telephone: z.string().min(8, "Numéro de téléphone invalide."),
  email: z.string().email("Adresse e-mail invalide.").optional().or(z.literal("")),
  nb_eleves: z.preprocess(
    (a) => parseInt(z.string().parse(a), 10),
    z.number().positive().min(1).optional()
  ).optional().or(z.literal("")),
  message: z.string().optional().or(z.literal("")),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = CaravaneRequestSchema.parse(body);

    const record = {
      lycee: validatedData.lycee,
      arrondissement: validatedData.arrondissement,
      responsable: validatedData.responsable,
      telephone: validatedData.telephone,
      email: validatedData.email || "",
      nb_eleves: validatedData.nb_eleves || 0,
      message: validatedData.message || "",
      statut: "En attente",
    };

    let savedRecord = null;

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from("demandes_caravane")
        .insert([record])
        .select()
        .single();

      if (error) {
        throw error;
      }
      savedRecord = data;
    } else {
      // Fallback mock insert
      savedRecord = mockDb.insert("demandes_caravane", record);
    }

    // 1. Send receipt thank-you email to school leader (if email is provided)
    if (validatedData.email) {
      const thankYouHtml = `
        <div style="font-family: Arial, sans-serif; background-color: #080808; color: #F5F0E8; padding: 40px; border-radius: 16px; border: 1px solid rgba(212,175,55,0.15); max-width: 600px; margin: 0 auto;">
          <h2 style="font-family: 'Playfair Display', serif; color: #D4AF37; border-bottom: 1px solid rgba(212,175,55,0.15); pb-10px; margin-top: 0;">DEMANDE DE CARAVANE ENREGISTRÉE 🚌</h2>
          <p>Bonjour <strong>${validatedData.responsable}</strong>,</p>
          <p>Nous vous remercions chaleureusement pour l'intérêt que vous portez à l'orientation de vos élèves.</p>
          <p>La demande de passage de la <strong>Caravane d'Orientation KTE 2026</strong> au sein de l'établissement <strong>${validatedData.lycee}</strong> (${validatedData.arrondissement}) a été bien enregistrée.</p>
          
          <p style="font-size: 13px; color: #888888; line-height: 1.5;">
            Notre équipe mobile étudie votre calendrier et prendra contact avec vous par téléphone au <strong>${validatedData.telephone}</strong> dans les plus brefs délais afin de planifier officiellement l'escale d'orientation gratuite dans vos classes.
          </p>
          
          <p style="border-t: 1px solid rgba(212,175,55,0.15); pt-20px; margin-bottom: 0; font-style: italic; color: #D4AF37;">
            "L'avenir commence ici." — Kimia Events Team
          </p>
        </div>
      `;

      await sendEmail({
        to: validatedData.email,
        subject: `Demande de Caravane KTE enregistrée - ${validatedData.lycee}`,
        html: thankYouHtml,
      });
    }

    // 2. Notify KTE administrative team email
    const kteAdminHtml = `
      <div style="font-family: Arial, sans-serif; background-color: #080808; color: #F5F0E8; padding: 40px; border-radius: 16px; border: 1px solid rgba(212,175,55,0.15); max-width: 600px; margin: 0 auto;">
        <h2 style="font-family: 'Playfair Display', serif; color: #D4AF37; border-bottom: 1px solid rgba(212,175,55,0.15); pb-10px; margin-top: 0;">NOUVELLE DEMANDE DE CARAVANE ! 🚌</h2>
        <p>Une demande d'escale d'orientation a été soumise en ligne :</p>
        
        <div style="background-color: #141414; padding: 20px; border-radius: 12px; border: 1px solid rgba(212,175,55,0.1); margin: 20px 0;">
          <ul style="list-style: none; padding: 0; margin: 0; font-size: 14px; line-height: 1.6;">
            <li>🏫 <strong>Lycée :</strong> ${validatedData.lycee}</li>
            <li>📍 <strong>Arrondissement :</strong> ${validatedData.arrondissement}</li>
            <li>👤 <strong>Responsable :</strong> ${validatedData.responsable}</li>
            <li>📞 <strong>Téléphone :</strong> ${validatedData.telephone}</li>
            <li>✉️ <strong>Email :</strong> ${validatedData.email || "Non renseigné"}</li>
            <li>👥 <strong>Nb Élèves de Terminale :</strong> ${validatedData.nb_eleves || "Non renseigné"}</li>
            <li>💬 <strong>Message :</strong> ${validatedData.message || "Aucun message"}</li>
          </ul>
        </div>
        
        <p style="font-size: 13px; color: #888888;">
          👉 Connecte-toi sur le <a href="${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/admin" style="color: #D4AF37; text-decoration: underline;">Dashboard Admin KTE</a> pour valider ou gérer ce dossier.
        </p>
      </div>
    `;

    await sendEmail({
      to: "kimiapriméevents@gmail.com",
      subject: `[ADMIN KTE] Nouvelle demande de Caravane - ${validatedData.lycee}`,
      html: kteAdminHtml,
    });

    return NextResponse.json({ success: true, record: savedRecord });
  } catch (error: any) {
    console.error("Caravane API Route Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    return NextResponse.json({ error: "Une erreur est survenue lors de l'envoi de la demande." }, { status: 500 });
  }
}
