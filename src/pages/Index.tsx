import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RoomsSection from "@/components/RoomsSection";
import ComfortSection from "@/components/ComfortSection";
import Footer from "@/components/Footer";
import FloatingShapes from "@/components/FloatingShapes";
import ParticleField from "@/components/ParticleField";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <FloatingShapes />
      <ParticleField />

      {/* Top blur bar */}
      <div className="blur-bar top-0 bg-background/60" />

      <Header />
      <Hero />
      <RoomsSection />
      <ComfortSection />
      <Footer />

      {/* Bottom blur bar */}
      <div className="blur-bar blur-bar-bottom bottom-0 bg-background/60" />
    </div>
  );
};

export default Index;
