import { GraduationCap, Wallet, Coffee, Sparkles } from "lucide-react";
import { whyKoperData } from "@/data/whyKoper";

export default function WhyKoperSection() {
  const renderIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 transition-colors duration-300" };
    switch (iconName) {
      case "GraduationCap":
        return <GraduationCap {...props} />;
      case "Wallet":
        return <Wallet {...props} />;
      case "Coffee":
        return <Coffee {...props} />;
      case "Sparkles":
        return <Sparkles {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  return (
    <section id="why-koper" className="py-24 bg-cream-light/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-sage-dark bg-sage/10 px-3.5 py-1 rounded-full">
            Keunggulan Kami
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark tracking-tight leading-tight">
            Kenapa Pelajar Memilih KOPER?
          </h2>
          <p className="font-sans text-primary-dark/65 text-sm sm:text-base max-w-md mx-auto">
            Kombinasi rasa premium dan kecocokan gaya hidup untuk mendukung keseharianmu.
          </p>
        </div>

        {/* Benefits Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyKoperData.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col items-center text-center bg-cream p-8 rounded-2xl border border-primary-dark/5 shadow-premium hover:shadow-premium-hover hover:-translate-y-1 hover:bg-cream-light/30 transition-all duration-300"
            >
              {/* Icon Container with interactive color-flip on hover */}
              <div className="w-14 h-14 rounded-2xl bg-sage/15 text-sage-dark flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-105 group-hover:bg-sage group-hover:text-cream">
                {renderIcon(item.iconName)}
              </div>
              
              <h3 className="font-display font-bold text-lg text-primary-dark mb-2 tracking-tight">
                {item.title}
              </h3>
              
              <p className="font-sans text-xs sm:text-sm text-primary-dark/70 leading-relaxed font-medium">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
