"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faqs";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId((prevId) => (prevId === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 bg-cream-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-sage-dark bg-sage/10 px-3.5 py-1 rounded-full">
            Tanya Jawab
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark tracking-tight leading-tight">
            Paling Sering Ditanyakan
          </h2>
          <p className="font-sans text-primary-dark/65 text-sm sm:text-base max-w-sm mx-auto">
            Semua jawaban atas kebingungan Anda seputar layanan KOPER.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className="bg-cream rounded-2xl border border-primary-dark/5 shadow-premium overflow-hidden transition-all duration-300"
              >
                {/* Accordion Header */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className={`flex items-center justify-between w-full p-6 text-left focus:outline-none transition-colors duration-300 ${
                    isOpen ? "bg-cream-light/25" : "hover:bg-cream-light/10"
                  }`}
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-bold text-base sm:text-lg text-primary-dark pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`flex-shrink-0 w-5 h-5 text-sage transition-transform duration-300 ${
                      isOpen ? "transform rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Accordion Content - CSS Grid Transition for buttery smooth height animation */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    transition: "grid-template-rows 300ms cubic-bezier(0.4, 0, 0.2, 1), opacity 300ms",
                    opacity: isOpen ? 1 : 0,
                  }}
                  className={`transition-all duration-300 ${
                    isOpen ? "border-t border-primary-dark/5" : ""
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-sans text-xs sm:text-sm text-primary-dark/75 p-6 leading-relaxed bg-cream-light/10">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
