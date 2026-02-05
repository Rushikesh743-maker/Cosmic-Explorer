import { Rocket, Github, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="glass border-t border-border/50 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <Rocket className="h-4 w-4 text-primary" />
            </div>
            <span className="font-display font-bold text-foreground">
              Cosmo<span className="text-primary">Hub</span>
            </span>
          </Link>

          {/* Links */}
          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">
              Explorer
            </Link>
            <Link to="/events" className="hover:text-primary transition-colors">
              Events
            </Link>
            <Link to="/facts" className="hover:text-primary transition-colors">
              Facts
            </Link>
          </nav>

          {/* Credits */}
          <p className="text-sm text-muted-foreground">
            Built for space enthusiasts 🚀
          </p>
        </div>

        <div className="mt-8 pt-4 border-t border-border/30 text-center text-xs text-muted-foreground">
          <p>
            Data powered by NASA Open APIs • Made with ❤️ for the cosmos
          </p>
        </div>
      </div>
    </footer>
  );
}
