import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Instagram, Facebook, Music } from 'lucide-react';

export default function Footer() {
  const [logoError, setLogoError] = useState(false);
  const location = useLocation();

  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-[#2C3E50] text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            {!logoError ? (
              <img 
                src="/images/logo-white.png" 
                alt="Terra Tefra Logo" 
                className="h-12 w-auto mb-4"
                onError={() => setLogoError(true)}
              />
            ) : (
              <h3 className="font-serif text-2xl mb-4">Terra Tefra</h3>
            )}
            <p className="text-white/80">
              La cornice perfetta per ogni evento
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Link Rapidi</h4>
            <div className="space-y-2">
              <button
                onClick={() => scrollToSection('home')}
                className="block text-white/80 hover:text-[#D4AF37] transition-colors"
              >
                Home
              </button>
              <Link
                to="/chi-siamo"
                className="block text-white/80 hover:text-[#D4AF37] transition-colors"
              >
                Chi Siamo
              </Link>
              <button
                onClick={() => scrollToSection('eventi')}
                className="block text-white/80 hover:text-[#D4AF37] transition-colors"
              >
                Eventi
              </button>
              <Link
                to="/contatti"
                className="block text-white/80 hover:text-[#D4AF37] transition-colors"
              >
                Contatti
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Social Media</h4>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/terratefra?igsh=MTM2M2N1cDhpc2Q5NQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
                aria-label="Instagram Terra Tefra"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/share/18JkuspWcP/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
                aria-label="Facebook Terra Tefra"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.tiktok.com/@terratefra?_r=1&_t=ZN-939Ps2aBoyB"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
                aria-label="TikTok Terra Tefra"
              >
                <Music size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/60">
          <p>&copy; 2026 Terra Tefra. Tutti i diritti riservati.</p>
        </div>
      </div>
    </footer>
  );
}
