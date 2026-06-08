import { Award, Bean, Flame, Droplets, Coffee } from "lucide-react";

export default function KoperDifferenceSection() {
  const steps = [
    {
      num: "01",
      icon: <Bean className="w-5 h-5 text-sage" />,
      title: "Biji Kopi Pilihan",
      desc: "Menggunakan biji kopi lokal arabika pilihan dengan tingkat gilingan medium-fine yang pas.",
    },
    {
      num: "02",
      icon: <Flame className="w-5 h-5 text-sage" />,
      title: "Pemanasan Presisi",
      desc: "Air dipanaskan secara konstan di kompartemen bawah untuk menghasilkan uap bertekanan.",
    },
    {
      num: "03",
      icon: <Droplets className="w-5 h-5 text-sage" />,
      title: "Ekstraksi Alami",
      desc: "Uap air panas naik melintasi bubuk kopi, mengekstrak sari pati kopi secara optimal.",
    },
    {
      num: "04",
      icon: <Coffee className="w-5 h-5 text-sage" />,
      title: "Hasil Seduh Tebal",
      desc: "Menghasilkan konsentrat kopi espresso tebal tanpa ampas, kaya rasa dan berkarakter.",
    },
  ];

  return (
    <section className="py-24 bg-primary-dark text-cream relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-50%] left-[-20%] w-[500px] h-[500px] rounded-full bg-sage/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-50%] right-[-20%] w-[500px] h-[500px] rounded-full bg-cream/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-sage bg-sage/10 px-3.5 py-1 rounded-full border border-sage/20">
            Metode Seduh Khas
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-cream tracking-tight">
            The KOPER Difference
          </h2>
          <p className="font-sans text-cream/70 text-sm sm:text-base">
            Proses seduh presisi Moka Pot tradisional dibalik setiap gelas kopi kami.
          </p>
        </div>

        {/* Featured Method Card */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-cream text-primary-dark p-8 sm:p-10 rounded-[32px] border border-sage/10 shadow-xl relative overflow-hidden">
            {/* Badge in top-right */}
            <div className="absolute top-6 right-6 w-11 h-11 rounded-full bg-sage/10 flex items-center justify-center text-sage-dark">
              <Award className="w-5 h-5" />
            </div>

            <div className="space-y-4 max-w-2xl">
              <span className="inline-block font-sans font-bold text-xs uppercase tracking-wider text-sage-dark bg-sage/15 px-3 py-1 rounded-full">
                Metode Moka Pot Tradisional
              </span>
              
              <h3 className="font-display font-black text-2xl sm:text-3xl tracking-tight text-primary-dark">
                Sari Kopi Tebal Setara Coffee Shop Premium
              </h3>
              
              <p className="font-sans text-sm sm:text-base text-primary-dark/85 leading-relaxed font-medium">
                Setiap cup diproses menggunakan Moka Pot untuk mengekstrak konsentrat kopi yang tebal dan kaya rasa, mirip dengan espresso mesin komersial, namun dengan harga yang tetap ramah untuk kantong pelajar.
              </p>
            </div>
          </div>
        </div>

        {/* Step-by-Step Brew Process */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-cream/5 border border-cream/10 p-6 rounded-2xl transition-all duration-300 hover:bg-cream/10 hover:border-cream/15 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cream/10 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="font-display font-black text-sm text-sage tracking-wider">
                    {step.num}
                  </span>
                </div>
                
                <h4 className="font-display font-bold text-base text-cream mb-2 tracking-tight">
                  {step.title}
                </h4>
              </div>
              
              <p className="font-sans text-xs sm:text-sm text-cream/70 leading-relaxed font-medium mt-1">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
