"use client";

import React, { useState, useEffect } from "react";
import { Lock, Eye, LayoutDashboard, Ticket, Calendar, Bus, Mail, LogOut, CheckCircle, Clock, XCircle, Trash2, Download, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

import { mockDb } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"dashboard" | "gala" | "jpo" | "caravane" | "newsletter">("dashboard");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Db states loaded dynamically from mockDb/Supabase
  const [galaInscriptions, setGalaInscriptions] = useState<any[]>([]);
  const [jpoInscriptions, setJpoInscriptions] = useState<any[]>([]);
  const [caravaneDemandes, setCaravaneDemandes] = useState<any[]>([]);
  const [newsletterSubscribers, setNewsletterSubscribers] = useState<any[]>([]);

  // Dialog triggers
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ table: any; id: string } | null>(null);

  const { toast } = useToast();

  // Load database lists
  const loadData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setGalaInscriptions(mockDb.get("inscriptions_gala"));
      setJpoInscriptions(mockDb.get("inscriptions_jpo"));
      setCaravaneDemandes(mockDb.get("demandes_caravane"));
      setNewsletterSubscribers(mockDb.get("newsletter"));
      setIsLoading(false);
    }, 600);
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  // Auth lock verification
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "kte-admin-2026") {
      setIsAuthenticated(true);
      toast({
        title: "Connexion réussie",
        description: "Bienvenue sur le tableau de bord administratif de KTE.",
        variant: "success",
      });
    } else {
      toast({
        title: "Mot de passe incorrect",
        description: "Accès refusé. Vérifie le code d'accès de KTE.",
        variant: "error",
      });
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword("");
    toast({
      title: "Déconnexion",
      description: "Session fermée en toute sécurité.",
      variant: "default",
    });
  };

  // Status changers
  const handleUpdateStatus = (table: any, id: string, statut: string) => {
    mockDb.updateStatus(table, id, statut);
    toast({
      title: "Statut mis à jour",
      description: `L'inscription a été marquée comme "${statut}".`,
      variant: "success",
    });
    loadData();
  };

  // Delete methods
  const triggerDelete = (table: any, id: string) => {
    setDeleteTarget({ table, id });
    setDeleteConfirmOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    mockDb.delete(deleteTarget.table, deleteTarget.id);
    toast({
      title: "Inscription Supprimée",
      description: "L'enregistrement a été supprimé de la base de données KTE.",
      variant: "success",
    });
    setDeleteConfirmOpen(false);
    setDeleteTarget(null);
    loadData();
  };

  // Export CSV generator
  const handleExportCSV = (table: "inscriptions_gala" | "inscriptions_jpo") => {
    const data = mockDb.get(table);
    if (data.length === 0) {
      toast({
        title: "Table vide",
        description: "Aucune donnée disponible à exporter.",
        variant: "error",
      });
      return;
    }

    let csvContent = "data:text/csv;charset=utf-8,";
    const headers = Object.keys(data[0]).join(",");
    csvContent += headers + "\r\n";

    data.forEach((row) => {
      const values = Object.values(row).map((val: any) => `"${String(val).replace(/"/g, '""')}"`).join(",");
      csvContent += values + "\r\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `KTE_${table.toUpperCase()}_EXPORT.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Export réussi ! 📥",
      description: "Le fichier CSV a été téléchargé.",
      variant: "success",
    });
  };

  if (!isAuthenticated) {
    return (
      <main className="w-full min-h-screen bg-background flex items-center justify-center py-20 px-6">
        {/* Vector Background Graphic */}
        <div className="absolute inset-0 bg-dots opacity-20 z-0" />
        
        <Card className="max-w-md w-full border-border/20 shadow-2xl relative z-10 bg-[#141414]/90 backdrop-blur-md p-8 flex flex-col items-center">
          <div className="h-14 w-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 animate-pulse-ring">
            <Lock className="h-6 w-6" />
          </div>

          <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-foreground text-center">
            Accès KTE Administrateur
          </h1>
          <p className="text-xs text-muted-foreground text-center mt-2 max-w-xs leading-relaxed">
            Ce tableau de bord est strictement confidentiel. Saisis ton code secret d'accès pour déverrouiller la base de données.
          </p>

          <form onSubmit={handleLogin} className="w-full space-y-4 mt-8">
            <div className="space-y-1.5 relative">
              <label className="text-xs font-bold uppercase tracking-wider text-foreground/80 block">
                Code secret d'accès *
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Code secret"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10 bg-[#0A0A0A] border-border/15"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-muted-foreground hover:text-foreground cursor-pointer focus:outline-none"
                >
                  <Eye className="h-4 w-4" />
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full py-4 text-center rounded-full font-bold">
              DÉVERROUILLER LE SYSTÈME
            </Button>
          </form>
        </Card>
      </main>
    );
  }

  // Dashboard Stats Calculations
  const galaTotalCount = galaInscriptions.length;
  const vipCount = galaInscriptions.filter((x) => x.type_pass === "vip").length;
  const standardCount = galaInscriptions.filter((x) => x.type_pass === "bachelier").length;
  
  const jpoTotalCount = jpoInscriptions.length;
  const caravaneTotalCount = caravaneDemandes.length;
  const newsTotalCount = newsletterSubscribers.length;

  return (
    <div className="w-full min-h-screen bg-background text-foreground flex">
      {/* SIDEBAR PANEL */}
      <aside className="w-64 border-r border-r-border/15 bg-[#050505] flex flex-col justify-between p-6 shrink-0 hidden md:flex">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary p-0.5 shadow-[0_0_10px_rgba(212,175,55,0.3)]">
              <span className="font-serif text-base font-extrabold text-[#080808]">K</span>
            </div>
            <span className="font-serif text-base font-bold tracking-wider text-foreground">
              ADMIN DASHBOARD
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-left focus:outline-none cursor-pointer ${
                activeTab === "dashboard"
                  ? "bg-primary text-[#080808] shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
                  : "text-muted-foreground hover:bg-[#141414] hover:text-foreground"
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Vue Générale
            </button>

            <button
              onClick={() => setActiveTab("gala")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-left focus:outline-none cursor-pointer ${
                activeTab === "gala"
                  ? "bg-primary text-[#080808] shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
                  : "text-muted-foreground hover:bg-[#141414] hover:text-foreground"
              }`}
            >
              <Ticket className="h-4 w-4" />
              Inscriptions Gala
            </button>

            <button
              onClick={() => setActiveTab("jpo")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-left focus:outline-none cursor-pointer ${
                activeTab === "jpo"
                  ? "bg-primary text-[#080808] shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
                  : "text-muted-foreground hover:bg-[#141414] hover:text-foreground"
              }`}
            >
              <Calendar className="h-4 w-4" />
              Inscriptions JPO
            </button>

            <button
              onClick={() => setActiveTab("caravane")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-left focus:outline-none cursor-pointer ${
                activeTab === "caravane"
                  ? "bg-primary text-[#080808] shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
                  : "text-muted-foreground hover:bg-[#141414] hover:text-foreground"
              }`}
            >
              <Bus className="h-4 w-4" />
              Demandes Caravane
            </button>

            <button
              onClick={() => setActiveTab("newsletter")}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-left focus:outline-none cursor-pointer ${
                activeTab === "newsletter"
                  ? "bg-primary text-[#080808] shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
                  : "text-muted-foreground hover:bg-[#141414] hover:text-foreground"
              }`}
            >
              <Mail className="h-4 w-4" />
              Newsletter
            </button>
          </nav>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-xs font-bold text-destructive hover:bg-destructive/10 rounded-xl transition-all cursor-pointer focus:outline-none"
        >
          <LogOut className="h-4 w-4" />
          Fermer la session
        </button>
      </aside>

      {/* MAIN CONTENT PANEL */}
      <main className="flex-1 min-h-screen p-6 md:p-10 overflow-y-auto max-w-full">
        {/* Mobile Header Nav tabs */}
        <div className="flex md:hidden items-center justify-between border-b border-border/15 pb-4 mb-8">
          <span className="font-serif text-lg font-bold text-primary">KTE ADMIN</span>
          <button onClick={handleLogout} className="text-xs text-destructive font-bold flex items-center gap-1 focus:outline-none">
            <LogOut className="h-3.5 w-3.5" /> Quitter
          </button>
        </div>

        {/* Tab Selection */}
        {isLoading ? (
          <div className="space-y-6">
            <Skeleton className="h-8 w-48" />
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
            </div>
            <Skeleton className="h-64 w-full" />
          </div>
        ) : (
          <>
            {/* TAB 1: DASHBOARD (VUE GÉNÉRALE) */}
            {activeTab === "dashboard" && (
              <div className="space-y-8">
                <div>
                  <h1 className="font-serif text-3xl font-extrabold">Vue Générale</h1>
                  <p className="text-xs text-muted-foreground mt-1">
                    Statistiques en temps réel et suivi des dossiers de Pointe-Noire.
                  </p>
                </div>

                {/* Info Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                  {/* Card 1 */}
                  <Card hoverEffect={false} className="border-border/10">
                    <CardHeader className="p-5 pb-2">
                      <CardDescription className="text-[10px] uppercase font-bold tracking-wider">Pass Gala Vendus</CardDescription>
                      <CardTitle className="font-serif text-3xl font-bold mt-1 text-primary">{galaTotalCount}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 pt-0 text-[10px] text-muted-foreground flex gap-3">
                      <span>👑 VIP: {vipCount}</span>
                      <span>🎓 Bacheliers: {standardCount}</span>
                    </CardContent>
                  </Card>

                  {/* Card 2 */}
                  <Card hoverEffect={false} className="border-border/10">
                    <CardHeader className="p-5 pb-2">
                      <CardDescription className="text-[10px] uppercase font-bold tracking-wider">Bookings JPO</CardDescription>
                      <CardTitle className="font-serif text-3xl font-bold mt-1 text-[#1D9E75]">{jpoTotalCount}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 pt-0 text-[10px] text-muted-foreground">
                      Dossiers de journée d'immersion professionnelle active.
                    </CardContent>
                  </Card>

                  {/* Card 3 */}
                  <Card hoverEffect={false} className="border-border/10">
                    <CardHeader className="p-5 pb-2">
                      <CardDescription className="text-[10px] uppercase font-bold tracking-wider">Demandes Caravane</CardDescription>
                      <CardTitle className="font-serif text-3xl font-bold mt-1 text-[#C4622D]">{caravaneTotalCount}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 pt-0 text-[10px] text-muted-foreground">
                      Etablissements de Pointe-Noire postulant à une escale.
                    </CardContent>
                  </Card>

                  {/* Card 4 */}
                  <Card hoverEffect={false} className="border-border/10">
                    <CardHeader className="p-5 pb-2">
                      <CardDescription className="text-[10px] uppercase font-bold tracking-wider">Newsletter</CardDescription>
                      <CardTitle className="font-serif text-3xl font-bold mt-1 text-foreground">{newsTotalCount}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 pt-0 text-[10px] text-muted-foreground">
                      Abonnés recevant les alertes de bourses.
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activities Panel */}
                <Card hoverEffect={false} className="border-border/10">
                  <CardHeader className="p-6 border-b border-border/5">
                    <CardTitle className="font-serif text-lg font-bold">Activité Récente</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex gap-3 text-xs">
                      <div className="h-2 w-2 rounded-full bg-[#1D9E75] shrink-0 mt-1.5" />
                      <div>
                        <p className="font-semibold text-foreground/90">Grace Mavoungou a réservé un Pass VIP Gala</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">Il y a 2 heures · Tél: +242 06 912 3456</p>
                      </div>
                    </div>
                    <div className="flex gap-3 text-xs">
                      <div className="h-2 w-2 rounded-full bg-primary shrink-0 mt-1.5" />
                      <div>
                        <p className="font-semibold text-foreground/90">Demande d'escale de Caravane pour le Lycée Victor Augagneur</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">Il y a 4 heures · Arrond. 3 · Responsable: M. Jean-Paul Balossa</p>
                      </div>
                    </div>
                    <div className="flex gap-3 text-xs">
                      <div className="h-2 w-2 rounded-full bg-[#1D9E75] shrink-0 mt-1.5" />
                      <div>
                        <p className="font-semibold text-foreground/90">Sarah Taty s'est inscrite au Pôle JPO Tech & Innovation</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">Il y a 1 jour · Terminale D · Source: Facebook</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* TAB 2: GALA TABLES */}
            {activeTab === "gala" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="font-serif text-3xl font-extrabold">Inscriptions Gala des Bacheliers</h1>
                    <p className="text-xs text-muted-foreground mt-1">Liste des réservations de billets VIP & Classique.</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleExportCSV("inscriptions_gala")} className="shrink-0 font-bold">
                    <Download className="h-4 w-4 mr-1.5" /> Export Excel CSV
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom complet</TableHead>
                      <TableHead>E-mail</TableHead>
                      <TableHead>Téléphone</TableHead>
                      <TableHead>Type Pass</TableHead>
                      <TableHead>Lycée</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {galaInscriptions.map((row) => (
                      <TableRow key={row.id}>
                        <TableCell className="font-bold">{row.nom}</TableCell>
                        <TableCell>{row.email}</TableCell>
                        <TableCell className="font-mono">{row.telephone}</TableCell>
                        <TableCell>
                          <Badge variant={row.type_pass === "vip" ? "gold" : "outline"} className="text-[9px] uppercase">
                            {row.type_pass}
                          </Badge>
                        </TableCell>
                        <TableCell>{row.lycee}</TableCell>
                        <TableCell>
                          <Badge variant={row.statut === "Approuvé" ? "green" : row.statut === "En attente" ? "default" : "destructive"} className="text-[9px] uppercase">
                            {row.statut}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right flex items-center justify-end gap-1.5">
                          {row.statut !== "Approuvé" && (
                            <button
                              onClick={() => handleUpdateStatus("inscriptions_gala", row.id, "Approuvé")}
                              className="p-1 text-[#1D9E75] hover:bg-[#1D9E75]/10 rounded focus:outline-none cursor-pointer"
                              title="Approuver"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </button>
                          )}
                          {row.statut !== "En attente" && (
                            <button
                              onClick={() => handleUpdateStatus("inscriptions_gala", row.id, "En attente")}
                              className="p-1 text-muted-foreground hover:bg-[#222] rounded focus:outline-none cursor-pointer"
                              title="Mettre en attente"
                            >
                              <Clock className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            onClick={() => triggerDelete("inscriptions_gala", row.id)}
                            className="p-1 text-[#C4622D] hover:bg-[#C4622D]/10 rounded focus:outline-none cursor-pointer"
                            title="Supprimer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* TAB 3: JPO TABLES */}
            {activeTab === "jpo" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="font-serif text-3xl font-extrabold">Inscriptions JPO & Métiers</h1>
                    <p className="text-xs text-muted-foreground mt-1">Dossiers d'immersion professionnelle par pôle de formation.</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => handleExportCSV("inscriptions_jpo")} className="shrink-0 font-bold">
                    <Download className="h-4 w-4 mr-1.5" /> Export Excel CSV
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom complet</TableHead>
                      <TableHead>E-mail</TableHead>
                      <TableHead>Téléphone</TableHead>
                      <TableHead>Pôle JPO</TableHead>
                      <TableHead>Session</TableHead>
                      <TableHead>Lycée & Classe</TableHead>
                      <TableHead>Canal</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {jpoInscriptions.map((row) => (
                      <TableRow key={row.id}>
                        <TableCell className="font-bold">{row.nom}</TableCell>
                        <TableCell>{row.email}</TableCell>
                        <TableCell className="font-mono">{row.telephone}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-[9px] uppercase font-bold">
                            {row.pole === "sante" ? "🩺 Santé" : row.pole === "tech" ? "💻 Tech" : row.pole === "arts" ? "🎨 Arts" : "⚖️ Business"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs">{row.session}</TableCell>
                        <TableCell className="text-xs">{row.lycee} ({row.classe})</TableCell>
                        <TableCell className="text-xs">{row.source}</TableCell>
                        <TableCell>
                          <Badge variant={row.statut === "Approuvé" ? "green" : "default"} className="text-[9px] uppercase">
                            {row.statut}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right flex items-center justify-end gap-1.5">
                          {row.statut !== "Approuvé" && (
                            <button
                              onClick={() => handleUpdateStatus("inscriptions_jpo", row.id, "Approuvé")}
                              className="p-1 text-[#1D9E75] hover:bg-[#1D9E75]/10 rounded focus:outline-none cursor-pointer"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            onClick={() => triggerDelete("inscriptions_jpo", row.id)}
                            className="p-1 text-[#C4622D] hover:bg-[#C4622D]/10 rounded focus:outline-none cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* TAB 4: CARAVANE DEMANDES */}
            {activeTab === "caravane" && (
              <div className="space-y-6">
                <div>
                  <h1 className="font-serif text-3xl font-extrabold">Demandes Caravane d'Orientation</h1>
                  <p className="text-xs text-muted-foreground mt-1">Candidatures officielles d'établissements de Pointe-Noire.</p>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Lycée</TableHead>
                      <TableHead>Arrondissement</TableHead>
                      <TableHead>Responsable</TableHead>
                      <TableHead>Téléphone</TableHead>
                      <TableHead>Nb Élèves</TableHead>
                      <TableHead>Message</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {caravaneDemandes.map((row) => (
                      <TableRow key={row.id}>
                        <TableCell className="font-bold">{row.lycee}</TableCell>
                        <TableCell>{row.arrondissement}</TableCell>
                        <TableCell className="text-xs">{row.responsable}</TableCell>
                        <TableCell className="font-mono">
                          <a
                            href={`https://wa.me/${row.telephone.replace(/\s+/g, "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#1D9E75] hover:underline font-bold"
                          >
                            <MessageSquare className="h-3.5 w-3.5" />
                            {row.telephone}
                          </a>
                        </TableCell>
                        <TableCell className="font-bold">{row.nb_eleves || "N/A"}</TableCell>
                        <TableCell className="max-w-[200px] truncate text-xs" title={row.message}>{row.message}</TableCell>
                        <TableCell>
                          <Badge variant={row.statut === "Approuvé" ? "green" : "default"} className="text-[9px] uppercase">
                            {row.statut}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right flex items-center justify-end gap-1.5">
                          {row.statut !== "Approuvé" && (
                            <button
                              onClick={() => handleUpdateStatus("demandes_caravane", row.id, "Approuvé")}
                              className="p-1 text-[#1D9E75] hover:bg-[#1D9E75]/10 rounded focus:outline-none cursor-pointer"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            onClick={() => triggerDelete("demandes_caravane", row.id)}
                            className="p-1 text-[#C4622D] hover:bg-[#C4622D]/10 rounded focus:outline-none cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* TAB 5: NEWSLETTER LIST */}
            {activeTab === "newsletter" && (
              <div className="space-y-6">
                <div>
                  <h1 className="font-serif text-3xl font-extrabold">Newsletter KTE</h1>
                  <p className="text-xs text-muted-foreground mt-1">Liste des abonnés inscrits aux alertes de bourses d'études.</p>
                </div>

                <div className="max-w-md">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Adresse E-mail</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {newsletterSubscribers.map((row) => (
                        <TableRow key={row.id}>
                          <TableCell className="font-semibold">{row.email}</TableCell>
                          <TableCell className="text-right">
                            <button
                              onClick={() => triggerDelete("newsletter", row.id)}
                              className="p-1 text-[#C4622D] hover:bg-[#C4622D]/10 rounded focus:outline-none cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* DELETE CONFIRM DIALOG MODAL */}
      <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent size="sm" className="border-[#C4622D]/20 bg-[#141414] text-foreground">
          <DialogHeader>
            <DialogTitle className="font-serif text-xl font-bold text-[#C4622D]">Supprimer l'Enregistrement ?</DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground mt-2">
              Cette action est définitive. L'inscription sera retirée des bases de données KTE.
            </DialogDescription>
          </DialogHeader>

          <div className="pt-4 flex gap-3">
            <Button variant="destructive" onClick={handleDeleteConfirm} className="w-1/2 rounded-full py-2.5 text-xs font-bold">
              OUI, SUPPRIMER
            </Button>
            <DialogClose>
              <Button variant="outline" className="w-1/2 rounded-full py-2.5 text-xs font-bold">
                ANNULER
              </Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
