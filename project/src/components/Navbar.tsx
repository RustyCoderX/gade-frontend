import React, { useState, useEffect } from 'react';
import { Scale, Menu, X, MessageCircle } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onChatToggle: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate, onChatToggle }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'search', label: 'Search Laws' },
    { id: 'ipc-reference', label: 'IPC Reference' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' 
        : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="bg-gradient-to-r from-navy-primary to-blue-accent-primary p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
              <Scale className="w-6 h-6 text-white" />
            </div>
            <span className={`font-bold text-xl transition-colors duration-300 ${
              isScrolled ? 'text-navy-primary' : 'text-white'
            }`}>
              LegalEase
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 ${
                  activeSection === item.id
                    ? 'bg-gold-primary text-navy-primary'
                    : isScrolled
                    ? 'text-text-secondary hover:text-navy-primary hover:bg-gray-100'
                    : 'text-white hover:text-gold-primary hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <button
              onClick={onChatToggle}
              className="bg-blue-accent-primary hover:bg-blue-accent-hover text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 flex items-center space-x-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask AI</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={onChatToggle}
              className="bg-blue-accent-primary text-white p-2 rounded-lg"
            >
              <MessageCircle className="w-5 h-5" />
            </button>
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                isScrolled ? 'text-navy-primary' : 'text-white'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 bg-white rounded-lg shadow-lg animate-fade-in">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 font-medium transition-colors duration-300 ${
                  activeSection === item.id
                    ? 'bg-gold-primary text-navy-primary'
                    : 'text-text-secondary hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;