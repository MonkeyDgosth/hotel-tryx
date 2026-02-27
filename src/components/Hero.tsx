import heroImage from "@/assets/hero-hotel.jpg";
import BookingModal from "@/components/BookingModal";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-foreground/40" />

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <p className="text-primary-foreground/80 text-sm font-medium tracking-widest uppercase mb-4">
          Bienvenue chez TryxHôtel
        </p>
        <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6">
          Votre refuge de<br />sérénité & d'élégance
        </h1>
        <p className="text-primary-foreground/70 text-lg md:text-xl mb-10 max-w-xl mx-auto">
          Un séjour d'exception vous attend. Découvrez nos chambres pensées pour votre confort absolu.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#rooms"
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg hover:opacity-90 transition-opacity"
          >
            Voir les chambres
          </a>
          <BookingModal />
        </div>
      </div>
    </section>
  );
};

export default Hero;
