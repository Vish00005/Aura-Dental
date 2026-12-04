import React, { useState } from 'react';
import {
  Star,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  Award,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { TREATMENT_OPTIONS, TIME_SLOTS } from './BookingModal';
import SmartImage from './SmartImage';

export default function Hero({ onOpenBooking }) {
  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickTreatment, setQuickTreatment] = useState(TREATMENT_OPTIONS[0]);
  const [quickSlot, setQuickSlot] = useState('Morning');
  const [quickError, setQuickError] = useState('');
  const [quickStatus, setQuickStatus] = useState('idle'); // idle | opening | sent

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    const cleanedPhone = quickPhone.replace(/[^0-9]/g, '');

    if (!quickName.trim() || cleanedPhone.length < 10) {
      setQuickError('Enter your name and a valid 10-digit mobile number.');
      return;
    }

    setQuickError('');
    setQuickStatus('opening');

    const message = `Hi ${CLINIC_INFO.name}, I want to book an appointment:
• Name: ${quickName.trim()}
• Phone: ${quickPhone.trim()}
• Treatment: ${quickTreatment}
• Preferred Date: Tomorrow
• Time Slot: ${quickSlot}
Please confirm my booking.`;

    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encoded}`;

    setTimeout(() => {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setQuickStatus('sent');
    }, 250);
  };

  return (
    <section className="pt-10 pb-16 md:pt-16 md:pb-24 bg-ivory-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Specific Headline, Clinical Photo & Proof */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                <span>Indiranagar, Bengaluru</span>
                <span aria-hidden="true">·</span>
                <span>NABH &amp; EN 13060 Certified</span>
              </div>

              <h1 className="font-serif-title text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-charcoal leading-[1.1] max-w-2xl">
                Dental Implants, Microscope Root Canals &amp; Clear Aligners
              </h1>

              <p className="text-base sm:text-lg text-charcoal-muted max-w-xl leading-relaxed">
                AIIMS-trained oral surgeons and endodontists delivering single-sitting painless procedures with 3D CBCT diagnostics and computerized wand anesthesia.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-sage-900 hover:bg-sage-800 active:scale-[0.98] text-ivory-100 rounded-xl font-semibold text-base transition-all shadow-editorial cursor-pointer group"
                >
                  <MessageCircle className="w-5 h-5 text-accent-light shrink-0" strokeWidth={1.75} />
                  <span>Book on WhatsApp</span>
                  <ArrowRight
                    className="w-4 h-4 text-accent-light group-hover:translate-x-0.5 transition-transform"
                    strokeWidth={1.75}
                  />
                </button>

                <a
                  href="#treatments"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white hover:bg-champagne-100 text-charcoal border border-stone-300 rounded-xl font-medium text-base transition-colors"
                >
                  <span>View Treatments</span>
                  <ChevronDown className="w-4 h-4 text-charcoal-subtle" strokeWidth={1.75} />
                </a>
              </div>
            </div>

            {/* Actual Clinic Operatory Showcase (Rule 6: Show the actual product) */}
            <div className="bg-champagne-100 border border-stone-200 rounded-2xl p-2 shadow-soft">
              <SmartImage
                src={CLINIC_INFO.heroImage}
                alt="Aura Dental modern digital operatory suite in Indiranagar"
                loading="eager"
                wrapperClassName="w-full h-56 sm:h-64 rounded-lg"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Trust Metrics Grouped by Spacing */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              <div className="flex items-start gap-3">
                <Star className="w-5 h-5 text-accent fill-accent shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <div className="font-mono tabular-nums font-bold text-base text-charcoal leading-tight">
                    {CLINIC_INFO.rating.score} / 5.0
                  </div>
                  <p className="text-xs text-charcoal-subtle mt-0.5">
                    <span className="font-mono tabular-nums font-semibold text-charcoal">
                      {CLINIC_INFO.rating.reviewsCount}
                    </span>{' '}
                    Google Maps reviews
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-sage-900 shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <div className="font-mono tabular-nums font-bold text-base text-charcoal leading-tight">
                    5,000+ Smiles
                  </div>
                  <p className="text-xs text-charcoal-subtle mt-0.5">
                    <span className="font-mono tabular-nums font-semibold text-charcoal">16+</span> years surgical practice
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-sage-900 shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <div className="font-bold text-base text-charcoal leading-tight">
                    Wand Anesthesia
                  </div>
                  <p className="text-xs text-charcoal-subtle mt-0.5">
                    Pain-free computerized flow
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Enlarged Direct WhatsApp Booking Card (Main Feature) */}
          <div className="lg:col-span-5">
            <div className="bg-champagne-100 border border-stone-300 rounded-2xl p-6 sm:p-8 shadow-editorial">
              <div className="space-y-1.5 pb-5 border-b border-stone-200">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                    Direct Chair Reservation
                  </span>
                  <span className="font-mono tabular-nums text-xs font-medium text-charcoal-muted">
                    &lt; 15 min reply
                  </span>
                </div>
                <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-charcoal">
                  Book Your Appointment
                </h2>
              </div>

              {quickStatus === 'sent' ? (
                <div className="py-8 text-center space-y-4 animate-feedback-in">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-sage-900 text-ivory-100 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-accent-light" strokeWidth={1.75} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif-title text-xl font-bold text-charcoal">
                      WhatsApp Opened
                    </h3>
                    <p className="text-sm text-charcoal-muted">
                      Press Send in WhatsApp to confirm your <strong className="text-charcoal">{quickTreatment}</strong> slot.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuickStatus('idle')}
                    className="px-5 py-2.5 bg-white hover:bg-ivory-200 text-charcoal border border-stone-300 rounded-lg text-sm font-medium transition-colors"
                  >
                    Edit Details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-4 pt-5">
                  <div>
                    <label
                      htmlFor="hero-name"
                      className="block text-xs font-semibold text-charcoal mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="hero-name"
                      type="text"
                      value={quickName}
                      onChange={(e) => setQuickName(e.target.value)}
                      placeholder="Priya Sharma"
                      className="w-full px-3.5 py-3 bg-white rounded-lg text-sm text-charcoal border border-stone-300 placeholder:text-charcoal-subtle/60 focus:outline-none focus:ring-2 focus:ring-sage-900/20 focus:border-sage-900"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-phone"
                      className="block text-xs font-semibold text-charcoal mb-1.5"
                    >
                      WhatsApp Mobile Number
                    </label>
                    <input
                      id="hero-phone"
                      type="tel"
                      value={quickPhone}
                      onChange={(e) => setQuickPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-3 bg-white rounded-lg text-sm font-mono tabular-nums text-charcoal border border-stone-300 placeholder:text-charcoal-subtle/60 placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-sage-900/20 focus:border-sage-900"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-treatment"
                      className="block text-xs font-semibold text-charcoal mb-1.5"
                    >
                      Treatment Required
                    </label>
                    <select
                      id="hero-treatment"
                      value={quickTreatment}
                      onChange={(e) => setQuickTreatment(e.target.value)}
                      className="w-full px-3.5 py-3 bg-white rounded-lg text-sm text-charcoal border border-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-900/20 focus:border-sage-900 cursor-pointer"
                    >
                      {TREATMENT_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-charcoal mb-1.5">
                      Preferred Time Slot
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const isSelected = quickSlot === slot.id;
                        return (
                          <button
                            type="button"
                            key={slot.id}
                            onClick={() => setQuickSlot(slot.id)}
                            className={`py-2.5 px-2 text-center rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-sage-900 text-ivory-100 border-sage-900 shadow-soft-sm'
                                : 'bg-white text-charcoal-muted border-stone-300 hover:border-sage-700'
                            }`}
                          >
                            {slot.id}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {quickError && (
                    <div className="flex items-center gap-2 text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2 animate-error-shake">
                      <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                      <span>{quickError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={quickStatus === 'opening'}
                    className="w-full flex items-center justify-center gap-2.5 py-4 px-5 bg-sage-900 hover:bg-sage-800 active:scale-[0.98] disabled:opacity-75 text-ivory-100 rounded-lg font-semibold text-sm sm:text-base transition-all shadow-soft cursor-pointer group"
                  >
                    {quickStatus === 'opening' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-accent-light" strokeWidth={1.75} />
                        <span>Preparing WhatsApp...</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-5 h-5 text-accent-light shrink-0" strokeWidth={1.75} />
                        <span>Reserve on WhatsApp</span>
                        <ArrowRight
                          className="w-4 h-4 text-accent-light group-hover:translate-x-0.5 transition-transform"
                          strokeWidth={1.75}
                        />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
