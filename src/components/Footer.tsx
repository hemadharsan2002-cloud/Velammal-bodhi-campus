import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, GraduationCap } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-charcoal text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & About */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 text-white">
              <div className="bg-brand-orange rounded-full p-2">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold leading-tight">VELAMMAL</span>
                <span className="text-xs tracking-widest text-white/60 font-bold uppercase">BODHI CAMPUS</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Pioneering excellence in holistic education. We nurture future leaders with moral values, academic rigor, and creative thinking.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-orange transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-orange transition-colors duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-orange transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-orange transition-colors duration-300">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 border-l-4 border-brand-orange pl-4">Quick Links</h4>
            <ul className="space-y-4">
              {['About Us', 'Academic Programs', 'Admission Process', 'Student Life', 'Career Guidance', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/60 hover:text-brand-orange transition-colors duration-200 text-sm flex items-center">
                    <span className="mr-2">›</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 border-l-4 border-brand-orange pl-4">Information</h4>
            <ul className="space-y-4">
              {['Campus Tour', 'Fees Structure', 'Scholarships', 'Alumni', 'Events', 'Privacy Policy'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/60 hover:text-brand-orange transition-colors duration-200 text-sm flex items-center">
                    <span className="mr-2">›</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 border-l-4 border-brand-orange pl-4">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-1" />
                <p className="text-white/60 text-sm leading-snug">
                  123 Bodhi Lane, Education District, Chennai, Tamil Nadu - 600001
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Phone className="w-5 h-5 text-brand-orange shrink-0" />
                <p className="text-white/60 text-sm">+91 44 2656 5151</p>
              </div>
              <div className="flex items-center space-x-4">
                <Mail className="w-5 h-5 text-brand-orange shrink-0" />
                <p className="text-white/60 text-sm">info@velammalbodhicampus.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 font-medium">
          <p>© {new Date().getFullYear()} Velammal Bodhi Campus. All Rights Reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
