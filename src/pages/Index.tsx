import LoadingWrapper from "@/components/beauty/LoadingScreen";
import Navbar from "@/components/beauty/Navbar";
import HeroSection from "@/components/beauty/HeroSection";
import AboutSection from "@/components/beauty/AboutSection";
import BrandStatsSection from "@/components/beauty/BrandStatsSection";
import HighlightsSection from "@/components/beauty/HighlightsSection";
import FeaturesSection from "@/components/beauty/FeaturesSection";
import BestsellersSection from "@/components/beauty/BestsellersSection";
import HowItWorksSection from "@/components/beauty/HowItWorksSection";
import GallerySection from "@/components/beauty/GallerySection";
import TestimonialsSection from "@/components/beauty/TestimonialsSection";
import PromoSection from "@/components/beauty/PromoSection";
import FAQSection from "@/components/beauty/FAQSection";
import ContactSection from "@/components/beauty/ContactSection";
import Footer from "@/components/beauty/Footer";
import WhatsAppButton from "@/components/beauty/WhatsAppButton";
import ScrollToTop from "@/components/beauty/ScrollToTop";

const Index = () => (
  <LoadingWrapper>
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <BrandStatsSection />
        <AboutSection />
        <HighlightsSection />
        <BestsellersSection />
        <FeaturesSection />
        <HowItWorksSection />
        <GallerySection />
        <TestimonialsSection />
        <PromoSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  </LoadingWrapper>
);

export default Index;
