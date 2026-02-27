import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ROOMS_DATA } from "@/data/rooms";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const RoomCard = ({ room, index }: { room: typeof ROOMS_DATA[0]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.05);

  return (
    <div
      ref={ref}
      className={`group bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
      }`}
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          loading="lazy"
        />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-card-foreground">{room.name}</h3>
          <span className="text-primary font-bold text-lg whitespace-nowrap ml-3">
            {room.price.toLocaleString("fr-FR")}&nbsp;FCFA
            <span className="text-muted-foreground text-sm font-normal">/nuit</span>
          </span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">{room.description}</p>
        <div className="flex flex-wrap gap-2">
          {room.features.map((feature) => (
            <span
              key={feature}
              className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Chambres = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <div className="blur-bar top-0 bg-background/60" />
      <Header />

      <section className="pt-28 pb-24 px-4">
        <div className="container mx-auto max-w-7xl">
          <div
            ref={headerRef}
            className={`text-center mb-16 transition-all duration-700 ${
              headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">
              Toutes nos chambres
            </p>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground">
              Trouvez votre chambre idéale
            </h1>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {ROOMS_DATA.map((room, index) => (
              <RoomCard key={room.id} room={room} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <div className="blur-bar blur-bar-bottom bottom-0 bg-background/60" />
    </div>
  );
};

export default Chambres;
