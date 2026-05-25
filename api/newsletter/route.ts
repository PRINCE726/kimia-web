import { NextResponse } from "next/server";
import { z } from "zod";
import { supabase, isSupabaseConfigured, mockDb } from "@/lib/supabase";

// Validation schema using Zod
const NewsletterSchema = z.object({
  email: z.string().email("Adresse e-mail invalide."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = NewsletterSchema.parse(body);

    const record = {
      email: validatedData.email,
    };

    let savedRecord = null;

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from("newsletter")
        .insert([record])
        .select()
        .single();

      if (error) {
        throw error;
      }
      savedRecord = data;
    } else {
      // Fallback mock insert
      savedRecord = mockDb.insert("newsletter", record);
    }

    return NextResponse.json({ success: true, record: savedRecord });
  } catch (error: any) {
    console.error("Newsletter API Route Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    return NextResponse.json({ error: "Une erreur est survenue lors de l'abonnement." }, { status: 500 });
  }
}
