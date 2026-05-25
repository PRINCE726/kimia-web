"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<"FR" | "EN">("FR");
  const pathname = usePathname();

  // Scroll logic
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "L'Agence", href: "/#agence" },
    { name: "Gala 2026", href: "/gala" },
    { name: "Caravane", href: "/caravane" },
    { name: "JPO & Métiers", href: "/jpo" },
    { name: "Actualités", href: "/actualites" },
  ];

  const handleLangToggle = () => {
    setLang((prev) => (prev === "FR" ? "EN" : "FR"));
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-40 w-full transition-all duration-500",
          {
            "glass-nav py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]": isScrolled,
            "bg-transparent py-5": !isScrolled,
          }
        )}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group focus:outline-none">
            {/* Elegant SVG KTE Logo */}
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold to-[#a88219] p-0.5 shadow-[0_0_15px_rgba(212,175,55,0.4)] group-hover:scale-105 transition-transform duration-300">
              <span className="font-serif text-lg font-extrabold text-[#080808]">K</span>
              <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#1D9E75] text-[9px] font-bold text-[#F5F0E8] border border-[#080808]">
                E
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-wider text-foreground group-hover:text-primary transition-colors duration-300">
                KIMIA EVENTS
              </span>
              <span className="text-[9px] tracking-widest text-[#1D9E75] uppercase font-semibold">
                Team · Pointe-Noire
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href.startsWith("/#") && pathname === "/");
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-sm font-semibold tracking-wide transition-all duration-300 hover:text-primary relative py-1 focus:outline-none focus:text-primary",
                    {
                      "text-primary": isActive,
                      "text-foreground/80": !isActive,
                    }
                  )}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action Section */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Language Switcher */}
            <button
              onClick={handleLangToggle}
              className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-foreground/70 hover:text-primary border border-border/20 px-2.5 py-1.5 rounded-lg bg-[#141414]/50 transition-all cursor-pointer focus:outline-none"
            >
              <Globe className="h-3.5 w-3.5 text-[#1D9E75]" />
              <span>{lang}</span>
            </button>

            {/* CTA button */}
            <Link href="/gala#tickets">
              <Button size="pill" variant="default" className="shadow-[0_4px_20px_rgba(212,175,55,0.2)]">
                RÉSERVER MON PASS GALA
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburguer Button */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              onClick={handleLangToggle}
              className="flex items-center gap-1 text-xs font-semibold text-foreground/80 border border-border/10 px-2 py-1 rounded-md bg-[#141414] focus:outline-none"
            >
              <Globe className="h-3.5 w-3.5 text-[#1D9E75]" />
              <span>{lang}</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 text-foreground hover:bg-[#141414] rounded-lg border border-border/10 focus:outline-none cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6 text-primary animate-pulse" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-35 bg-black/90 backdrop-blur-lg lg:hidden transition-all duration-500 flex flex-col justify-between py-24 px-8",
          {
            "opacity-100 pointer-events-auto translate-x-0": isMobileMenuOpen,
            "opacity-0 pointer-events-none translate-x-full": !isMobileMenuOpen,
          }
        )}
      >
        <div className="flex flex-col gap-6 mt-8">
          <div className="text-[10px] tracking-widest text-[#1D9E75] uppercase font-bold border-b border-border/20 pb-2 mb-4">
            Navigation Menu
          </div>
          {navLinks.map((link, idx) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-serif font-bold tracking-wide text-foreground hover:text-primary transition-colors flex items-center justify-between group"
            >
              <span>{link.name}</span>
              <ArrowRight className="h-5 w-5 text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <div className="text-xs text-muted-foreground text-center">
            Pointe-Noire · République du Congo
          </div>
          <Link href="/gala#tickets" onClick={() => setIsMobileMenuOpen(false)} className="w-full">
            <Button size="lg" className="w-full rounded-full py-4 text-center font-bold tracking-wider">
              RÉSERVER MON PASS GALA
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}
