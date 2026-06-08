import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-cream-light/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Photo of Students studying with modern offset border backing */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/3]">
              {/* Premium offset backing panel */}
              <div className="absolute inset-0 bg-sage/10 rounded-[32px] transform rotate-2 translate-x-3 translate-y-3 pointer-events-none" />
              
              {/* Main Image Container */}
              <div className="relative w-full h-full rounded-[32px] overflow-hidden border-4 border-cream shadow-premium">
                <Image
                  src="/images/about-coffee.png"
                  alt="Students studying and drinking coffee"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>

          {/* Right Side: Text Story Column */}
          <div className="lg:col-span-6 space-y-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-sage-dark bg-sage/10 px-3.5 py-1 rounded-full">
                Tentang Kami
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-primary-dark tracking-tight leading-tight">
                Cerita di Balik <br className="hidden sm:inline" />
                Setiap Tegukan KOPER
              </h2>
            </div>
            
            <div className="space-y-5 font-sans text-sm sm:text-base text-primary-dark/80 leading-relaxed max-w-xl font-medium">
              <p>
                KOPER lahir dari sebuah keresahan sederhana: sulitnya mencari kopi berkualitas tinggi yang tidak menguras dompet pelajar. Kami percaya bahwa setiap pelajar berhak mendapatkan asupan energi terbaik untuk meraih mimpi-mimpinya.
              </p>
              <p>
                Menggunakan metode seduh tradisional Moka Pot dan biji kopi pilihan dari petani lokal, kami menyajikan lebih dari sekedar minuman. Kami menyajikan dukungan, semangat, dan teman setia di setiap perjuangan akademismu.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
