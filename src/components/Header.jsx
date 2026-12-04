import React, { useState, useEffect } from 'react';
import {
  Phone,
  Clock,
  MapPin,
  MessageCircle,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export default function Header({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Treatments', href: '#treatments' },
    { label: 'Specialists', href: '#doctors' },
    { label: 'Transformations', href: '#transformations' },
    { label: 'Technology', href: '#technology' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      {/* Top Clinical Info Bar */}
      <div className="bg-sage-900 text-ivory-100 text-xs border-b border-sage-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center flex-wrap justify-center sm:justify-start gap-x-5 gap-y-1 text-sage-100">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-accent-light shrink-0" strokeWidth={1.75} />
              <span className="font-mono tabular-nums tracking-tight">{CLINIC_INFO.timings.weekdays}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-accent-light shrink-0" strokeWidth={1.75} />
              <span>Indiranagar, Bengaluru · Valet Parking</span>
            </span>
          </div>

          <a
            href={`tel:${CLINIC_INFO.phone}`}
            className="inline-flex items-center gap-1.5 text-ivory-100 hover:text-accent-light transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-accent-light shrink-0" strokeWidth={1.75} />
            <span>Emergency:</span>
            <span className="font-mono tabular-nums font-semibold tracking-tight">{CLINIC_INFO.phone}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 border-b border-stone-200 ${
          isScrolled
            ? 'bg-ivory-100/95 backdrop-blur-md shadow-soft py-3'
            : 'bg-ivory-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-sage-900 text-champagne-100 flex items-center justify-center font-serif text-xl font-bold pb-0.5 transition-colors group-hover:bg-sage-800">
              A
            </div>
            <div className="flex flex-col">
              <span className="font-serif-title text-xl font-bold tracking-tight text-charcoal leading-none">
                AURA DENTAL
              </span>
              <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-charcoal-subtle mt-1 leading-none">
                Indiranagar · Bengaluru
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-charcoal-muted hover:text-sage-900 transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden sm:flex items-center">
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 pl-4 pr-5 py-2.5 bg-sage-900 hover:bg-sage-800 active:scale-[0.98] text-ivory-100 rounded-xl font-semibold text-sm transition-all shadow-soft cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-accent-light shrink-0" strokeWidth={1.75} />
              <span>Book on WhatsApp</span>
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-sage-900 text-ivory-100 rounded-lg text-xs font-semibold"
              aria-label="Book on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-accent-light" strokeWidth={1.75} />
              <span>Book</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-charcoal hover:bg-champagne-100 rounded-lg transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.75} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-ivory-100 border-t border-stone-200 px-4 pt-3 pb-5 mt-3 animate-feedback-in space-y-3">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-champagne-100 rounded-lg flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-charcoal-subtle" strokeWidth={1.75} />
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-stone-200 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-sage-900 text-ivory-100 rounded-xl font-semibold text-sm"
              >
                <MessageCircle className="w-4 h-4 text-accent-light" strokeWidth={1.75} />
                <span>Book on WhatsApp</span>
              </button>
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-stone-300 text-charcoal rounded-xl font-medium text-xs"
              >
                <Phone className="w-4 h-4 text-charcoal-muted" strokeWidth={1.75} />
                <span className="font-mono tabular-nums">{CLINIC_INFO.phone}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
