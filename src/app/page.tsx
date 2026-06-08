import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyKoperSection from "@/components/WhyKoperSection";
import FavoriteMenuSection from "@/components/FavoriteMenuSection";
import AboutSection from "@/components/AboutSection";
import KoperDifferenceSection from "@/components/KoperDifferenceSection";
import TestimonialSection from "@/components/TestimonialSection";
import FaqSection from "@/components/FaqSection";
import WhatsAppCtaSection from "@/components/WhatsAppCtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WhyKoperSection />
        <FavoriteMenuSection />
        <AboutSection />
        <KoperDifferenceSection />
        <TestimonialSection />
        <FaqSection />
        <WhatsAppCtaSection />
      </main>
      <Footer />
    </>
  );
}
