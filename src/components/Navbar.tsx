import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Servicios', path: '/servicios' },
    { name: 'Galería', path: '/galeria' },
    { name: 'Sobre Nosotros', path: '/nosotros' },
    { name: 'Contacto', path: '/contacto' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled ? 'bg-dark-900/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src="https://i.imgur.com/GIeY1FU.png" 
            alt="Costa Luxe Detailing" 
            className="h-12 sm:h-16 md:h-24 w-auto object-contain transition-all duration-300" 
            referrerPolicy="no-referrer" 
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'text-sm font-medium tracking-wide uppercase transition-colors hover:text-gold-500',
                location.pathname === link.path ? 'text-gold-500' : 'text-gray-300'
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contacto"
            className="px-6 py-2.5 bg-gold-500 text-dark-900 font-semibold text-sm uppercase tracking-wider rounded hover:bg-gold-400 transition-colors"
          >
            Agendar
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gray-300 hover:text-gold-500 transition-colors"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-dark-900 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 sm:p-6">
              <img 
                src="https://i.imgur.com/GIeY1FU.png" 
                alt="Costa Luxe Detailing" 
                className="h-12 sm:h-16 w-auto object-contain" 
                referrerPolicy="no-referrer" 
              />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-300 hover:text-gold-500 transition-colors p-2"
              >
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-6 px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    'text-2xl font-serif tracking-wide transition-colors hover:text-gold-500 block w-full text-center py-3',
                    location.pathname === link.path ? 'text-gold-500' : 'text-gray-300'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contacto"
                className="mt-6 px-8 py-4 w-full max-w-xs text-center bg-gold-500 text-dark-900 font-semibold text-lg uppercase tracking-wider rounded hover:bg-gold-400 transition-colors"
              >
                Agendar
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
