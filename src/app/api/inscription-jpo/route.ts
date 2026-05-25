import { NextResponse } from "next/server";
import { z } from "zod";
import { supabase, isSupabaseConfigured, mockDb } from "@/lib/supabase";
import { sendEmail } from "@/lib/resend";

// Input validation schema using Zod
const JPOMembershipSchema = z.object({
  nom: z.string().min(2, "Le nom doit comporter au moins 2 caractères."),
  telephone: z.string().min(8, "Numéro de téléphone invalide."),
  email: z.string().email("Adresse e-mail invalide."),
  lycee: z.string().min(2, "Le lycée doit comporter au moins 2 caractères."),
  classe: z.string().min(2, "La classe doit comporter au moins 2 caractères."),
  pole: z.enum(["sante", "tech", "arts", "business"]),
  session: z.string().min(2, "Session invalide."),
  source: z.string().min(2, "Canal d'information invalide."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = JPOMembershipSchema.parse(body);

    const record = {
      nom: validatedData.nom,
      email: validatedData.email,
      telephone: validatedData.telephone,
      pole: validatedData.pole,
      session: validatedData.session,
      lycee: validatedData.lycee,
      classe: validatedData.classe,
      source: validatedData.source,
      statut: "En attente",
    };

    let savedRecord = null;

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from("inscriptions_jpo")
        .insert([record])
        .select()
        .single();

      if (error) {
        throw error;
      }
      savedRecord = data;
    } else {
      // Fallback mock insert
      savedRecord = mockDb.insert("inscriptions_jpo", record);
    }

    const poleLabels = {
      sante: "🩺 Pôle Santé (Médecine, Pharmacie, Soins)",
      tech: "💻 Pôle Tech & Innovation (IA, Code, Réseau)",
      arts: "🎨 Pôle Arts & Design (Architecture, Mode, Graphisme)",
      business: "⚖️ Pôle Business & Droit (Gestion, Entrepreneuriat)",
    };

    // Prepare JPO confirmation email HTML content
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; background-color: #080808; color: #F5F0E8; padding: 40px; border-radius: 16px; border: 1px solid rgba(212,175,55,0.15); max-width: 600px; margin: 0 auto;">
        <h2 style="font-family: 'Playfair Display', serif; color: #D4AF37; border-bottom: 1px solid rgba(212,175,55,0.15); pb-10px; margin-top: 0;">INVITATION JPO CONFIRMÉE 🎯</h2>
        <p>Salut <strong>${validatedData.nom}</strong> !</p>
        <p>Ton inscription à la journée portes ouvertes (JPO) de <strong>Kimia Events Team</strong> a été validée avec succès.</p>
        
        <div style="background-color: #141414; padding: 20px; border-radius: 12px; border: 1px solid rgba(212,175,55,0.1); margin: 20px 0;">
          <h4 style="color: #D4AF37; margin: 0 0 10px 0;">TES PARAMÈTRES D'ACCÈS IMMERSION :</h4>
          <ul style="list-style: none; padding: 0; margin: 0; font-size: 14px; line-height: 1.6;">
            <li>📂 <strong>Pôle d'Immersion :</strong> ${poleLabels[validatedData.pole]}</li>
            <li>⏱️ <strong>Session réservée :</strong> ${validatedData.session}</li>
            <li>🏫 <strong>Lycée & Classe :</strong> ${validatedData.lycee} (${validatedData.classe})</li>
            <li>📍 <strong>Lieu de l'immersion :</strong> Pointe-Noire (Spécifié sur ton invitation finale)</li>
          </ul>
        </div>

        <p style="font-size: 13px; color: #888888; line-height: 1.5;">
          ⚠️ <strong>Rappel :</strong> Les places dans les pôles métiers sont strictement nominatives et limitées. Présente-toi avec cet e-mail imprimé ou sur ton smartphone le jour de la session. Un conseiller d'orientation te contactera sous peu sur WhatsApp pour te donner les détails logistiques.
        </p>
        
        <p style="border-t: 1px solid rgba(212,175,55,0.15); pt-20px; margin-bottom: 0; font-style: italic; color: #D4AF37;">
          "L'avenir commence ici." — Kimia Events Team
        </p>
      </div>
    `;

    // Send email using Resend
    await sendEmail({
      to: validatedData.email,
      subject: `Ton Invitation JPO KTE - ${validatedData.nom}`,
      html: emailHtml,
    });

    return NextResponse.json({ success: true, record: savedRecord });
  } catch (error: any) {
    console.error("JPO API Route Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    return NextResponse.json({ error: "Une erreur est survenue lors de la réservation." }, { status: 500 });
  }
}
