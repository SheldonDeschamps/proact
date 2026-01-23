import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#/" className="text-primary text-2xl">
              Proact
            </a>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#/" className="text-foreground hover:text-primary transition-colors">
              Accueil & ADN
            </a>
            <a href="#/fonctionnement" className="text-foreground hover:text-primary transition-colors">
              Fonctionnement & Équipe
            </a>
          </nav>
          
          {/* CTA Button */}
          <Button asChild className="hidden md:inline-flex">
            <a href="mailto:yproact@gmail.com">Nous contacter</a>
          </Button>
          
          {/* Mobile menu button */}
          <Button variant="ghost" size="sm" className="md:hidden text-primary">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
        </div>
      </div>
    </header>
  );
}
