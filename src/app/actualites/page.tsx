"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Calendar, ChevronRight, MessageSquare, Rss, ArrowUpRight, Award, Phone, Compass } from "lucide-react";
import { motion } from "framer-motion";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

const articlesData = [
  {
    id: "art-1",
    titre: "Partenariat d'excellence: Fondation Horizon × KTE",
    date: "04 Avr 2026",
    categorie: "Partenariats",
    excerpt: "La Fondation Horizon s'allie avec Kimia Events Team pour financer 10 bourses d'études complètes pour l'année universitaire 2026-2027.",
    content: "C'est officiel ! Kimia Events Team et la prestigieuse Fondation Horizon ont signé un partenariat historique ce 04 Avril 2026 à Pointe-Noire. Cette alliance stratégique vise à soutenir l'excellence académique des jeunes de Pointe-Noire en finançant l'intégralité des frais de scolarité de nos 10 lauréats du Gala des Bacheliers. KTE continue de bâtir des ponts solides entre tes rêves et la réalité.",
    badgeColor: "green" as const,
  },
  {
    id: "art-2",
    titre: "Bilan du Gala des Bacheliers - Édition 3 (2024)",
    date: "15 Août 2024",
    categorie: "Gala",
    excerpt: "Retour en images et en chiffres sur la troisième édition du Gala qui a réuni plus de 450 bacheliers de la République du Congo.",
    content: "Une ambiance majestueuse, des bacheliers élégants et surtout, 8 bourses d'études octroyées en direct. L'édition 3 du Gala des Bacheliers a marqué les esprits. Les lauréats témoignent de l'impact de cet accompagnement dans leur entrée dans la vie universitaire. Félicitations à tous les participants !",
    badgeColor: "gold" as const,
  },
  {
    id: "art-3",
    titre: "La Caravane KTE fait escale à Mvou-Mvou",
    date: "8 Fév 2026",
    categorie: "Caravane",
    excerpt: "Plus de 1200 élèves des lycées publics et privés de l'arrondissement 3 Mvou-Mvou ont bénéficié de nos ateliers d'orientation gratuits.",
    content: "Le samedi 8 Février 2026, l'équipe mobile de KTE s'est installée dans l'arrondissement 3 de Pointe-Noire. Au programme: ateliers sur le choix de filières, présentation des métiers d'avenir, et entretiens d'orientation personnalisés. Un grand merci à la Mairie de Mvou-Mvou et aux proviseurs partenaires pour leur accueil !",
    badgeColor: "outline" as const,
  },
  {
    id: "art-4",
    titre: "Bourses Hilaire Mounthault 2026 : Inscris-toi !",
    date: "12 Avr 2026",
    categorie: "Partenariats",
    excerpt: "Le programme spécial de bourses académiques en partenariat avec la famille Hilaire Mounthault est ouvert aux bacheliers de Pointe-Noire.",
    content: "Nouvelle opportunité en or pour la jeunesse congolaise. Les candidatures pour les Bourses d'études Hilaire Mounthault sont officiellement lancées. Ce programme offre une prise en charge complète pour des formations spécialisées en Business, Management et Sciences. Dépose ton dossier avant fin mai !",
    badgeColor: "green" as const,
  },
  {
    id: "art-5",
    titre: "KTE s'associe aux Médias locaux pour l'Orientation",
    date: "20 Fév 2026",
    categorie: "Médias",
    excerpt: "Une nouvelle émission de radio bi-hebdomadaire sur la TNT pour conseiller les lycéens de Pointe-Noire.",
    content: "À partir de fin février, rejoins les experts KTE sur les ondes radio et TV tous les mardis et jeudis à 18h00. Nous décrypterons en direct les erreurs fréquentes dans la rédaction des dossiers académiques de bourses.",
    badgeColor: "secondary" as const,
  },
  {
    id: "art-6",
    titre: "Lancement officiel de la 5ème Édition du Gala",
    date: "01 Mai 2026",
    categorie: "Gala",
    excerpt: "Découvre les coulisses de la planification de notre soirée anniversaire de prestige de Juin 2026.",
    content: "Cette année est spéciale. Pour célébrer nos 5 ans de service d'orientation à Pointe-Noire, le Gala verra la participation de VIP internationaux de renommée mondiale. Prépare ton smoking et ta robe chic !",
    badgeColor: "gold" as const,
  }
];

const categoryPills = ["Tous", "Gala", "Caravane", "JPO", "Partenariats", "Médias"];

export default function ActualitesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { toast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        toast({
          title: "Abonnement réussi ! 📧",
          description: "Tu es inscrit aux alertes KTE.",
          variant: "success",
        });
        setEmail("");
      } else {
        throw new Error();
      }
    } catch {
      toast({
        title: "Oups !",
        description: "Impossible de s'abonner pour le moment.",
        variant: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Client-side filtering logic
  const filteredArticles = articlesData.filter((article) => {
    const matchesSearch = article.titre.toLowerCase().includes(search.toLowerCase()) ||
                          article.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "Tous" || article.categorie.toLowerCase() === activeCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const featuredArticle = articlesData[0];

  return (
    <div className="w-full bg-background min-h-screen text-foreground overflow-x-hidden flex flex-col pt-20">
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-8 py-12">
        {/* SECTION 1: HERO MINIMAL & FILTERS */}
        <div className="flex flex-col space-y-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold tracking-widest text-primary uppercase">Média d'Orientation</span>
              <h1 className="font-serif text-3xl md:text-5xl font-extrabold text-foreground mt-2">Actualités</h1>
              <div className="w-10 h-0.5 bg-primary mt-2" />
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:max-w-xs">
              <Input
                placeholder="Rechercher un article..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 h-10 text-xs bg-card border-border/15"
              />
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          {/* Filter badges */}
          <div className="flex flex-wrap items-center gap-2">
            {categoryPills.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="focus:outline-none cursor-pointer"
              >
                <Badge
                  variant={activeCategory === cat ? "gold" : "secondary"}
                  className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all"
                >
                  {cat}
                </Badge>
              </button>
            ))}
          </div>
        </div>

        {/* SECTION 2: FEATURED ARTICLE */}
        {activeCategory === "Tous" && !search && (
          <div className="mb-16">
            <Card hoverEffect={true} className="border-border/15 overflow-hidden bg-card/50">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
                {/* Image block */}
                <div className="lg:col-span-6 relative aspect-video lg:aspect-auto min-h-[300px] bg-zinc-950 flex items-center justify-center p-8 text-primary/10 border-b lg:border-b-0 lg:border-r border-border/10">
                  <div className="absolute inset-0 bg-black/60 z-10" />
                  <Compass className="h-24 w-24 animate-pulse-ring" />
                  <div className="absolute top-4 left-4 z-20">
                    <Badge variant="green" className="text-[10px] uppercase font-bold tracking-widest bg-[#1D9E75] text-white">
                      À la Une
                    </Badge>
                  </div>
                </div>

                {/* Content block */}
                <CardContent className="lg:col-span-6 p-8 flex flex-col justify-center space-y-4">
                  <div className="flex items-center gap-3">
                    <Badge variant="green" className="text-[10px] uppercase tracking-wider">
                      {featuredArticle.categorie}
                    </Badge>
                    <span className="text-xs text-muted-foreground font-semibold flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {featuredArticle.date}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl md:text-3xl font-bold leading-tight">
                    {featuredArticle.titre}
                  </h2>

                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="pt-4 border-t border-border/10">
                    <Link href={`#${featuredArticle.id}`} className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:text-[#E8C84D] transition-colors group">
                      <span>Lire l'article complet</span>
                      <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        )}

        {/* SECTION 3: ARTICLES GRID & SIDEBAR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Grid list */}
          <div className="lg:col-span-8 flex flex-col space-y-8">
            {filteredArticles.length === 0 ? (
              <div className="text-center py-16 p-8 bg-[#141414] border border-border/10 rounded-2xl">
                <p className="text-sm text-muted-foreground font-semibold">Aucun article ne correspond à votre recherche.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredArticles.map((article) => (
                  <Card key={article.id} id={article.id} hoverEffect={true} className="border-border/10 flex flex-col justify-between h-full scroll-mt-24">
                    <div className="aspect-video relative overflow-hidden bg-zinc-950 flex items-center justify-center p-6 text-primary/10 border-b border-border/10">
                      <div className="absolute inset-0 bg-black/60 z-10" />
                      <Rss className="h-12 w-12" />
                      <div className="absolute top-4 left-4 z-20">
                        <span className="font-mono text-[9px] text-primary/30">KTE_ARCHIVE</span>
                      </div>
                    </div>
                    <CardHeader className="p-5 pb-3">
                      <div className="flex items-center gap-3">
                        <Badge variant={article.badgeColor} className="text-[9px] uppercase tracking-wider font-bold">
                          {article.categorie}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground font-medium">{article.date}</span>
                      </div>
                      <CardTitle className="font-serif text-base font-bold mt-3 leading-snug line-clamp-2">
                        {article.titre}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 pt-0 text-xs text-muted-foreground leading-relaxed flex-1">
                      <p className="line-clamp-3">{article.excerpt}</p>
                      {/* Subcontent block hidden in excerpt but visual if anchored */}
                      <p className="mt-3 text-foreground/80 font-medium hidden target:block">
                        {article.content}
                      </p>
                    </CardContent>
                    <CardContent className="p-5 pt-0 border-t border-border/5 mt-3 flex justify-between items-center shrink-0">
                      <Link href={`#${article.id}`} className="inline-flex items-center gap-0.5 text-xs font-bold text-primary hover:text-[#E8C84D] transition-colors group">
                        <span>Voir l'annonce</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Load More Button */}
            {filteredArticles.length > 0 && (
              <div className="text-center pt-4">
                <Button variant="outline" size="pill" onClick={() => {
                  toast({
                    title: "Pas d'autres articles",
                    description: "Tu as déjà lu toutes les annonces publiées par KTE !",
                    variant: "default"
                  });
                }} className="px-8 font-bold">
                  CHARGER PLUS D'ACTUALITÉS
                </Button>
              </div>
            )}
          </div>

          {/* Right Column: Sidebar */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            {/* Box 1: Events Calendar */}
            <Card hoverEffect={false} className="border-border/10 bg-card/65">
              <CardHeader className="p-6 pb-3">
                <CardTitle className="font-serif text-lg font-bold text-primary flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Agenda 2026
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0 space-y-4 text-xs">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h5 className="font-serif text-sm font-bold text-foreground">Caravanes dans les Lycées</h5>
                    <p className="text-muted-foreground mt-0.5">Ateliers mobiles d'orientation gratuits.</p>
                  </div>
                  <Badge variant="green" className="shrink-0 text-[8px] uppercase">En cours</Badge>
                </div>
                <div className="h-px bg-border/5" />
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h5 className="font-serif text-sm font-bold text-foreground">Journées Portes Ouvertes</h5>
                    <p className="text-muted-foreground mt-0.5">Immersion dans 4 pôles métiers.</p>
                  </div>
                  <Badge variant="outline" className="shrink-0 text-[8px] uppercase">Avr-Mai</Badge>
                </div>
                <div className="h-px bg-border/5" />
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h5 className="font-serif text-sm font-bold text-foreground">GALA DES BACHELIERS</h5>
                    <p className="text-muted-foreground mt-0.5">Soirée prestige solennelle de bourses.</p>
                  </div>
                  <Badge variant="gold" className="shrink-0 text-[8px] uppercase">28 Juin</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Box 2: Newsletter form */}
            <Card hoverEffect={false} className="border-border/15 bg-[#141414] shadow-2xl">
              <CardHeader className="p-6 pb-3">
                <CardTitle className="font-serif text-lg font-bold text-primary flex items-center gap-2">
                  <Rss className="h-5 w-5" />
                  Newsletter KTE
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0 space-y-3">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Abonne-toi pour recevoir en direct les nouvelles offres de bourses gratuites et communiqués officiels par e-mail.
                </p>
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <Input
                    type="email"
                    placeholder="Ton adresse e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10 text-xs bg-[#0F0F0F] border-border/15"
                    required
                  />
                  <Button type="submit" disabled={isSubmitting} className="w-full h-10 text-xs rounded-xl font-bold uppercase tracking-wider">
                    {isSubmitting ? "Inscription..." : "M'INSCRIRE AUX ALERTES"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Box 3: WhatsApp Support */}
            <Card hoverEffect={false} className="border-border/10 bg-card/65 text-center">
              <CardContent className="p-6 space-y-4">
                <MessageSquare className="h-8 w-8 text-[#1D9E75] mx-auto animate-bounce" />
                <h4 className="font-serif text-sm font-bold">Un doute sur ton orientation ?</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Nos coachs d'orientation te répondent directement sur WhatsApp pour t'aider à finaliser tes dossiers scolaires.
                </p>
                <a
                  href="https://wa.me/242053287181"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D9E75] hover:bg-[#25bc8d] text-[#F5F0E8] py-2.5 text-xs font-bold transition-all shadow-[0_4px_10px_rgba(29,158,117,0.25)]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Écrire sur WhatsApp</span>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
