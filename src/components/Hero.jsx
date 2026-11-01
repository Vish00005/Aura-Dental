import React, { useState } from 'react';
import { 
  Star, 
  ShieldCheck, 
  Sparkles, 
  MessageCircle, 
  ArrowRight, 
  Clock, 
  MapPin, 
  CheckCircle,
  Award,
  ChevronDown
} from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';
import { TREATMENT_OPTIONS, TIME_SLOTS } from './BookingModal';

export default function Hero({ onOpenBooking }) {
  // Inline quick-booking form state
  const [quickName, setQuickName] = useState("");
  const [quickPhone, setQuickPhone] = useState("");
  const [quickTreatment, setQuickTreatment] = useState(TREATMENT_OPTIONS[0]);
  const [quickSlot, setQuickSlot] = useState("Morning");
  const [quickError, setQuickError] = useState("");

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (!quickName.trim() || !quickPhone.trim()) {
      setQuickError("Please provide your name and phone number");
      return;
    }
    setQuickError("");
    
    const message = 
`Hi ${CLINIC_INFO.name}, I want to book an appointment:
• Name: ${quickName.trim()}
• Phone: ${quickPhone.trim()}
• Treatment: ${quickTreatment}
• Preferred Date: Tomorrow
• Time Slot: ${quickSlot}
Please confirm my booking.`;

    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encoded}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 bg-[#FBFBFA]">
      
      {/* Subtle architectural background grid & radial tint */}
      <div className="absolute inset-0 bg-[radial-gradient(#C5D9CF_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F3EFEA] rounded-full blur-3xl opacity-70 pointer-events-none -mr-20 -mt-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Clinical Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3EFEA] border border-stone-200/90 text-[#1B382B] text-xs font-medium tracking-wide mb-6 shadow-soft-sm">
          <span className="w-2 h-2 rounded-full bg-[#1B382B] animate-pulse" />
          <span>Accepting New Patients & Emergency Cases Today</span>
          <span className="text-stone-300">|</span>
          <span className="text-[#518271] font-semibold">Indiranagar & Koramangala</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Editorial Headline & Value Propositions */}
          <div className="lg:col-span-7 space-y-6">
            
            <h1 className="font-serif-title text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1A202C] leading-[1.12]">
              Pain-free precision dental surgery &amp; bespoke{' '}
              <span className="font-serif-italic font-normal text-[#1B382B] underline decoration-[#9EBFB1]/50 underline-offset-8">
                smile artistry.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#4A5568] max-w-2xl font-normal leading-relaxed">
              Experience modern, anxiety-free dentistry where digital 3D precision meets biological harmony. From single-sitting microscope root canals to Nobel Biocare implants and clear aligners, we prioritize gentle, pain-free patient care.
            </p>

            {/* Dual Primary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                onClick={() => onOpenBooking()}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#1B382B] hover:bg-[#1E3D34] active:scale-[0.98] text-[#F3EFEA] rounded-xl font-medium text-base transition-all shadow-editorial group cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 text-[#9EBFB1] group-hover:scale-110 transition-transform" />
                <span>Instant WhatsApp Booking</span>
                <ArrowRight className="w-4 h-4 text-[#9EBFB1] group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#treatments"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white hover:bg-[#F3EFEA] text-[#1A202C] border border-stone-300 rounded-xl font-medium text-base transition-colors"
              >
                <span>Explore Treatments</span>
                <ChevronDown className="w-4 h-4 text-stone-500" />
              </a>
            </div>

            {/* Trust Proof Strip */}
            <div className="pt-6 border-t border-stone-200/90 grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Proof 1: Google Rating */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-700 shrink-0">
                  <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                </div>
                <div>
                  <div className="flex items-center gap-1 font-bold text-sm text-[#1A202C]">
                    <span>4.9 / 5.0 Rating</span>
                  </div>
                  <p className="text-xs text-[#718096]">486+ Verified Google Reviews</p>
                </div>
              </div>

              {/* Proof 2: Happy Smiles */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-[#1B382B] shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#1A202C]">
                    5,000+ Happy Smiles
                  </div>
                  <p className="text-xs text-[#718096]">16+ Yrs Clinical Experience</p>
                </div>
              </div>

              {/* Proof 3: Anesthesia / Painless Guarantee */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F3EFEA] border border-stone-300 flex items-center justify-center text-[#1B382B] shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#1A202C]">
                    Computerized Wand
                  </div>
                  <p className="text-xs text-[#718096]">100% Pain-Free Anesthesia</p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Inline Quick-Booking Card (High Converting) */}
          <div className="lg:col-span-5">
            <div className="bg-[#F3EFEA] border border-stone-300 rounded-2xl p-6 sm:p-7 shadow-editorial relative">
              
              {/* Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-stone-200">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1B382B]">
                    Direct Chair Reservation
                  </span>
                </div>
                <span className="text-[11px] font-medium text-stone-500 bg-white px-2.5 py-1 rounded-md border border-stone-200">
                  Zero Consultation Fee
                </span>
              </div>

              <div className="mt-4 mb-5">
                <h3 className="font-serif-title text-2xl font-bold text-[#1A202C]">
                  Book in 30 Seconds
                </h3>
                <p className="text-xs text-[#718096] mt-1">
                  Dispatches immediately to our WhatsApp desk. We reply with a confirmed time slot.
                </p>
              </div>

              <form onSubmit={handleQuickSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-[11px] font-bold text-[#1A202C] uppercase tracking-wider mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={quickName}
                    onChange={(e) => setQuickName(e.target.value)}
                    placeholder="e.g. Rahul Sen"
                    className="w-full px-3.5 py-2.5 bg-white rounded-xl text-sm text-[#1A202C] border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#1B382B]/20 focus:border-[#1B382B]"
                  />
                </div>

                {/* WhatsApp Phone */}
                <div>
                  <label className="block text-[11px] font-bold text-[#1A202C] uppercase tracking-wider mb-1">
                    WhatsApp Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={quickPhone}
                    onChange={(e) => setQuickPhone(e.target.value)}
                    placeholder="98765 43210"
                    className="w-full px-3.5 py-2.5 bg-white rounded-xl text-sm text-[#1A202C] border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#1B382B]/20 focus:border-[#1B382B]"
                  />
                </div>

                {/* Treatment Selection */}
                <div>
                  <label className="block text-[11px] font-bold text-[#1A202C] uppercase tracking-wider mb-1">
                    Select Clinical Concern
                  </label>
                  <select
                    value={quickTreatment}
                    onChange={(e) => setQuickTreatment(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white rounded-xl text-sm text-[#1A202C] border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#1B382B]/20 focus:border-[#1B382B] cursor-pointer"
                  >
                    {TREATMENT_OPTIONS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Time slot chips */}
                <div>
                  <label className="block text-[11px] font-bold text-[#1A202C] uppercase tracking-wider mb-1.5">
                    Preferred Time of Day
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        type="button"
                        key={slot.id}
                        onClick={() => setQuickSlot(slot.id)}
                        className={`py-2 px-1 text-center rounded-lg text-xs font-medium border transition-all ${
                          quickSlot === slot.id
                            ? 'bg-[#1B382B] text-white border-[#1B382B] shadow-soft-sm'
                            : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        {slot.id}
                      </button>
                    ))}
                  </div>
                </div>

                {quickError && (
                  <p className="text-xs text-rose-600 font-medium">{quickError}</p>
                )}

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#1B382B] hover:bg-[#1E3D34] active:scale-[0.99] text-[#F3EFEA] rounded-xl font-medium text-sm transition-all shadow-soft group cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#9EBFB1]" />
                  <span>Reserve on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 text-[#9EBFB1] group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-[11px] text-center text-[#718096]">
                  ⚡ Fast-track confirmation • Mon–Sat: 9 AM to 8:30 PM
                </p>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
