import { Link, useNavigate } from '@tanstack/react-router';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Trophy, LayoutDashboard, Heart, History, User, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { user, login, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Charities', icon: Heart, to: '/charities' },
    { label: 'Draws', icon: History, to: '/draws' },
  ];

  const authItems = [
    { label: 'Dashboard', icon: LayoutDashboard, to: '/dashboard' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Trophy className="w-8 h-8 text-primary" />
          <span className="text-xl font-display font-bold tracking-tight">GOLF HEROES</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2"
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
          {isAuthenticated && authItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2"
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate({ to: '/admin' })}>
                <User className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={logout}>
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          ) : (
            <Button onClick={() => login()}>Sign In</Button>
          )}
        </div>
      </div>
    </nav>
  );
}
