"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Instagram, MessageCircle } from "lucide-react";
import { getDefaultWhatsAppLink } from "@/lib/whatsapp";

export default function Footer() {
  const [whatsAppLink, setWhatsAppLink] = useState("");
  const [currentYear, setCurrentYear] = useState(2026);
  const [formattedNumber, setFormattedNumber] = useState("+62 857-7696-5484");

  useEffect(() => {
    setWhatsAppLink(getDefaultWhatsAppLink());
    setCurrentYear(new Date().getFullYear());
    
    const rawNumber = String(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6285776965484");
    const digitsOnly = rawNumber.replace(/\D/g, "");
    if (digitsOnly.length >= 11) {
      const formatted = `+${digitsOnly.slice(0, 2)} ${digitsOnly.slice(2, 5)}-${digitsOnly.slice(5, 9)}-${digitsOnly.slice(9)}`;
      setFormattedNumber(formatted);
    } else {
      setFormattedNumber(rawNumber);
    }
  }, []);

  const quickLinks = [
    { label: "Beranda", href: "#home" },
    { label: "Menu Favorit", href: "#menu" },
    { label: "Tentang Kami", href: "#about" },
    { label: "Tanya Jawab", href: "#faq" },
  ];

  return (
    <footer className="bg-cream-light text-primary-dark pt-16 pb-8 border-t border-primary-dark/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-primary-dark/10">
          
          {/* Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 overflow-hidden rounded-xl border border-primary/20 bg-primary-dark p-0.5">
                <Image
                  src="/logo/logo.png"
                  alt="KOPER Logo"
                  fill
                  className="object-cover"
                  sizes="36px"
                />
              </div>
              <span className="font-display font-black text-2xl tracking-tight">KOPER</span>
            </div>
            
            <p className="font-sans text-xs sm:text-sm text-primary-dark/80 leading-relaxed max-w-sm font-medium">
              KOPER adalah brand kopi para pelajar. Menyajikan kopi berkualitas dengan metode seduh tradisional Moka Pot dengan harga yang ramah di kantong pelajar dan mahasiswa.
            </p>
            
            {/* Social Icons row (Circular dark buttons) */}
            <div className="flex gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-dark text-cream flex items-center justify-center hover:bg-primary hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm"
                aria-label="Instagram KOPER"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-dark text-cream flex items-center justify-center hover:bg-primary hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm"
                aria-label="WhatsApp KOPER"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-extrabold text-sm text-primary-dark uppercase tracking-wider">
              LINK CEPAT
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-primary-dark/80 hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block font-semibold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-extrabold text-sm text-primary-dark uppercase tracking-wider">
              KONTAK KAMI
            </h4>
            <p className="font-sans text-sm text-primary-dark/80 leading-relaxed font-semibold">
              Hubungi kami langsung via WhatsApp untuk pertanyaan seputar menu, kerjasama, atau pemesanan kelompok.
            </p>
            <div className="pt-1">
              <a
                href={whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans font-black text-sm text-primary hover:text-primary-dark transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4 text-sage fill-sage" />
                {formattedNumber}
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright & terms links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-primary-dark/60 text-center sm:text-left font-medium">
            &copy; {currentYear} Kopi Pelajar (KOPER). All rights reserved.
          </p>
          <div className="flex gap-4 font-sans text-xs text-primary-dark/60 font-semibold">
            <a href="#about" className="hover:text-primary transition-all duration-300">Tentang Kami</a>
            <span>&bull;</span>
            <a href="#faq" className="hover:text-primary transition-all duration-300">Tanya Jawab</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
