import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Car,
  Navigation,
  ExternalLink,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export default function Footer({ onOpenBooking }) {
  const openGoogleMaps = () => {
    const query = encodeURIComponent(`${CLINIC_INFO.name}, ${CLINIC_INFO.address}`);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${query}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <footer className="bg-sage-900 text-ivory-100 pt-16 pb-12 border-t border-sage-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Final Booking Strip */}
        <div className="bg-sage-800 rounded-2xl border border-sage-700 p-8 sm:p-10 mb-14 shadow-editorial flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-2.5">
            <h3 className="font-serif-title text-3xl sm:text-4xl font-bold text-ivory-100 leading-tight">
              Reserve Your Chair in Under a Minute
            </h3>
            <p className="text-sm sm:text-base text-sage-100 leading-relaxed">
              Send your preferred date and treatment on WhatsApp. Our coordinator confirms your slot within{' '}
              <span className="font-mono tabular-nums font-semibold text-ivory-100">15 minutes</span>.
            </p>
          </div>

          <button
            onClick={() => onOpenBooking()}
            className="w-full lg:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 bg-champagne-100 hover:bg-white active:scale-[0.98] text-sage-900 rounded-lg font-bold text-sm sm:text-base transition-all shadow-soft shrink-0 cursor-pointer group"
          >
            <MessageCircle className="w-5 h-5 text-sage-900 shrink-0" strokeWidth={1.75} />
            <span>Book on WhatsApp</span>
            <ArrowRight
              className="w-4 h-4 text-sage-900 group-hover:translate-x-0.5 transition-transform"
              strokeWidth={1.75}
            />
          </button>
        </div>

        {/* 4-Column Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-sage-800">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-champagne-100 text-sage-900 flex items-center justify-center font-serif text-xl font-bold pb-0.5">
                A
              </div>
              <div>
                <span className="font-serif-title text-xl font-bold tracking-tight text-ivory-100">
                  AURA DENTAL
                </span>
                <p className="text-[11px] tracking-[0.14em] uppercase text-sage-200">
                  Indiranagar · Bengaluru
                </p>
              </div>
            </div>

            <p className="text-sm text-sage-100 leading-relaxed">
              AIIMS-led oral surgery, microscopic endodontics, and digital orthodontics under Class-B sterile protocols.
            </p>

            <div className="flex items-center gap-2 text-xs text-sage-100">
              <ShieldCheck className="w-4 h-4 text-accent-light shrink-0" strokeWidth={1.75} />
              <span>ISO 9001:2015 &amp; NABH Compliant</span>
            </div>
          </div>

          {/* Working Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold text-accent-light uppercase tracking-[0.14em]">
              Clinic Hours
            </h4>

            <div className="space-y-2.5 text-xs text-sage-100">
              <div className="bg-sage-950/60 p-3.5 rounded-xl border border-sage-800 space-y-1">
                <p className="font-semibold text-ivory-100">Monday – Saturday</p>
                <p className="font-mono tabular-nums">Morning: 09:00 – 13:00</p>
                <p className="font-mono tabular-nums">Evening: 16:00 – 20:30</p>
              </div>

              <div className="bg-sage-950/60 p-3.5 rounded-xl border border-sage-800 space-y-1">
                <p className="font-semibold text-ivory-100">Sunday</p>
                <p className="font-mono tabular-nums">10:00 – 14:00 (Emergency)</p>
              </div>
            </div>
          </div>

          {/* Location & Parking */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold text-accent-light uppercase tracking-[0.14em]">
              Location &amp; Parking
            </h4>

            <div className="space-y-3 text-xs text-sage-100">
              <p className="flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-accent-light shrink-0 mt-0.5" strokeWidth={1.75} />
                <span>{CLINIC_INFO.address}</span>
              </p>

              <p className="flex items-center gap-2 text-accent-light font-medium">
                <Car className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>Complimentary Valet Parking</span>
              </p>

              <button
                onClick={openGoogleMaps}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-sage-800 hover:bg-sage-700 text-ivory-100 border border-sage-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Open Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-sage-200" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold text-accent-light uppercase tracking-[0.14em]">
              Direct Contact
            </h4>

            <div className="space-y-3 text-xs text-sage-100">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-accent-light shrink-0" strokeWidth={1.75} />
                <span className="font-mono tabular-nums">{CLINIC_INFO.phone}</span>
              </a>

              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-accent-light shrink-0" strokeWidth={1.75} />
                <span>{CLINIC_INFO.email}</span>
              </a>

              <button
                onClick={() => onOpenBooking()}
                className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 bg-champagne-100 hover:bg-white text-sage-900 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>WhatsApp Desk</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-sage-200">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {CLINIC_INFO.name}
          </p>
          <p className="text-center md:text-right text-sage-200">
            Treatment plans are finalized after clinical examination and 3D CBCT review.
          </p>
        </div>
      </div>
    </footer>
  );
}
