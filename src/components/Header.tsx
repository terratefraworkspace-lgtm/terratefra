import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#2C3E50]/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            {!logoError && (
              <img 
                src="/images/logo.png" 
                alt="Terra Tefra Logo" 
                className="h-10 w-auto"
                onError={() => setLogoError(true)}
              />
            )}
            {logoError && (
              <span className="text-2xl font-serif text-white tracking-wide">Terra Tefra</span>
            )}
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-white hover:text-[#D4AF37] transition-colors"
            >
              Home
            </button>
            <Link
              to="/chi-siamo"
              className="text-white hover:text-[#D4AF37] transition-colors"
            >
              Chi Siamo
            </Link>
            <button
              onClick={() => scrollToSection('eventi')}
              className="text-white hover:text-[#D4AF37] transition-colors"
            >
              Eventi
            </button>
            <Link
              to="/contatti"
              className="text-white hover:text-[#D4AF37] transition-colors"
            >
              Contatti
            </Link>
            <a
              href="tel:3508952977"
              className="bg-[#D4AF37] text-[#2C3E50] px-6 py-2 rounded-full hover:bg-[#F4CF67] transition-all duration-300 hover:scale-105"
            >
              Prenota un evento
            </a>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <button
              onClick={() => scrollToSection('home')}
              className="block text-white hover:text-[#D4AF37] transition-colors"
            >
              Home
            </button>
            <Link
              to="/chi-siamo"
              className="block text-white hover:text-[#D4AF37] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Chi Siamo
            </Link>
            <button
              onClick={() => scrollToSection('eventi')}
              className="block text-white hover:text-[#D4AF37] transition-colors"
            >
              Eventi
            </button>
            <Link
              to="/contatti"
              className="block text-white hover:text-[#D4AF37] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contatti
            </Link>
            <a
              href="tel:3508952977"
              className="block bg-[#D4AF37] text-[#2C3E50] px-6 py-2 rounded-full hover:bg-[#F4CF67] transition-all text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Prenota un evento
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
