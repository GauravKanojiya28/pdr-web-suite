import { Trophy, Heart, Shield, HelpCircle } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export function Footer() {
  return (
    <footer className="bg-background border-t pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-8 h-8 text-primary" />
            <span className="text-xl font-display font-bold tracking-tight">GOLF HEROES</span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
            The modern golf platform for players who want to track their progress and give back to the causes they love.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="font-display font-bold text-lg">PLATFORM</h4>
          <nav className="flex flex-col gap-3">
            <Link to="/charities" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Charities
            </Link>
            <Link to="/draws" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              Monthly Draws
            </Link>
          </nav>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="font-display font-bold text-lg">LEGAL</h4>
          <nav className="flex flex-col gap-3">
            <Link to="/" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Privacy Policy
            </Link>
            <Link to="/" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2">
              <HelpCircle className="w-4 h-4" />
              Terms of Service
            </Link>
          </nav>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="font-display font-bold text-lg">CONTACT</h4>
          <nav className="flex flex-col gap-3">
            <p className="text-muted-foreground text-sm">support@golfheroes.co.in</p>
            <p className="text-muted-foreground text-sm">Mumbai, India</p>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} Golf Heroes. All rights reserved.
        </p>
        <p className="text-muted-foreground text-xs flex items-center gap-2">
          Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for the Golf Community
        </p>
      </div>
    </footer>
  );
}
