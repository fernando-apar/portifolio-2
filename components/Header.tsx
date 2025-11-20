import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { OWNER_NAME, OWNER_TITLE } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Sobre Mim', href: '#about' },
    { name: 'Contato', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80; // Adjust based on header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsOpen(false);
    }
  };

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-neon-dark/90 backdrop-blur-md border-neon-blue/20 py-4 shadow-[0_4px_30px_rgba(0,243,255,0.1)]' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo Area */}
          <a 
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center group cursor-pointer"
          >
            <div className="bg-gradient-to-r from-neon-blue to-neon-purple p-2 rounded-lg mr-3 group-hover:shadow-[0_0_15px_rgba(0,243,255,0.5)] transition-all duration-300">
              <Terminal className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white tracking-tight group-hover:text-neon-blue transition-colors">
                {OWNER_NAME}
              </span>
              <span className="text-xs text-gray-400 font-mono hidden sm:block">
                {OWNER_TITLE}
              </span>
            </div>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative text-gray-300 hover:text-neon-green font-medium transition-colors duration-300 text-sm uppercase tracking-wider group cursor-pointer"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-neon-green transition-all duration-300 group-hover:w-full shadow-[0_0_8px_#0aff00]"></span>
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-8 w-8 text-neon-purple" /> : <Menu className="h-8 w-8 text-neon-blue" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden fixed inset-0 bg-black/95 backdrop-blur-xl z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '0', paddingTop: '100px' }}
      >
         {/* Close button for mobile inside the menu to be sure */}
         <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-gray-300 hover:text-white focus:outline-none"
            >
              <X className="h-8 w-8 text-neon-purple" />
          </button>

        <div className="flex flex-col items-center space-y-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-2xl text-white font-bold hover:text-neon-blue transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;