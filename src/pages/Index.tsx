import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import DrinksSection from "@/components/DrinksSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div style={{ minHeight: "100vh", background: "#008080" }}>
    <Navbar />
    <main style={{ background: "#008080", padding: "8px 0" }}>
      <HeroSection />
      <MenuSection />
      <DrinksSection />
      <GallerySection />
      <ReviewsSection />
      <AboutSection />
      <ContactSection />
    </main>
    <Footer />
  </div>
);

export default Index;
