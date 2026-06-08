"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { products } from "@/data/products";
import { getProductOrderLink } from "@/lib/whatsapp";

export default function FavoriteMenuSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Determine categories/badges for the 3 products
  const productCategories: Record<string, string> = {
    "es-kopi-susu-koper": "Signature",
    "kopi-hitam-original": "Classic Black",
    "kopi-susu-gula-aren": "Sweet Series",
  };

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const offset = direction === "left" ? -320 : 320;
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      // Run once initially and on resize
      checkScroll();
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (el) el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  return (
    <section id="menu" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Slider Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-sage-dark bg-sage/10 px-3.5 py-1 rounded-full">
              Menu Pilihan
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark tracking-tight">
              Menu Favorit Kami
            </h2>
            <p className="font-sans text-primary-dark/70 text-sm sm:text-base max-w-md">
              Pilihan kopi terbaik untuk menyalakan fokus belajar dan harimu.
            </p>
          </div>
          
          {/* Slider Controls (Hidden on desktop since all items are fully visible in the grid) */}
          <div className="flex gap-2.5 md:hidden">
            <button
              onClick={() => handleScroll("left")}
              disabled={!canScrollLeft}
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all ${
                canScrollLeft
                  ? "border-primary-dark text-primary-dark bg-cream hover:bg-cream-light"
                  : "border-primary-dark/10 text-primary-dark/20 bg-cream-light/30 cursor-not-allowed"
              }`}
              aria-label="Previous menu items"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleScroll("right")}
              disabled={!canScrollRight}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${
                canScrollRight
                  ? "bg-primary-dark text-cream hover:bg-primary shadow-sm"
                  : "bg-primary-dark/20 text-cream/40 cursor-not-allowed"
              }`}
              aria-label="Next menu items"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Products Snap Scrolling Carousel on mobile, Standard 3-column Grid on desktop */}
        <div
          ref={scrollRef}
          className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-x-visible snap-x snap-mandatory pb-6 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {products.map((product) => {
            const orderLink = getProductOrderLink(product.name);
            const category = productCategories[product.id] || "Signature";

            return (
              <div
                key={product.id}
                className="snap-center shrink-0 w-[82%] sm:w-[50%] md:w-auto group flex flex-col bg-white rounded-3xl overflow-hidden border border-primary-dark/5 shadow-premium hover:shadow-premium-hover transition-all duration-300"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] w-full bg-cream-light/40 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 80vw, 33vw"
                  />
                  
                  {/* Floating Best Seller Badge */}
                  {product.isBestSeller && (
                    <div className="absolute top-4 left-4 bg-primary-dark text-cream px-3 py-1 rounded-full font-sans font-extrabold text-[10px] uppercase tracking-wider shadow-sm">
                      Best Seller
                    </div>
                  )}

                  {/* Category Badge */}
                  <div className="absolute bottom-4 left-4 bg-cream/90 backdrop-blur-md text-primary-dark/80 px-3 py-1 rounded-full font-sans font-bold text-[10px] uppercase tracking-wide border border-primary-dark/5">
                    {category}
                  </div>
                </div>

                {/* Product Details */}
                <div className="flex flex-col flex-grow p-6 justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-display font-extrabold text-lg text-primary-dark transition-colors group-hover:text-primary">
                      {product.name}
                    </h3>
                    
                    <p className="font-sans text-xs sm:text-sm text-primary-dark/70 leading-relaxed min-h-[40px]">
                      {product.description}
                    </p>
                  </div>
                  
                  {/* Price and Order Action */}
                  <div className="flex items-center justify-between pt-3 border-t border-primary-dark/5">
                    <span className="font-sans font-black text-base sm:text-lg text-primary-dark">
                      {product.formattedPrice}
                    </span>
                    
                    <a
                      href={orderLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-sage hover:bg-sage-dark text-cream px-5 py-2.5 rounded-full font-sans font-extrabold text-xs tracking-wide transition-all duration-300 shadow-sm active:scale-95"
                      title={`Pesan ${product.name} via WhatsApp`}
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-cream text-cream" />
                      Pesan
                    </a>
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
