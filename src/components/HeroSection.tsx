"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MessageCircle, ArrowRight } from "lucide-react";
import { getDefaultWhatsAppLink } from "@/lib/whatsapp";

export default function HeroSection() {
  const [whatsAppLink, setWhatsAppLink] = useState("");

  useEffect(() => {
    setWhatsAppLink(getDefaultWhatsAppLink());
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 bg-cream overflow-hidden"
    >
      {/* Soft coffee-themed decorative blur spots */}
      <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-sage/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Content Column */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            {/* Soft Green Tagline Badge */}
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-sage/10 text-sage-dark font-sans font-bold text-xs uppercase tracking-wider">
              Dekat Untuk Masa Depan
            </div>
            
            {/* Main Headline */}
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-primary-dark leading-tight tracking-tight">
              Kopinya Para <br />
              <span className="text-primary block mt-1">Pelajar Indonesia.</span>
            </h1>

            {/* Subtext */}
            <p className="font-sans text-sm sm:text-base md:text-lg text-primary-dark/75 max-w-xl leading-relaxed">
              Didesain untuk menemani setiap lembar tugas dan sesi belajar larut malammu. Rasa premium, harga tetap ramah di kantong pelajar dan mahasiswa.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
              <a
                href={whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-primary-dark hover:bg-primary text-cream px-8 py-4 rounded-full font-sans font-extrabold text-sm transition-all duration-300 shadow-premium hover:shadow-premium-hover hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageCircle className="w-5 h-5 text-sage fill-sage" />
                Pesan via WhatsApp
              </a>
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-1 bg-cream-light/45 hover:bg-cream-light/80 border border-primary-dark/15 text-primary-dark px-8 py-4 rounded-full font-sans font-extrabold text-sm transition-all duration-300 hover:border-primary-dark/30 active:scale-98"
              >
                Lihat Menu
                <ArrowRight className="w-4 h-4 opacity-70" />
              </a>
            </div>

            {/* Features/Stats Indicators */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-8 w-full border-t border-primary-dark/10">
              <div className="space-y-1">
                <span className="block font-display font-black text-2xl sm:text-3xl text-primary-dark">100%</span>
                <span className="block font-sans text-[10px] sm:text-xs text-primary-dark/65 font-bold uppercase tracking-wider">Biji Kopi Lokal</span>
              </div>
              <div className="space-y-1 border-l border-primary-dark/10 pl-4 sm:pl-8">
                <span className="block font-display font-black text-2xl sm:text-3xl text-primary-dark">Fresh</span>
                <span className="block font-sans text-[10px] sm:text-xs text-primary-dark/65 font-bold uppercase tracking-wider">Diseduh Spesial</span>
              </div>
              <div className="space-y-1 border-l border-primary-dark/10 pl-4 sm:pl-8">
                <span className="block font-display font-black text-2xl sm:text-3xl text-primary-dark">Moka Pot</span>
                <span className="block font-sans text-[10px] sm:text-xs text-primary-dark/65 font-bold uppercase tracking-wider">Seduh Tradisional</span>
              </div>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-sm sm:max-w-md aspect-square rounded-[32px] overflow-hidden shadow-premium border border-primary-dark/5 bg-cream-light/30 p-2 animate-float">
              <div className="relative w-full h-full rounded-[24px] overflow-hidden">
                <Image
                  src="/images/hero-coffee.png"
                  alt="Iced coffee milk with layering on a wooden plate"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
