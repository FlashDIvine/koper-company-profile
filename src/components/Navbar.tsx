"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";
import { getDefaultWhatsAppLink } from "@/lib/whatsapp";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [whatsAppLink, setWhatsAppLink] = useState("");
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    setWhatsAppLink(getDefaultWhatsAppLink());
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    // Scroll Spy: Update active section based on intersection
    const sections = ["home", "menu", "about", "faq"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-40% 0px -50% 0px" } // Trigger when section is in the middle of screen
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const navLinks = [
    { label: "Beranda", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "Tentang", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-cream/90 backdrop-blur-md border-b border-primary/10 shadow-premium py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <a href="#home" className="flex items-center gap-3 group focus-visible:outline-none">
              <div className="relative w-10 h-10 overflow-hidden rounded-xl border border-primary/20 bg-primary-dark p-0.5 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logo/logo.png"
                  alt="KOPER Logo"
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <span className="font-display font-black text-2xl tracking-tight text-primary-dark group-hover:text-primary transition-colors">
                KOPER
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 font-sans font-bold text-sm tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "text-primary"
                      : "text-primary-dark/75 hover:text-primary"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary transition-all duration-300 ${
                      isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* WhatsApp CTA Button (Desktop) */}
          <div className="hidden md:block">
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary-dark hover:bg-primary text-cream px-6 py-3 rounded-full font-sans font-extrabold text-sm transition-all duration-300 shadow-premium hover:shadow-premium-hover hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageCircle className="w-4 h-4 text-sage fill-sage" />
              Pesan Sekarang
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-primary-dark hover:text-primary hover:bg-cream-light/60 focus:outline-none transition-colors"
              aria-expanded={isOpen}
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`md:hidden absolute top-20 left-0 right-0 z-40 bg-cream/95 backdrop-blur-md border-b border-primary/10 shadow-lg transition-all duration-300 origin-top ${
          isOpen
            ? "opacity-100 scale-y-100 pointer-events-auto"
            : "opacity-0 scale-y-95 pointer-events-none overflow-hidden"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-bold transition-all ${
                  isActive
                    ? "text-primary bg-cream-light/40"
                    : "text-primary-dark/85 hover:text-primary hover:bg-cream-light/20"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-4 px-4">
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-primary-dark hover:bg-primary text-cream py-3.5 rounded-full font-bold transition-all duration-300 text-center shadow-md active:scale-98"
            >
              <MessageCircle className="w-5 h-5 text-sage fill-sage" />
              Pesan Sekarang
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
