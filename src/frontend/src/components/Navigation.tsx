import { Link, useNavigate } from '@tanstack/react-router';
import { Menu, X, Home, Building2, MapPin, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/properties', label: 'Properties', icon: Building2 },
    { href: '/locations', label: 'Locations', icon: MapPin },
    { href: '/testimonials', label: 'Testimonials', icon: MessageSquare },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">Property India</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                onClick={() => navigate({ to: link.href })}
                className="text-foreground/80 hover:text-foreground"
              >
                {link.label}
              </Button>
            ))}
            <Button
              onClick={() => navigate({ to: '/properties' })}
              className="ml-4"
            >
              Get Started
            </Button>
          </nav>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 mt-8">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Button
                      key={link.href}
                      variant="ghost"
                      onClick={() => {
                        navigate({ to: link.href });
                        setIsOpen(false);
                      }}
                      className="justify-start text-lg"
                    >
                      <Icon className="mr-3 h-5 w-5" />
                      {link.label}
                    </Button>
                  );
                })}
                <Button
                  onClick={() => {
                    navigate({ to: '/properties' });
                    setIsOpen(false);
                  }}
                  className="mt-4"
                >
                  Get Started
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
