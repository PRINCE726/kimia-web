"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Send, MessageSquare } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useToast } from "./ui/toast";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        toast({
          title: "Inscription réussie !",
          description: "Tu recevras désormais nos actualités et alertes d'orientation.",
          variant: "success",
        });
        setEmail("");
      } else {
        throw new Error(data.error || "Une erreur est survenue.");
      }
    } catch (err: any) {
      toast({
        title: "Oups !",
        description: err.message || "Impossible de s'abonner pour le moment.",
        variant: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="w-full bg-[#050505] border-t border-t-primary/30 pt-16 pb-8 text-foreground/90">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Info & Contact */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary p-0.5 shadow-[0_0_10px_rgba(212,175,55,0.3)]">
                <span className="font-serif text-base font-extrabold text-[#080808]">K</span>
              </div>
              <span className="font-serif text-lg font-bold tracking-wider text-foreground">
                KIMIA EVENTS TEAM
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              L'excellence événementielle, la sérénité en plus. Orientation académique et bourses d'études pour la jeunesse congolaise.
            </p>
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>Pointe-Noire, République du Congo</span>
              </div>
              <a
                href="tel:+242053287181"
                className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span>+242 05 328 7181</span>
              </a>
              <a
                href="mailto:kimiapriméevents@gmail.com"
                className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span>kimiapriméevents@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase border-b border-border/20 pb-2">
              Liens utiles
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/#agence" className="hover:text-primary transition-colors">
                  L'Agence
                </Link>
              </li>
              <li>
                <Link href="/gala" className="hover:text-primary transition-colors">
                  Gala 2026
                </Link>
              </li>
              <li>
                <Link href="/caravane" className="hover:text-primary transition-colors">
                  Caravanes
                </Link>
              </li>
              <li>
                <Link href="/jpo" className="hover:text-primary transition-colors">
                  JPO Métiers
                </Link>
              </li>
              <li>
                <Link href="/actualites" className="hover:text-primary transition-colors">
                  Actualités
                </Link>
              </li>
              <li>
                <Link href="/#partenaires" className="hover:text-primary transition-colors">
                  Partenaires
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-primary transition-colors text-xs opacity-50">
                  Admin Code
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase border-b border-border/20 pb-2">
              Alerte Orientation
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Inscris ton e-mail pour ne rien rater des caravanes gratuites, dates de bourses et événements d'orientation.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full">
              <Input
                type="email"
                placeholder="Ton adresse e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 text-xs bg-[#101010] border-border/15"
                required
              />
              <Button type="submit" size="icon" className="shrink-0 h-10 w-10" disabled={isLoading}>
                <Send className="h-4 w-4 text-[#080808]" />
              </Button>
            </form>
          </div>

          {/* Column 4: WhatsApp CTA */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase border-b border-border/20 pb-2">
              Assistance direct
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Une question urgente sur ton avenir, le gala, ou une bourse ? Écris-nous directement sur WhatsApp.
            </p>
            <a
              href="https://wa.me/242053287181"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D9E75] hover:bg-[#25bc8d] text-[#F5F0E8] py-3 text-sm font-bold tracking-wide transition-all shadow-[0_4px_20px_rgba(29,158,117,0.3)] hover:scale-[1.02] cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              <span>Contacter via WhatsApp</span>
            </a>

            {/* Social Icons row */}
            <div className="flex items-center gap-3 pt-2">
              {/* Facebook */}
              <a
                href="https://facebook.com/KimiaPrimeEvents"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-[#141414] hover:bg-primary/25 border border-border/10 rounded-full hover:text-primary transition-all text-muted-foreground"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="#"
                className="p-2 bg-[#141414] hover:bg-primary/25 border border-border/10 rounded-full hover:text-primary transition-all text-muted-foreground"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              {/* TikTok */}
              <a
                href="#"
                className="p-2 bg-[#141414] hover:bg-primary/25 border border-border/10 rounded-full hover:text-primary transition-all text-muted-foreground"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.94-1.74-.22-.21-.42-.45-.61-.7v5.13c.05 1.9-.45 3.86-1.57 5.34-1.5 2-4.05 3.09-6.51 2.8-2.66-.23-5.01-1.99-5.96-4.52C2.88 13.9 3.51 10.7 5.56 9.07c1.55-1.29 3.69-1.7 5.72-1.12.01 1.43 0 2.87.01 4.3-1.09-.43-2.39-.17-3.19.63-.84.81-1 2.1-.4 3.08.67 1.14 2.12 1.66 3.32 1.18 1.13-.42 1.83-1.59 1.8-2.8V.02z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="border-t border-t-border/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground text-center md:text-left">
            © 2026 Kimia Events Team. Tous droits réservés.
          </div>
          <div className="font-serif text-sm italic text-primary text-center md:text-right">
            "L'avenir commence ici."
          </div>
        </div>
      </div>
    </footer>
  );
}
