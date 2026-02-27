import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="py-16 px-4 border-t border-border">
      <div className="container mx-auto max-w-5xl">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">TryxHôtel</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Un hôtel boutique pensé pour offrir une expérience unique alliant confort moderne et charme authentique.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+33143250653" className="hover:text-foreground transition-colors">01 43 25 06 53</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                contact@tryxhotel.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                12 Rue de la Paix, Paris
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#rooms" className="hover:text-foreground transition-colors">Nos Chambres</a></li>
              <li><a href="#comfort" className="hover:text-foreground transition-colors">Services</a></li>
              <li><a href="tel:+33143250653" className="hover:text-foreground transition-colors">Réserver</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 TryxHôtel. Tous droits réservés.
          </p>
          <p className="text-xs text-muted-foreground">
            Propulsé par <span className="font-medium text-foreground">TryxDigital</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
