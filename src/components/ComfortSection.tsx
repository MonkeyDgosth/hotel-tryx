import { Wifi, HeartHandshake, Coffee } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const COMFORT_ITEMS = [
  {
    icon: Wifi,
    title: "Wi-Fi Haut Débit",
    description: "Connexion fibre optique dans tout l'établissement, gratuite et illimitée.",
  },
  {
    icon: HeartHandshake,
    title: "Accueil Chaleureux",
    description: "Notre équipe vous accueille 24h/24 avec attention et bienveillance.",
  },
  {
    icon: Coffee,
    title: "Petit-Déjeuner Gourmet",
    description: "Buffet de produits frais et locaux servi chaque matin en terrasse.",
  },
];

const ComfortSection = () => {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation();

  return (
    <section id="comfort" className="py-24 px-4 bg-secondary/50">
      <div className="container mx-auto max-w-5xl">
        <div
          ref={sectionRef}
          className={`text-center mb-16 transition-all duration-700 ${
            sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">
            Services
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Le confort avant tout
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {COMFORT_ITEMS.map((item, index) => {
            const { ref, isVisible } = useScrollAnimation(0.1);
            return (
              <div
                key={item.title}
                ref={ref}
                className={`text-center p-8 bg-card rounded-2xl border border-border shadow-sm hover:shadow-lg transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
                }`}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-6">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ComfortSection;
