import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, GraduationCap, MapPin, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MENU_ITEMS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Academics', path: '/academics' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Holistic Development', path: '/holistic' },
  { name: 'Results', path: '/results' },
  { name: 'Career Guidance', path: '/career' },
  { name: 'Contact Us', path: '/contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when location changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Bar */}
      <div className="hidden lg:block bg-brand-maroon text-white/90 text-xs py-2 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <a href="tel:+914426565151" className="flex items-center hover:text-white">
              <Phone className="w-3 h-3 mr-2" />
              <span>+91 44 2656 5151</span>
            </a>
            <a href="mailto:info@velammalbodhicampus.com" className="flex items-center hover:text-white">
              <Mail className="w-3 h-3 mr-2" />
              <span>info@velammalbodhicampus.com</span>
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <button className="bg-brand-orange hover:bg-orange-600 text-white px-3 py-1 rounded-sm font-medium transition-colors">
              Admissions 2025-26
            </button>
            <button className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded-sm transition-colors border border-white/20">
              Pay Online
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`bg-white transition-all duration-300 shadow-md ${isScrolled ? 'py-1' : 'py-3'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-3 group">
            <div className="relative">
               <div className="bg-brand-maroon rounded-full p-2 group-hover:scale-110 transition-transform">
                 <GraduationCap className="w-8 h-8 text-white" />
               </div>
               <div className="absolute -bottom-1 -right-1 bg-brand-orange w-3 h-3 rounded-full border-2 border-white"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-serif font-bold text-brand-maroon leading-tight">
                VELAMMAL BODHI CAMPUS
              </span>
              <span className="text-[10px] md:text-xs tracking-widest text-brand-charcoal/60 uppercase font-bold">
                Excellence thru Education
              </span>
            </div>
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {MENU_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-semibold tracking-tight transition-all relative py-2 border-b-2 ${
                    isActive
                      ? 'text-brand-maroon border-brand-orange'
                      : 'text-brand-charcoal/70 border-transparent hover:text-brand-maroon hover:border-brand-maroon/30'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <button className="p-2 text-brand-charcoal/50 hover:text-brand-maroon transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center space-x-4">
            <button className="p-2 bg-brand-maroon/5 text-brand-maroon rounded-full">
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-brand-maroon bg-white rounded-md border border-brand-maroon/10 shadow-sm"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-brand-maroon/5 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {MENU_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-lg font-bold py-3 px-4 rounded-xl transition-all ${
                      isActive
                        ? 'bg-brand-maroon text-white'
                        : 'text-brand-charcoal hover:bg-brand-maroon/5'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <div className="pt-6 border-t border-brand-maroon/10 space-y-4">
                <button className="w-full bg-brand-maroon text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-maroon/20">
                  Admissions 2025-26
                </button>
                <div className="flex justify-center space-x-6 text-sm text-brand-charcoal/60 font-medium pt-2">
                  <a href="tel:+914426565151" className="flex items-center">
                    <Phone className="w-4 h-4 mr-2 text-brand-orange" />
                    Call
                  </a>
                  <a href="mailto:info@velammalbodhicampus.com" className="flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-brand-orange" />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
