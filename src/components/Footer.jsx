import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Car, 
  Navigation, 
  ExternalLink,
  ShieldCheck,
  Heart,
  ArrowRight
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export default function Footer({ onOpenBooking }) {
  const openGoogleMaps = () => {
    const query = encodeURIComponent(`${CLINIC_INFO.name}, ${CLINIC_INFO.address}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="bg-[#1B382B] text-[#F3EFEA] pt-16 pb-12 border-t border-[#2F5247]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Pre-Footer Action Banner (Final Booking Strip) */}
        <div className="bg-[#244738] rounded-2xl border border-[#3C6759] p-8 sm:p-12 mb-16 shadow-editorial flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left relative overflow-hidden">
          
          <div className="relative z-10 max-w-2xl space-y-3">
            <span className="inline-block px-3 py-1 bg-[#1B382B] text-[#9EBFB1] text-xs font-semibold rounded-full uppercase tracking-wider">
              Ready for Gentle Dental Care?
            </span>
            <h3 className="font-serif-title text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Book Your Priority Chair in Under 60 Seconds
            </h3>
            <p className="text-sm text-[#C5D9CF] leading-relaxed">
              No long telephone hold times or complicated portals. Message our desk on WhatsApp with your preferred slot, and our team confirms promptly.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto justify-center">
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#F3EFEA] hover:bg-white text-[#1B382B] rounded-xl font-bold text-sm sm:text-base tracking-wide transition-all shadow-editorial group cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 text-[#1B382B]" />
              <span>Book Appointment on WhatsApp</span>
              <ArrowRight className="w-4 h-4 text-[#1B382B] group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>

        {/* 4-Column Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2F5247]">
          
          {/* Col 1: Brand & Philosophy */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-[#1B382B] flex items-center justify-center font-serif text-xl font-bold">
                A
              </div>
              <div>
                <span className="font-serif-title text-2xl font-bold tracking-tight text-white">
                  AURA DENTAL
                </span>
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#9EBFB1]">
                  Maxillofacial &amp; Aesthetics
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#C5D9CF] leading-relaxed">
              Precision clinical dentistry and gentle oral surgery. AIIMS alumni led team dedicated to painless treatments, conservative tooth preservation, and European Class-B sterile standards.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#9EBFB1] pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>ISO 9001:2015 &amp; NABH Compliant Protocols</span>
            </div>
          </div>

          {/* Col 2: Clinic Timings & Batches */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-title text-base font-bold text-white uppercase tracking-wider">
              Clinic Working Hours
            </h4>
            
            <div className="space-y-2 text-xs text-[#C5D9CF]">
              <div className="bg-[#172E23] p-3 rounded-xl border border-[#2F5247]">
                <p className="font-bold text-white mb-0.5">Monday – Saturday</p>
                <p>Morning Batch: 9:00 AM – 1:00 PM</p>
                <p>Evening Batch: 4:00 PM – 8:30 PM</p>
              </div>

              <div className="bg-[#172E23] p-3 rounded-xl border border-[#2F5247]">
                <p className="font-bold text-white mb-0.5">Sunday Consultation</p>
                <p>10:00 AM – 2:00 PM (Emergency &amp; By Prior Appointment)</p>
              </div>
            </div>
          </div>

          {/* Col 3: Address & Directions */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-title text-base font-bold text-white uppercase tracking-wider">
              Location &amp; Parking
            </h4>
            
            <div className="space-y-2 text-xs text-[#C5D9CF]">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#9EBFB1] shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.address}</span>
              </p>

              <div className="flex items-center gap-2 text-amber-300 font-medium">
                <Car className="w-4 h-4 shrink-0" />
                <span>Complimentary Valet Parking Available</span>
              </div>

              <div className="pt-2">
                <button
                  onClick={openGoogleMaps}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-[#2F5247] hover:bg-[#3C6759] text-white rounded-lg text-xs font-medium transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </button>
              </div>
            </div>
          </div>

          {/* Col 4: Direct Contacts */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif-title text-base font-bold text-white uppercase tracking-wider">
              Direct Contact
            </h4>

            <div className="space-y-2.5 text-xs text-[#C5D9CF]">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#9EBFB1]" />
                <span>{CLINIC_INFO.phone}</span>
              </a>

              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#9EBFB1]" />
                <span>{CLINIC_INFO.email}</span>
              </a>

              <button
                onClick={() => onOpenBooking()}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-[#25D366]/20 text-[#9EBFB1] hover:bg-[#25D366]/30 hover:text-white border border-[#25D366]/30 rounded-lg text-xs font-semibold transition-colors mt-2"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp Helpline</span>
              </button>
            </div>
          </div>

        </div>

        {/* Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#9EBFB1]/80">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
          <p className="text-[11px] text-center md:text-right text-[#729F8E] max-w-md">
            Medical Disclaimer: All surgical and restorative interventions are custom prescribed post clinical evaluation and 3D CBCT diagnostic assessment.
          </p>
        </div>

      </div>
    </footer>
  );
}
