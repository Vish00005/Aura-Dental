import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Clock, 
  MapPin, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export default function Header({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Treatments", href: "#treatments" },
    { label: "Specialists", href: "#doctors" },
    { label: "Transformations", href: "#transformations" },
    { label: "Technology", href: "#technology" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <>
      {/* 1. Top Announcement Bar */}
      <div className="bg-[#1B382B] text-[#F3EFEA] text-xs font-normal border-b border-[#2F5247]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row items-center justify-between gap-2">
          
          <div className="flex items-center flex-wrap justify-center md:justify-start gap-4 text-xs text-[#E1ECE6]/90">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#9EBFB1]" />
              <span>{CLINIC_INFO.timings.weekdays}</span>
            </span>
            <span className="hidden sm:inline-block text-[#9EBFB1]/40">•</span>
            <span className="hidden sm:flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#9EBFB1]" />
              <span>Indiranagar, Bengaluru (Valet Parking)</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <a 
              href={`tel:${CLINIC_INFO.phone}`} 
              className="flex items-center gap-1.5 text-[#E1ECE6] hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#9EBFB1]" />
              <span>Emergency: <strong className="text-white tracking-wide">{CLINIC_INFO.phone}</strong></span>
            </a>
            <span className="text-[#9EBFB1]/40">•</span>
            <span className="hidden lg:flex items-center gap-1 text-[#9EBFB1]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Class-B Sterilization</span>
            </span>
          </div>

        </div>
      </div>

      {/* 2. Main Sticky Navigation Header */}
      <header 
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          isScrolled 
            ? 'bg-[#FBFBFA]/95 backdrop-blur-md shadow-soft border-b border-stone-200/80 py-3.5' 
            : 'bg-[#FBFBFA] border-b border-stone-200 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#1B382B] text-[#F3EFEA] flex items-center justify-center font-serif text-xl font-bold tracking-tight shadow-soft-sm group-hover:bg-[#1E3D34] transition-colors">
              A
            </div>
            <div className="flex flex-col">
              <span className="font-serif-title text-xl sm:text-2xl font-bold tracking-tight text-[#1A202C] leading-tight">
                AURA DENTAL
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#718096]">
                Maxillofacial & Aesthetics
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#4A5568] hover:text-[#1B382B] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#1B382B] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B382B] hover:bg-[#1E3D34] active:scale-95 text-[#F3EFEA] rounded-xl font-medium text-xs sm:text-sm tracking-wide transition-all shadow-soft group cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#9EBFB1] group-hover:scale-110 transition-transform" />
              <span>Book on WhatsApp</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => onOpenBooking()}
              className="p-2 bg-[#1B382B] text-[#F3EFEA] rounded-lg"
              title="Quick WhatsApp Booking"
            >
              <MessageCircle className="w-4 h-4 text-[#9EBFB1]" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#1A202C] hover:bg-stone-200/60 rounded-lg transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FBFBFA] border-b border-stone-200 px-4 pt-3 pb-6 animate-fade-in space-y-4">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-[#1A202C] hover:bg-[#F3EFEA] rounded-lg flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-stone-400" />
                </a>
              ))}
            </nav>

            <div className="pt-2 border-t border-stone-200/80 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#1B382B] text-[#F3EFEA] rounded-xl font-medium text-sm"
              >
                <MessageCircle className="w-4 h-4 text-[#9EBFB1]" />
                <span>Book Appointment on WhatsApp</span>
              </button>
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-stone-300 text-[#1A202C] rounded-xl font-medium text-xs text-center"
              >
                <Phone className="w-3.5 h-3.5 text-stone-500" />
                <span>Direct Helpline: {CLINIC_INFO.phone}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
