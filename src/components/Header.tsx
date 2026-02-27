import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border/50">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-8">
        <Link to="/" className="text-xl font-semibold tracking-tight text-foreground">
          TryxHôtel
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Accueil
          </Link>
          <Link to="/chambres" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Chambres
          </Link>
          <a href="#comfort" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Services
          </a>
          <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </a>
        </nav>

        <Button asChild size="sm" className="gap-2">
          <a href="tel:+33143250653">
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">Appeler</span>
          </a>
        </Button>
      </div>
    </header>
  );
};

export default Header;
