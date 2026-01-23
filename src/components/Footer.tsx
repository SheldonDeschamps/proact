export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-primary to-secondary text-primary-foreground py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
          <div>
            <h3 className="mb-4 text-primary-foreground">Proact</h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Accompagnateur du changement dans le bien-être et la performance. Nous plaçons l'humain et
              l'agilité au cœur des organisations pour des transformations durables.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-primary-foreground">Contact</h4>
            <div className="grid gap-6 text-primary-foreground/80 md:grid-cols-2">
              <div>
                <p className="text-primary-foreground/70 text-sm mb-1">Adresse</p>
                <p>Bd Abdelmoumen, angle rue Pasquier</p>
                <p>Imm B, No 4, RDC - Casablanca</p>
              </div>
              <div>
                <p className="text-primary-foreground/70 text-sm mb-1">Téléphones</p>
                <a href="tel:+212661410580" className="block hover:text-primary-foreground transition-colors">
                  06 61 41 05 80
                </a>
                <a href="tel:+212661410583" className="block hover:text-primary-foreground transition-colors">
                  06 61 41 05 83
                </a>
              </div>
              <div>
                <p className="text-primary-foreground/70 text-sm mb-1">Emails</p>
                <a href="mailto:yproact@gmail.com" className="block hover:text-primary-foreground transition-colors">
                  yproact@gmail.com
                </a>
                <a href="mailto:y.nejjar@proactcloud.com" className="block hover:text-primary-foreground transition-colors">
                  y.nejjar@proactcloud.com
                </a>
                <a href="mailto:m.britel@proactcloud.com" className="block hover:text-primary-foreground transition-colors">
                  m.britel@proactcloud.com
                </a>
              </div>
              <div>
                <p className="text-primary-foreground/70 text-sm mb-1">Site web</p>
                <a href="https://www.proact.ma" className="hover:text-primary-foreground transition-colors">
                  www.proact.ma
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/30 mt-6 pt-6 text-center text-primary-foreground/80">
          <p>&copy; 2025 Proact Coaching. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
