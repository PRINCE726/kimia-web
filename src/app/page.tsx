"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  ChevronRight,
  GraduationCap,
  Sparkles,
  Play,
  Users,
  Compass,
  ArrowUpRight,
  Building,
  HeartHandshake
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";


// Mock articles data matching the supabase seeds
const articlesData = [
  {
    id: "art-1",
    titre: "Partenariat d'excellence: Fondation Horizon × KTE",
    date: "04 Avr 2026",
    categorie: "Partenariats",
    excerpt: "La Fondation Horizon s'allie avec Kimia Events Team pour financer 10 bourses d'études complètes pour l'année universitaire 2026-2027.",
    image: "/placeholder-horizon.webp",
    badgeColor: "green"
  },
  {
    id: "art-2",
    titre: "Bilan du Gala des Bacheliers - Édition 3 (2024)",
    date: "Août 2024",
    categorie: "Gala",
    excerpt: "Retour en images et en chiffres sur la troisième édition du Gala qui a réuni plus de 450 bacheliers de la République du Congo.",
    image: "/placeholder-gdb3.webp",
    badgeColor: "gold"
  },
  {
    id: "art-3",
    titre: "La Caravane KTE fait escale à Mvou-Mvou",
    date: "8 Fév 2026",
    categorie: "Caravane",
    excerpt: "Plus de 1200 élèves des lycées publics et privés de l'arrondissement 3 Mvou-Mvou ont bénéficié de nos ateliers d'orientation gratuits.",
    image: "/placeholder-mvoumvou.webp",
    badgeColor: "outline"
  },
  {
    id: "art-4",
    titre: "Bourses Hilaire Mounthault 2026 : Inscris-toi !",
    date: "Avr 2026",
    categorie: "Partenariats",
    excerpt: "Le programme spécial de bourses académiques en partenariat avec la famille Hilaire Mounthault est ouvert aux bacheliers de Pointe-Noire.",
    image: "/placeholder-mounthault.webp",
    badgeColor: "green"
  }
];

// Split sticky gallery photos data
const galaPhotos = [
  {
    id: 1,
    url: "/placeholder-gallery1.webp",
    badge: "Networking VIP",
    badgeVar: "green" as const,
    title: "Construis ton réseau",
    sub: "Rencontre des décideurs et mentors",
  },
  {
    id: 2,
    url: "/placeholder-gallery2.webp",
    badge: "Distinctions",
    badgeVar: "outline" as const,
    title: "Ton mérite récompensé",
    sub: "10+ bourses octroyées",
  },
  {
    id: 3,
    url: "/placeholder-gallery3.webp",
    badge: "Soirée Prestige",
    badgeVar: "destructive" as const,
    title: "Une nuit inoubliable",
    sub: "Dîner · Artistes · Tombola",
  },
  {
    id: 4,
    url: "/placeholder-gallery4.webp",
    badge: "Networking",
    badgeVar: "green" as const,
    title: "500+ participants réunis",
    sub: "La jeunesse de Pointe-Noire",
  },
  {
    id: 5,
    url: "/placeholder-gallery5.webp",
    badge: "Grande Tombola",
    badgeVar: "destructive" as const,
    title: "Des lots qui changent des vies",
    sub: "Laptop · Tablette · Smartphone",
  },
];

export default function LandingPage() {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [activeArticleIdx, setActiveArticleIdx] = useState(0);

  // Split Sticky Slideshow auto-advance (4 seconds)
  useEffect(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setActivePhotoIdx((prev) => (prev + 1) % galaPhotos.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [activePhotoIdx]);

  // Linear progression for the slider progress bar
  useEffect(() => {
    const step = 2.5; // 100% / (4000ms / 100ms) = 2.5% per 100ms
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + step;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [activePhotoIdx]);

  const activeArticle = articlesData[activeArticleIdx];

  return (
    <div className="w-full bg-background min-h-screen text-foreground overflow-x-hidden flex flex-col">
      <Navbar />

      <main className="flex-1 w-full">
        {/* SECTION 1: HERO */}
        <section className="relative min-h-screen w-full flex items-center justify-center py-20 overflow-hidden">
          {/* Split Background 50/50 */}
          <div className="absolute inset-0 w-full h-full flex flex-col lg:flex-row z-0">
            {/* Left background image */}
            <div className="w-full lg:w-1/2 h-1/2 lg:h-full relative">
              <div className="absolute inset-0 bg-[#080808]/70 lg:bg-[#080808]/65 z-10" />
              <div className="w-full h-full bg-gradient-to-br from-neutral-900 to-neutral-800 flex items-center justify-center">
                {/* SVG Mock scene 1 */}
                <svg className="w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(212,175,55,0.15)" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
            </div>
            {/* Right background image */}
            <div className="w-full lg:w-1/2 h-1/2 lg:h-full relative">
              <div className="absolute inset-0 bg-[#080808]/80 lg:bg-[#080808]/70 z-10" />
              <div className="w-full h-full bg-gradient-to-tr from-neutral-900 to-zinc-900 flex items-center justify-center">
                {/* SVG Mock scene 2 */}
                <svg className="w-full h-full opacity-25" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50%" cy="50%" r="40%" fill="none" stroke="rgba(212,175,55,0.05)" strokeWidth="2" />
                  <circle cx="50%" cy="50%" r="20%" fill="none" stroke="rgba(212,175,55,0.08)" strokeWidth="1" strokeDasharray="5,5" />
                </svg>
              </div>
            </div>
          </div>

          {/* Centered Content */}
          <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 text-center flex flex-col items-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <Badge variant="outline" className="px-4 py-1.5 text-xs md:text-sm tracking-wider uppercase bg-[#141414]/90 border-primary/40 text-primary shadow-[0_0_15px_rgba(212,175,55,0.15)] animate-pulse">
                ✨ 5ème Édition · Juin 2026 · Pointe-Noire
              </Badge>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl md:text-6xl lg:text-7xl font-extrabold text-[#F5F0E8] leading-[1.1] mb-6 tracking-tight"
            >
              TON BAC EST OBTENU.
              <br />
              <span className="bg-gradient-to-r from-gold via-[#e8c84d] to-gold bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(212,175,55,0.15)]">
                TON AVENIR COMMENCE ICI.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base md:text-xl text-[#888888] max-w-2xl mb-10 leading-relaxed font-normal"
            >
              Orientation gratuite, bourses d'études prestigieuses et réseau professionnel d'élite — pour tous les bacheliers ambitieux de Pointe-Noire.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto"
            >
              <Link href="/#agence" className="w-full sm:w-auto">
                <Button size="pill" variant="default" className="w-full text-center py-4 font-bold shadow-[0_6px_25px_rgba(212,175,55,0.3)]">
                  DÉCOUVRIR NOS ÉVÉNEMENTS
                </Button>
              </Link>
              <Link href="/gala" className="w-full sm:w-auto">
                <Button size="pill" variant="outline" className="w-full text-center py-4 font-bold">
                  JE VEUX MA PLACE AU GALA
                </Button>
              </Link>
            </motion.div>

            {/* Stat Pills */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-4 md:gap-6 bg-[#141414]/70 backdrop-blur-md px-6 py-4 rounded-2xl border border-border/10 shadow-2xl"
            >
              <div className="flex items-center gap-2 px-3 py-1">
                <GraduationCap className="h-5 w-5 text-primary" />
                <span className="text-sm font-bold text-foreground">5000+ Bacheliers orientés</span>
              </div>
              <div className="h-4 w-px bg-border/20 hidden md:block" />
              <div className="flex items-center gap-2 px-3 py-1">
                <Users className="h-5 w-5 text-[#1D9E75]" />
                <span className="text-sm font-bold text-foreground">100+ Intervenants clés</span>
              </div>
              <div className="h-4 w-px bg-border/20 hidden md:block" />
              <div className="flex items-center gap-2 px-3 py-1">
                <Award className="h-5 w-5 text-[#C4622D]" />
                <span className="text-sm font-bold text-foreground">4 Éditions réussies</span>
              </div>
            </motion.div>
          </div>

          {/* Animated Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
            <span className="text-[10px] tracking-widest uppercase font-bold text-muted-foreground">Scroll</span>
            <div className="w-6 h-10 border border-border/40 rounded-full flex justify-center p-1.5">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 bg-primary rounded-full"
              />
            </div>
          </div>
        </section>

        {/* SECTION 2: L'AGENCE */}
        <section id="agence" className="w-full py-24 bg-[#0F0F0F] relative">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left Column */}
              <div className="flex flex-col space-y-6">
                <div className="flex items-center gap-2">
                  <span className="h-px w-8 bg-primary" />
                  <span className="text-xs font-bold tracking-widest text-primary uppercase">
                    Qui sommes-nous ?
                  </span>
                </div>
                <h2 className="font-serif text-3xl md:text-5xl font-bold leading-tight">
                  On croit en toi.
                  <br />
                  <span className="text-primary">Et on passe à l'action.</span>
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  KTE c'est bien plus qu'une agence événementielle d'orientation. C'est une équipe dévouée et dynamique qui se déplace dans tes lycées de Pointe-Noire, conçoit des forums interactifs, organise des galas d'excellence de prestige et t'ouvre des opportunités académiques locales et internationales uniques.
                </p>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Depuis 2021, nous accompagnons les bacheliers ambitieux vers leur réussite universitaire et professionnelle, en créant des passerelles concrètes avec des universités partenaires, des directeurs et des bourses d'études.
                </p>
                <div className="pt-4">
                  <Link href="/#contact">
                    <Button variant="outline" size="pill">
                      Notre histoire →
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right Column: 2x2 cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Card 1 */}
                <Card className="hover:border-primary/40 transition-all duration-300">
                  <CardContent className="p-8 flex flex-col space-y-4">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-xl">
                      ⭐
                    </div>
                    <h3 className="font-serif text-xl font-bold">Événements Prestige</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Galas VIP, cérémonies prestigieuses de remises de prix et soirées de réseautage d'élite pour les bacheliers.
                    </p>
                  </CardContent>
                </Card>

                {/* Card 2 */}
                <Card className="hover:border-[#1D9E75]/40 transition-all duration-300">
                  <CardContent className="p-8 flex flex-col space-y-4">
                    <div className="h-10 w-10 rounded-xl bg-[#1D9E75]/10 border border-[#1D9E75]/20 flex items-center justify-center text-[#1D9E75] text-xl">
                      💼
                    </div>
                    <h3 className="font-serif text-xl font-bold">Corporate</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Séminaires professionnels, conférences thématiques, forums d'entreprises et remises de diplômes.
                    </p>
                  </CardContent>
                </Card>

                {/* Card 3 */}
                <Card className="hover:border-[#C4622D]/40 transition-all duration-300">
                  <CardContent className="p-8 flex flex-col space-y-4">
                    <div className="h-10 w-10 rounded-xl bg-[#C4622D]/10 border border-[#C4622D]/20 flex items-center justify-center text-[#C4622D] text-xl">
                      🎓
                    </div>
                    <h3 className="font-serif text-xl font-bold">Orientation</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Caravanes dans les lycées, Journées Portes Ouvertes, conseils personnalisés et accompagnement de dossiers.
                    </p>
                  </CardContent>
                </Card>

                {/* Card 4 */}
                <Card className="hover:border-primary/40 transition-all duration-300">
                  <CardContent className="p-8 flex flex-col space-y-4">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-xl">
                      ✨
                    </div>
                    <h3 className="font-serif text-xl font-bold">Traiteur & Design</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Scénographie raffinée, décorations de prestige et restauration haut de gamme pour tous nos événements.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: GALA (SPLIT STICKY) */}
        <section className="w-full bg-[#080808] border-t border-border/10 relative">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="flex flex-col lg:flex-row min-h-screen relative">
              {/* Left column - Sticky */}
              <div className="w-full lg:w-1/2 py-20 lg:py-0 lg:h-screen lg:sticky lg:top-0 flex flex-col justify-center space-y-8 pr-0 lg:pr-12">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="px-3 py-1 text-xs border-primary/30 text-primary uppercase">
                    🏆 Événement Signature · 5ème Édition
                  </Badge>
                </div>

                <h2 className="font-serif text-3xl md:text-5xl font-bold leading-tight">
                  La soirée qui récompense
                  <br />
                  <span className="text-primary">les meilleurs bacheliers.</span>
                </h2>

                <div className="text-lg font-bold text-primary tracking-wide">
                  📅 Juin 2026 · 📍 Pointe-Noire
                </div>

                <div className="w-10 h-0.5 bg-primary" />

                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  10 bourses d'études universitaires offertes. Des lots technologiques exceptionnels. Une opportunité incroyable de te créer un réseau d'élite avec des directeurs d'écoles et mentors d'entreprises. Une nuit inoubliable que tu vas adorer.
                </p>

                {/* Features list */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🏆</span>
                    <span className="text-sm font-semibold text-[#F5F0E8]">10+ Bourses d'études gratuites octroyées</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🎭</span>
                    <span className="text-sm font-semibold text-[#F5F0E8]">Dîner de gala prestige & Concert d'artistes</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">🎁</span>
                    <span className="text-sm font-semibold text-[#F5F0E8]">Tombola géante: Laptop · Tablette · Smartphone</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link href="/gala">
                    <Button variant="default" size="pill">
                      JE VEUX MA PLACE AU GALA
                    </Button>
                  </Link>
                  <Link href="/gala" className="inline-flex items-center text-sm font-bold text-primary hover:text-[#E8C84D] transition-colors py-3 px-4">
                    En savoir plus →
                  </Link>
                </div>
              </div>

              {/* Right column - Photo gallery slideshow */}
              <div className="w-full lg:w-1/2 py-12 lg:py-20 flex flex-col justify-center items-center">
                <div className="relative w-full max-w-md aspect-[4/3] rounded-2xl border border-border/20 overflow-hidden shadow-2xl bg-zinc-900 group">
                  {/* Backdrop mock elements inside photo frame */}
                  <div className="absolute inset-0 bg-[#080808]/40 z-10" />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePhotoIdx}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0 w-full h-full flex flex-col justify-end p-6"
                    >
                      {/* Grid representation backdrop */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-10" />
                      
                      {/* Simulated Gallery Photo */}
                      <div className="absolute inset-0 flex items-center justify-center text-primary/10">
                        <Compass className="h-32 w-32 animate-pulse-ring" />
                      </div>

                      {/* Content panel above gradient */}
                      <div className="relative z-20 space-y-3">
                        <div>
                          <Badge variant={galaPhotos[activePhotoIdx].badgeVar} className="px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider">
                            {galaPhotos[activePhotoIdx].badge}
                          </Badge>
                        </div>
                        <h3 className="font-serif text-2xl font-bold text-foreground leading-tight">
                          {galaPhotos[activePhotoIdx].title}
                        </h3>
                        <p className="text-xs text-muted-foreground font-medium">
                          {galaPhotos[activePhotoIdx].sub}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Dot Nav overlay inside frame */}
                  <div className="absolute top-4 right-4 z-20 flex gap-1.5 bg-black/60 px-3 py-1.5 rounded-full">
                    {galaPhotos.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActivePhotoIdx(i)}
                        className={cn(
                          "h-2 w-2 rounded-full transition-all duration-300",
                          {
                            "bg-primary w-4": i === activePhotoIdx,
                            "bg-white/40": i !== activePhotoIdx,
                          }
                        )}
                      />
                    ))}
                  </div>
                </div>

                {/* Progress Bar below Photo */}
                <div className="w-full max-w-md mt-4 space-y-3">
                  <div className="w-full h-1 bg-[#141414] rounded-full overflow-hidden">
                    <motion.div
                      animate={{ width: `${progress}%` }}
                      transition={{ ease: "linear" }}
                      className="h-full bg-primary"
                    />
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground font-semibold">
                      Photo {activePhotoIdx + 1} de {galaPhotos.length}
                    </span>
                    <a
                      href="https://facebook.com/KimiaPrimeEvents"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                    >
                      <Play className="h-3 w-3 fill-primary text-primary" />
                      <span>Voir le récap GDB Édition 3</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: CARAVANE */}
        <section className="w-full py-24 bg-[#0F0F0F]">
          {/* Part 1: Full-width hero panel */}
          <div className="max-w-7xl mx-auto px-6 md:px-8 mb-16">
            <div className="relative w-full aspect-[21/9] md:aspect-[16/7] rounded-3xl overflow-hidden border border-border/20 shadow-2xl bg-zinc-950 flex items-end p-8 md:p-16">
              {/* Panorama Backdrop Grid */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
              <div className="absolute inset-0 bg-[#080808]/30 z-0" />
              <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>

              {/* Title Content overlay */}
              <div className="relative z-20 space-y-4 max-w-xl">
                <div>
                  <Badge variant="green" className="px-3.5 py-1 text-xs uppercase font-bold tracking-widest bg-[#1D9E75]/15 border-[#1D9E75]/40 text-[#1D9E75]">
                    🏫 Déc–Fév · 100% Gratuit
                  </Badge>
                </div>
                <h2 className="font-serif text-3xl md:text-5xl font-extrabold text-[#F5F0E8] leading-tight">
                  On vient chez toi.
                  <br />
                  Dans ton lycée.{" "}
                  <span className="text-primary font-serif">Gratuitement.</span>
                </h2>
              </div>
            </div>
          </div>

          {/* Part 2: Split 45/55 details */}
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Team photo placeholder */}
              <div className="lg:col-span-5 relative flex justify-center">
                <div className="relative w-full max-w-sm aspect-[4/3] rounded-2xl overflow-hidden border border-border/20 shadow-2xl bg-zinc-900 p-8">
                  {/* Tech vector decoration */}
                  <div className="absolute top-2 left-2 text-xs font-mono text-primary/40">KTE_MOBILE_TEAM</div>
                  <div className="absolute -bottom-2 -right-2 text-primary/20">
                    <Compass className="h-36 w-36" />
                  </div>
                  <div className="w-full h-full flex flex-col justify-center items-center text-center space-y-2">
                    <HeartHandshake className="h-12 w-12 text-primary" />
                    <span className="font-serif text-lg font-bold">L'Équipe d'Orientation</span>
                    <span className="text-xs text-muted-foreground">Conseillers d'orientation, coachs certifiés et psychologues scolaires.</span>
                  </div>

                  {/* Gold corner accents */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />

                  {/* Floating badge */}
                  <div className="absolute -bottom-5 -left-5 bg-primary text-[#080808] px-4 py-3 rounded-2xl font-bold text-sm tracking-wide shadow-2xl border border-primary/50 animate-bounce">
                    🚀 20+ Lycées visités
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-7 flex flex-col space-y-6 lg:pl-6">
                <div className="flex items-center gap-2">
                  <span className="h-px w-8 bg-primary" />
                  <span className="text-xs font-bold tracking-widest text-primary uppercase">
                    C'est quoi la Caravane ?
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-bold leading-tight">
                  Tes conseillers d'orientation se
                  <br />
                  <span className="text-primary">déplacent dans ton établissement.</span>
                </h3>

                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Pas besoin de te tracasser pour aller chercher des informations. KTE vient à ta rencontre dans ta classe, en collaboration officielle et étroite avec la **Mairie Centrale de Pointe-Noire** ! Nous t'aidons à dissiper le stress du post-bac et à choisir tes études en toute confiance.
                </p>

                {/* Grid of features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-2.5">
                    <span className="text-primary mt-0.5">📍</span>
                    <span className="text-sm font-semibold text-foreground/80">Orientation personnalisée 100% gratuite</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#1D9E75] mt-0.5">🎓</span>
                    <span className="text-sm font-semibold text-foreground/80">Découverte filières locales & internationales</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#C4622D] mt-0.5">✈️</span>
                    <span className="text-sm font-semibold text-foreground/80">Infos bourses, visas & immigration académique</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-primary mt-0.5">🏫</span>
                    <span className="text-sm font-semibold text-foreground/80">Présent dans tous les arrondissements</span>
                  </div>
                </div>

                <div className="pt-4">
                  <Link href="/caravane">
                    <Button variant="default" size="pill">
                      FAIRE VENIR LA CARAVANE →
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: JPO CARDS */}
        <section className="w-full py-24 bg-background relative border-t border-border/10">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center">
              <Badge variant="outline" className="px-3.5 py-1 text-xs border-primary/30 text-primary uppercase mb-4 tracking-wider">
                ⚡ Avr–Mai 2026 · Places Limitées
              </Badge>
              <h2 className="font-serif text-3xl md:text-5xl font-bold leading-tight mb-4">
                Passe une journée entière
                <br />
                dans le métier de tes rêves.
                <br />
                <span className="text-primary font-serif">Avant de décider.</span>
              </h2>
              <p className="text-sm text-muted-foreground">
                Découvre notre concept unique de Journées Portes Ouvertes & Foire aux Métiers. 4 pôles d'excellence animés par des praticiens et experts en activité à Pointe-Noire.
              </p>
            </div>

            {/* Grid layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {/* Card 1: Santé */}
              <Card hoverEffect={true} className="border-border/15">
                <div className="w-full aspect-[16/9] relative overflow-hidden bg-neutral-900 rounded-t-2xl flex items-center justify-center p-8 text-center text-primary/10">
                  <div className="absolute inset-0 bg-black/60 z-10" />
                  <span className="text-7xl relative z-20">🩺</span>
                  <div className="absolute top-4 right-4 z-20">
                    <Badge variant="destructive" className="text-[10px] tracking-wider uppercase font-bold">
                      Places limitées
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🩺</span>
                    <h3 className="font-serif text-xl font-bold">Pôle Santé</h3>
                  </div>
                  <div className="text-xs font-semibold text-[#1D9E75] uppercase tracking-wider">
                    Médecine · Pharmacie · Soins
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed h-10">
                    Passe une journée en immersion avec des médecins de Pointe-Noire. Découvre la réalité pratique et les formations locales et étrangères d'avenir.
                  </p>
                  <div className="h-px bg-border/20" />
                  <ul className="text-xs space-y-2 text-foreground/80 font-medium">
                    <li className="flex items-center gap-2">
                      <span className="text-primary">•</span> Présentation des filières médicales
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">•</span> Témoignages poignants de praticiens
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">•</span> Visite d'une clinique privée partenaire
                    </li>
                  </ul>
                  <div className="flex gap-3 pt-2">
                    <Link href="/jpo#form" className="w-1/2">
                      <Button variant="default" size="sm" className="w-full text-xs">
                        S'inscrire
                      </Button>
                    </Link>
                    <Link href="/jpo" className="w-1/2">
                      <Button variant="outline" size="sm" className="w-full text-xs">
                        Voir le pôle
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Card 2: Tech */}
              <Card hoverEffect={true} className="border-border/15">
                <div className="w-full aspect-[16/9] relative overflow-hidden bg-neutral-900 rounded-t-2xl flex items-center justify-center p-8 text-center text-primary/10">
                  <div className="absolute inset-0 bg-black/60 z-10" />
                  <span className="text-7xl relative z-20">💻</span>
                  <div className="absolute top-4 right-4 z-20">
                    <Badge variant="destructive" className="text-[10px] tracking-wider uppercase font-bold">
                      Places limitées
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">💻</span>
                    <h3 className="font-serif text-xl font-bold">Tech & Innovation</h3>
                  </div>
                  <div className="text-xs font-semibold text-[#1D9E75] uppercase tracking-wider">
                    IA · Numérique · Ingénierie
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed h-10">
                    Explore les coulisses du numérique et du code avec des ingénieurs réseau, développeurs, experts IA et architectes système de renom.
                  </p>
                  <div className="h-px bg-border/20" />
                  <ul className="text-xs space-y-2 text-foreground/80 font-medium">
                    <li className="flex items-center gap-2">
                      <span className="text-primary">•</span> Introduction à l'intelligence artificielle
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">•</span> Démo en direct de projets & applications
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">•</span> Rencontres individuelles avec des codeurs
                    </li>
                  </ul>
                  <div className="flex gap-3 pt-2">
                    <Link href="/jpo#form" className="w-1/2">
                      <Button variant="default" size="sm" className="w-full text-xs">
                        S'inscrire
                      </Button>
                    </Link>
                    <Link href="/jpo" className="w-1/2">
                      <Button variant="outline" size="sm" className="w-full text-xs">
                        Voir le pôle
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Card 3: Arts */}
              <Card hoverEffect={true} className="border-border/15">
                <div className="w-full aspect-[16/9] relative overflow-hidden bg-neutral-900 rounded-t-2xl flex items-center justify-center p-8 text-center text-primary/10">
                  <div className="absolute inset-0 bg-black/60 z-10" />
                  <span className="text-7xl relative z-20">🎨</span>
                  <div className="absolute top-4 right-4 z-20">
                    <Badge variant="destructive" className="text-[10px] tracking-wider uppercase font-bold">
                      Places limitées
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎨</span>
                    <h3 className="font-serif text-xl font-bold">Arts & Design</h3>
                  </div>
                  <div className="text-xs font-semibold text-[#1D9E75] uppercase tracking-wider">
                    Architecture · Mode · Graphisme
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed h-10">
                    Immersion totale dans les métiers créatifs. Analyse les perspectives d'écoles prestigieuses et évalue ton portfolio en direct.
                  </p>
                  <div className="h-px bg-border/20" />
                  <ul className="text-xs space-y-2 text-foreground/80 font-medium">
                    <li className="flex items-center gap-2">
                      <span className="text-primary">•</span> Atelier de création et dessin en direct
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">•</span> Présentation des grandes écoles d'art
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">•</span> Masterclass: Débouchés & carrières
                    </li>
                  </ul>
                  <div className="flex gap-3 pt-2">
                    <Link href="/jpo#form" className="w-1/2">
                      <Button variant="default" size="sm" className="w-full text-xs">
                        S'inscrire
                      </Button>
                    </Link>
                    <Link href="/jpo" className="w-1/2">
                      <Button variant="outline" size="sm" className="w-full text-xs">
                        Voir le pôle
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Card 4: Business */}
              <Card hoverEffect={true} className="border-border/15">
                <div className="w-full aspect-[16/9] relative overflow-hidden bg-neutral-900 rounded-t-2xl flex items-center justify-center p-8 text-center text-primary/10">
                  <div className="absolute inset-0 bg-black/60 z-10" />
                  <span className="text-7xl relative z-20">⚖️</span>
                  <div className="absolute top-4 right-4 z-20">
                    <Badge variant="default" className="text-[10px] tracking-wider uppercase font-bold border-primary text-primary">
                      ⭐ Foire aux Métiers
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">⚖️</span>
                    <h3 className="font-serif text-xl font-bold">Business & Droit</h3>
                  </div>
                  <div className="text-xs font-semibold text-[#1D9E75] uppercase tracking-wider">
                    Gestion · Finance · Juridique
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed h-10">
                    Comprends le climat des affaires, du management de projets, et de la défense juridique. Rencontre des juges et entrepreneurs.
                  </p>
                  <div className="h-px bg-border/20" />
                  <ul className="text-xs space-y-2 text-foreground/80 font-medium">
                    <li className="flex items-center gap-2">
                      <span className="text-primary">•</span> Simulation interactive de création de startup
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">•</span> Présentation des filières droit & gestion
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">•</span> Conférence: Débouchés à Pointe-Noire
                    </li>
                  </ul>
                  <div className="flex gap-3 pt-2">
                    <Link href="/jpo#form" className="w-1/2">
                      <Button variant="default" size="sm" className="w-full text-xs">
                        S'inscrire
                      </Button>
                    </Link>
                    <Link href="/jpo" className="w-1/2">
                      <Button variant="outline" size="sm" className="w-full text-xs">
                        Voir le pôle
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Partner logos row */}
            <div className="w-full pt-10 border-t border-t-border/10 text-center">
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-6">
                Universités & Grandes Écoles Partenaires
              </p>
              <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-75">
                <span className="text-base font-serif font-extrabold tracking-widest text-[#F5F0E8] hover:text-primary transition-colors">
                  ISCOM
                </span>
                <span className="text-base font-serif font-extrabold tracking-widest text-[#F5F0E8] hover:text-primary transition-colors">
                  ESTM DAKAR
                </span>
                <span className="text-base font-serif font-extrabold tracking-widest text-[#F5F0E8] hover:text-primary transition-colors">
                  ARTA SCHOOL
                </span>
                <span className="text-base font-serif font-extrabold tracking-widest text-[#F5F0E8] hover:text-primary transition-colors">
                  MS DAMETIS
                </span>
                <span className="text-base font-serif font-extrabold tracking-widest text-[#F5F0E8] hover:text-primary transition-colors">
                  UNIVERSITY UNG
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: TIMELINE */}
        <section className="w-full py-24 bg-[#0F0F0F] relative">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="text-xs font-bold tracking-widest text-primary uppercase">
                Calendrier KTE 2026
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold mt-2">
                Le programme de l'année
              </h2>
            </div>

            {/* Desktop Horizontal Timeline */}
            <div className="hidden lg:block relative py-12">
              {/* Horizontal Gold Line */}
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/10 via-primary/60 to-primary/10 -translate-y-1/2 z-0" />

              <div className="grid grid-cols-5 gap-4 relative z-10">
                {/* Node 1 */}
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-6 w-6 rounded-full bg-[#0F0F0F] border-2 border-primary flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-primary">Déc / Fév</h4>
                    <p className="text-sm font-semibold text-foreground mt-1">Caravanes</p>
                    <p className="text-xs text-muted-foreground">Dans vos lycées</p>
                  </div>
                </div>

                {/* Node 2 */}
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-6 w-6 rounded-full bg-[#0F0F0F] border-2 border-primary flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-primary">Avr / Mai</h4>
                    <p className="text-sm font-semibold text-foreground mt-1">JPO Pôles</p>
                    <p className="text-xs text-muted-foreground">4 journées métiers</p>
                  </div>
                </div>

                {/* Node 3: GALA Highlighted */}
                <div className="flex flex-col items-center text-center space-y-4 -translate-y-6">
                  <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center animate-pulse-ring cursor-pointer">
                    <Award className="h-5 w-5 text-[#080808] font-bold" />
                  </div>
                  <div>
                    <span className="inline-flex rounded-full bg-[#1D9E75]/10 border border-[#1D9E75]/25 text-[#1D9E75] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide">
                      Majeur
                    </span>
                    <h4 className="font-serif text-xl font-black text-primary mt-1">Juin 2026</h4>
                    <p className="text-base font-bold text-[#F5F0E8] uppercase tracking-wide">GALA DES BACHELIERS</p>
                    <p className="text-xs text-[#1D9E75] font-semibold">5ème Édition Prestige</p>
                  </div>
                </div>

                {/* Node 4 */}
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-6 w-6 rounded-full bg-[#0F0F0F] border-2 border-primary flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-primary">Post-Gala</h4>
                    <p className="text-sm font-semibold text-foreground mt-1">Suivi & Bourses</p>
                    <p className="text-xs text-muted-foreground">Accompagnement continu</p>
                  </div>
                </div>

                {/* Node 5 */}
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="h-6 w-6 rounded-full bg-[#0F0F0F] border-2 border-primary flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-primary">Continu</h4>
                    <p className="text-sm font-semibold text-foreground mt-1">Réseau Alumni</p>
                    <p className="text-xs text-muted-foreground">Communauté d'élite KTE</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Vertical Timeline */}
            <div className="block lg:hidden relative pl-8 border-l border-l-primary/30 space-y-8">
              {/* Item 1 */}
              <div className="relative">
                <div className="absolute -left-[41px] top-1 h-6 w-6 rounded-full bg-[#0F0F0F] border-2 border-primary flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-primary">Déc / Fév 2026</h4>
                  <p className="text-sm font-bold text-foreground">Caravane de l'Orientation</p>
                  <p className="text-xs text-muted-foreground">Déplacement direct dans vos lycées.</p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="relative">
                <div className="absolute -left-[41px] top-1 h-6 w-6 rounded-full bg-[#0F0F0F] border-2 border-primary flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-primary">Avr / Mai 2026</h4>
                  <p className="text-sm font-bold text-foreground">JPO & Salons Métiers</p>
                  <p className="text-xs text-muted-foreground">4 journées d'immersion professionnelles.</p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="relative border-l-2 border-l-primary/50 pl-4 py-2 bg-[#141414] rounded-xl border border-border/10 p-4">
                <div className="absolute -left-[29px] top-4 h-8 w-8 rounded-full bg-primary flex items-center justify-center animate-pulse-ring">
                  <Award className="h-4 w-4 text-[#080808] font-bold" />
                </div>
                <div>
                  <Badge variant="green" className="text-[9px] font-extrabold uppercase">Premium</Badge>
                  <h4 className="font-serif text-lg font-black text-primary mt-1">Juin 2026</h4>
                  <p className="text-sm font-extrabold text-[#F5F0E8] uppercase tracking-wide">GALA DES BACHELIERS</p>
                  <p className="text-xs text-[#1D9E75] font-semibold">Célébration, remises de bourses & concert.</p>
                </div>
              </div>

              {/* Item 4 */}
              <div className="relative">
                <div className="absolute -left-[41px] top-1 h-6 w-6 rounded-full bg-[#0F0F0F] border-2 border-primary flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-primary">Juillet / Août 2026</h4>
                  <p className="text-sm font-bold text-foreground">Suivi & Attribution des Bourses</p>
                  <p className="text-xs text-muted-foreground">Accompagnement de dossiers universitaires.</p>
                </div>
              </div>

              {/* Item 5 */}
              <div className="relative">
                <div className="absolute -left-[41px] top-1 h-6 w-6 rounded-full bg-[#0F0F0F] border-2 border-primary flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-primary">Permanent</h4>
                  <p className="text-sm font-bold text-foreground">Réseau Alumni KTE</p>
                  <p className="text-xs text-muted-foreground">Réseautage, parrainages et événements.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: ACTUALITÉS */}
        <section className="w-full py-24 bg-background relative border-t border-border/10">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            {/* Header */}
            <div className="flex flex-col mb-12">
              <span className="text-xs font-bold tracking-widest text-primary uppercase">
                KTE News
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold mt-2">
                Actualités
              </h2>
              <div className="w-10 h-1 bg-primary rounded-full mt-3" />
            </div>

            {/* Split layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Column - Article List */}
              <div className="lg:col-span-4 space-y-4">
                {articlesData.map((article, idx) => (
                  <button
                    key={article.id}
                    onClick={() => setActiveArticleIdx(idx)}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border border-border/10 bg-card/50 hover:bg-[#1a1a1a] transition-all duration-300 cursor-pointer focus:outline-none",
                      {
                        "border-l-4 border-l-primary bg-[#1a1a1a] border-y-border/30 border-r-border/30":
                          idx === activeArticleIdx,
                      }
                    )}
                  >
                    <div className="text-[10px] font-bold text-primary mb-1">
                      {article.date}
                    </div>
                    <h4 className="font-serif text-sm md:text-base font-bold leading-snug line-clamp-2">
                      {article.titre}
                    </h4>
                  </button>
                ))}
              </div>

              {/* Right Column - Featured Article Panel */}
              <div className="lg:col-span-8">
                <Card className="border-border/20 overflow-hidden h-full">
                  <div className="w-full aspect-[16/9] relative overflow-hidden bg-neutral-900 flex items-center justify-center p-8 text-center text-primary/10">
                    <div className="absolute inset-0 bg-black/50 z-10" />
                    {/* SVG representation inside image panel */}
                    <div className="relative z-20 space-y-4 flex flex-col items-center">
                      <Compass className="h-16 w-16 text-primary animate-pulse" />
                      <span className="text-xs uppercase tracking-widest text-primary font-mono bg-black/60 px-4 py-1.5 rounded-full border border-primary/20">
                        {activeArticle.categorie} · PHOTO KTE
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-8 space-y-4">
                    <div className="flex items-center gap-3">
                      <Badge variant={activeArticle.badgeColor === "green" ? "green" : activeArticle.badgeColor === "gold" ? "gold" : "outline"} className="text-[10px] uppercase font-bold tracking-wider">
                        {activeArticle.categorie}
                      </Badge>
                      <span className="text-xs text-muted-foreground font-semibold">
                        {activeArticle.date}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl md:text-3xl font-bold leading-tight text-foreground">
                      {activeArticle.titre}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {activeArticle.excerpt}
                    </p>

                    <div className="pt-4 border-t border-border/10 flex justify-between items-center">
                      <Link href={`/actualites#${activeArticle.id}`} className="inline-flex items-center gap-1 font-bold text-primary hover:text-[#E8C84D] text-sm group">
                        <span>Lire l'article complet</span>
                        <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <span className="text-[10px] text-muted-foreground font-mono">Pointe-Noire, CG</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8: IMPACT */}
        <section className="w-full py-24 bg-[#0F0F0F] relative overflow-hidden border-t border-border/10">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            {/* Stats (no cards, UDSN Style) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center items-center py-8">
              {/* Stat 1 */}
              <div className="flex flex-col space-y-2">
                <span className="font-serif text-5xl md:text-7xl font-extrabold text-primary tracking-tight">
                  5000+
                </span>
                <span className="text-sm font-bold text-foreground/80 uppercase tracking-widest">
                  Bacheliers Orientés
                </span>
                <span className="text-xs text-muted-foreground">Dans tous les lycées de Pointe-Noire.</span>
              </div>

              {/* Stat 2 */}
              <div className="flex flex-col space-y-2">
                <span className="font-serif text-5xl md:text-7xl font-extrabold text-[#1D9E75] tracking-tight">
                  100+
                </span>
                <span className="text-sm font-bold text-foreground/80 uppercase tracking-widest">
                  Intervenants Clés
                </span>
                <span className="text-xs text-muted-foreground">Mentors, professeurs & proviseurs d'élite.</span>
              </div>

              {/* Stat 3 */}
              <div className="flex flex-col space-y-2">
                <span className="font-serif text-5xl md:text-7xl font-extrabold text-[#C4622D] tracking-tight">
                  4
                </span>
                <span className="text-sm font-bold text-foreground/80 uppercase tracking-widest">
                  Éditions Réussies
                </span>
                <span className="text-xs text-muted-foreground">Depuis 2021 avec un impact concret.</span>
              </div>
            </div>

            {/* Gold separator line */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent my-16" />

            {/* Marquee Row label */}
            <div className="text-center mb-10">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                Ils Nous Font Confiance
              </span>
            </div>

            {/* Infinite Marquee Wrapper */}
            <div className="relative w-full overflow-hidden py-4">
              {/* Left & Right Gradient Fades */}
              <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0F0F0F] to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0F0F0F] to-transparent z-10 pointer-events-none" />

              {/* Infinite Marquee Row */}
              <div className="animate-marquee flex gap-12 whitespace-nowrap items-center font-serif text-lg md:text-2xl font-bold tracking-widest text-[#888888] opacity-75">
                {/* 1st iteration */}
                <span className="hover:text-primary transition-colors cursor-default">CANAL OLYMPIA</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-primary transition-colors cursor-default">CPRED CONGO</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-[#1D9E75] transition-colors cursor-default">MTN CONGO</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-[#C4622D] transition-colors cursor-default">AIRTEL CG</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-primary transition-colors cursor-default">GROUPE CONOCO</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-primary transition-colors cursor-default">GS LOKOLE</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-[#1D9E75] transition-colors cursor-default">UNIVERSITÉ UNG</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-[#C4622D] transition-colors cursor-default">NTI MEDIA</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-primary transition-colors cursor-default">MS DAMETIS</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-primary transition-colors cursor-default">ARTA SCHOOL</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-primary transition-colors cursor-default">ISCOM</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-[#1D9E75] transition-colors cursor-default">ESTM DAKAR</span>
                <span className="text-primary/30">•</span>

                {/* 2nd iteration duplicate for seamless loop */}
                <span className="hover:text-primary transition-colors cursor-default">CANAL OLYMPIA</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-primary transition-colors cursor-default">CPRED CONGO</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-[#1D9E75] transition-colors cursor-default">MTN CONGO</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-[#C4622D] transition-colors cursor-default">AIRTEL CG</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-primary transition-colors cursor-default">GROUPE CONOCO</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-primary transition-colors cursor-default">GS LOKOLE</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-[#1D9E75] transition-colors cursor-default">UNIVERSITÉ UNG</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-[#C4622D] transition-colors cursor-default">NTI MEDIA</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-primary transition-colors cursor-default">MS DAMETIS</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-primary transition-colors cursor-default">ARTA SCHOOL</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-primary transition-colors cursor-default">ISCOM</span>
                <span className="text-primary/30">•</span>
                <span className="hover:text-[#1D9E75] transition-colors cursor-default">ESTM DAKAR</span>
                <span className="text-primary/30">•</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
