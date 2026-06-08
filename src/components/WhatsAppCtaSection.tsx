"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Check } from "lucide-react";
import { getDefaultWhatsAppLink } from "@/lib/whatsapp";

export default function WhatsAppCtaSection() {
  const [whatsAppLink, setWhatsAppLink] = useState("");

  useEffect(() => {
    setWhatsAppLink(getDefaultWhatsAppLink());
  }, []);

  return (
    <section id="contact" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-primary-dark to-[#24150e] text-cream rounded-[36px] py-16 px-8 sm:px-16 text-center overflow-hidden border border-primary/10 shadow-2xl">
          {/* Background subtle decoration spots */}
          <div className="absolute top-[-50%] left-[-20%] w-[550px] h-[550px] rounded-full bg-cream-light/5 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-50%] right-[-20%] w-[550px] h-[550px] rounded-full bg-sage/5 blur-[120px] pointer-events-none" />

          <div className="max-w-3xl mx-auto space-y-8 relative z-10">
            <div className="space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-sage bg-sage/10 px-3.5 py-1 rounded-full border border-sage/20">
                Pesan Cepat
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight">
                Siap Temani Belajarmu Hari Ini?
              </h2>
              <p className="font-sans text-xs sm:text-sm md:text-base text-cream-light/80 max-w-xl mx-auto leading-relaxed font-medium">
                Jangan biarkan tugas menumpuk tanpa energi. Pesan kopimu sekarang dan rasakan bedanya fokus belajar bareng KOPER.
              </p>
            </div>

            {/* CTA Button and trust checkmarks container */}
            <div className="flex flex-col items-center justify-center space-y-6 pt-2">
              <a
                href={whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-sage hover:bg-sage-dark text-cream px-8 py-4 rounded-full font-sans font-extrabold text-sm sm:text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageCircle className="w-5 h-5 fill-cream text-cream" />
                Pesan Kopi Sekarang
              </a>

              {/* Conversion Trust Elements */}
              <div className="flex flex-wrap items-center justify-center gap-y-2.5 gap-x-6 text-xs sm:text-sm text-cream-light/70 font-semibold font-sans">
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-sage/20 flex items-center justify-center text-sage">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Tanpa Minimum Order</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-sage/20 flex items-center justify-center text-sage">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Bayar via E-Wallet</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-sage/20 flex items-center justify-center text-sage">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>Siap Antar ke Kos/Kampus</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
