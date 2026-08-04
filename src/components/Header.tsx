import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="fixed w-full bg-primary/95 backdrop-blur-md z-50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <img src="/images/logo.png" alt="Logo Club Lechero" className="h-10 w-10 rounded-full object-cover shadow-sm border border-white/20" />
            <img src="/images/Club_transparent.png" alt="Club Lechero" className="ml-3 h-7 sm:h-8 md:h-9 w-auto object-contain" />
          </div>

          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#inicio" className="text-white/90 hover:text-white transition-colors font-medium">Inicio</a>
            <a href="#nosotros" className="text-white/90 hover:text-white transition-colors font-medium">Quiénes Somos</a>
            <a href="#impacto" className="text-white/90 hover:text-white transition-colors font-medium">Qué Hacemos</a>
            <a href="#ayudar" className="text-white/90 hover:text-white transition-colors font-medium">Cómo Ayudar</a>
            <a href="#faq" className="text-white/90 hover:text-white transition-colors font-medium">FAQs</a>
            <a href="#contacto" className="text-white/90 hover:text-white transition-colors font-medium">Contacto</a>
            <a 
              href="#sumate" 
              className="bg-white hover:bg-gray-50 text-primary px-6 py-2.5 rounded-full font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Hacete Socio
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-primary/95 border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#inicio" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-primary-dark rounded-md">Inicio</a>
            <a href="#nosotros" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-primary-dark rounded-md">Quiénes Somos</a>
            <a href="#impacto" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-primary-dark rounded-md">Qué Hacemos</a>
            <a href="#ayudar" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-primary-dark rounded-md">Cómo Ayudar</a>
            <a href="#faq" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-primary-dark rounded-md">FAQs</a>
            <a href="#contacto" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-primary-dark rounded-md">Contacto</a>
            <a href="#sumate" onClick={toggleMenu} className="block px-3 py-2 mt-4 text-center text-base font-bold text-primary bg-white rounded-md shadow-sm">Hacete Socio</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
