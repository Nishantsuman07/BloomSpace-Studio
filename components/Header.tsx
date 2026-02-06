
import React, { useState } from 'react';
import { NAV_LINKS } from '../constants';
import { Logo, MenuIcon, CloseIcon } from './icons';

interface HeaderProps {
  onContactClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onContactClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const NavLinks = ({ className }: { className?: string }) => (
    <nav className={`flex items-center space-x-8 ${className}`}>
      {NAV_LINKS.map((link) => (
        <a
          key={link.name}
          href={link.href}
          className="font-sans text-sm font-semibold text-text-dark hover:text-brand-green transition-colors duration-300"
          onClick={() => setIsMenuOpen(false)}
        >
          {link.name}
        </a>
      ))}
    </nav>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" aria-label="BloomSpace Studio Home"><Logo /></a>
        <div className="hidden lg:flex items-center space-x-8">
          <NavLinks />
          <button
            onClick={onContactClick}
            className="font-sans bg-brand-green text-white px-5 py-2 rounded-full font-semibold hover:bg-brand-green-light transition-all duration-300 transform hover:scale-105"
          >
            Get a Quote
          </button>
        </div>
        <div className="lg:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open menu">
            <MenuIcon className="h-6 w-6 text-brand-green" />
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-full bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      >
        <div
          className={`fixed top-0 right-0 h-full w-72 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center p-6 border-b">
            <h2 className="font-serif text-lg font-bold text-brand-green">Menu</h2>
            <button onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
              <CloseIcon className="h-6 w-6 text-brand-green" />
            </button>
          </div>
          <nav className="flex flex-col p-6 space-y-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-lg font-semibold text-text-dark hover:text-brand-green transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
             <button
                onClick={() => {
                  onContactClick();
                  setIsMenuOpen(false);
                }}
                className="w-full text-left font-sans bg-brand-green text-white px-5 py-3 rounded-lg font-semibold hover:bg-brand-green-light transition-all duration-300 transform hover:scale-105"
              >
                Get a Quote
              </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
