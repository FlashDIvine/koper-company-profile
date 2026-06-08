"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1" aria-label={`Rating ${rating} bintang`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? "fill-[#C5A880] text-[#C5A880]" : "text-primary-dark/10"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section id="testimonials" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-sage-dark bg-sage/10 px-3.5 py-1 rounded-full">
            Testimoni
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark tracking-tight leading-tight">
            Apa Kata Rekan Seperjuangan?
          </h2>
          <p className="font-sans text-primary-dark/65 text-sm sm:text-base max-w-md mx-auto">
            Dengar langsung pengalaman mereka belajar bareng KOPER.
          </p>
        </div>

        {/* Mobile View (Carousel/Slider) */}
        <div className="block md:hidden relative max-w-md mx-auto">
          <div className="bg-white p-8 rounded-3xl border border-primary-dark/5 shadow-premium text-left min-h-[260px] flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Quote className="w-8 h-8 text-sage/30 fill-sage/5" />
                {renderStars(testimonials[activeIndex].rating)}
              </div>
              
              <p className="font-sans text-sm text-primary-dark/80 leading-relaxed font-medium italic">
                &ldquo;{testimonials[activeIndex].comment}&rdquo;
              </p>
            </div>

            {/* Profile info */}
            <div className="flex items-center gap-3 mt-6 pt-4 border-t border-primary-dark/5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-sage/20 bg-cream-light">
                <Image
                  src={testimonials[activeIndex].avatar}
                  alt={testimonials[activeIndex].name}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <h4 className="font-display font-extrabold text-sm text-primary-dark">
                  {testimonials[activeIndex].name}
                </h4>
                <p className="font-sans text-xs text-primary-dark/60 font-bold">
                  {testimonials[activeIndex].role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Controls (Mobile) */}
          <div className="flex items-center justify-between mt-6 px-4">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full bg-white border border-primary-dark/10 text-primary-dark hover:bg-primary-dark hover:text-cream active:scale-95 transition-all shadow-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index ? "w-5 bg-sage" : "w-2 bg-primary-dark/15"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2.5 rounded-full bg-white border border-primary-dark/10 text-primary-dark hover:bg-primary-dark hover:text-cream active:scale-95 transition-all shadow-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop View (Grid Layout) */}
        <div className="hidden md:grid grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="flex flex-col justify-between bg-white p-8 rounded-3xl border border-primary-dark/5 shadow-premium hover:shadow-premium-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Quote className="w-8 h-8 text-sage/30 fill-sage/5" />
                  {renderStars(testimonial.rating)}
                </div>
                
                <p className="font-sans text-sm text-primary-dark/80 leading-relaxed font-medium italic">
                  &ldquo;{testimonial.comment}&rdquo;
                </p>
              </div>

              {/* Profile */}
              <div className="flex items-center gap-3 mt-8 pt-4 border-t border-primary-dark/5">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-sage/20 bg-cream-light">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-xs text-primary-dark">
                    {testimonial.name}
                  </h4>
                  <p className="font-sans text-[10px] text-primary-dark/60 font-bold">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
