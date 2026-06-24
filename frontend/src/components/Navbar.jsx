import { useState, useEffect } from 'react';
import { Menu, X, Shield } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Our Story', href: '#story' },
    { name: 'Training', href: '#training' },
    { name: 'Packages', href: '#packages' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-white/10 py-2' : 'bg-transparent py-3 md:py-4'}`}>
      <div className="w-full px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center group cursor-pointer" onClick={() => window.location.href = '/'}>
            <img 
              src="/logo.png" 
              alt="Fight Mechanics Logo" 
              className={`w-auto transition-all duration-300 group-hover:scale-105 ${isScrolled ? 'h-16 md:h-20' : 'h-24 md:h-28'}`} 
            />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium uppercase tracking-widest hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://forms.gle/45hGinxgXRu2VxRT9"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs tracking-widest uppercase inline-block text-center"
            >
              Book Free Trial
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-white"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-white/10 px-4 py-8 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium uppercase tracking-widest text-center"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://forms.gle/45hGinxgXRu2VxRT9"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full uppercase tracking-widest text-center"
          >
            Book Free Trial
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
