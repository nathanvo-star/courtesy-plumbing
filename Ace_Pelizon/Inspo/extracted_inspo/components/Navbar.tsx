import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Our Legacy', href: '#legacy' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className={`text-2xl font-serif font-bold tracking-tight ${isScrolled ? 'text-ace-blue' : 'text-white'}`}>
              ACE PELIZON<span className="text-ace-gold">.</span>
            </div>
            <div className={`hidden sm:block text-xs font-semibold tracking-widest uppercase border-l-2 pl-2 ${isScrolled ? 'text-slate-500 border-slate-300' : 'text-slate-300 border-white/30'}`}>
              Est. 1957
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold uppercase tracking-wider hover:text-ace-gold transition-colors ${
                  isScrolled ? 'text-slate-700' : 'text-white/90'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="tel:6265550199"
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all ${
                isScrolled 
                  ? 'bg-ace-blue text-white hover:bg-slate-800' 
                  : 'bg-white text-ace-blue hover:bg-slate-100'
              }`}
            >
              <Phone size={16} />
              (626) 555-0199
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-md ${isScrolled ? 'text-slate-800' : 'text-white'}`}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg border-t border-gray-100 py-4 px-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-800 font-semibold text-lg block py-2 border-b border-gray-100"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:6265550199" 
            className="w-full bg-ace-gold text-white py-3 rounded text-center font-bold"
          >
            Call Now
          </a>
        </div>
      )}
    </nav>
  );
};