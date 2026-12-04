import React, { useState, useEffect } from 'react';
import {
  X,
  MessageCircle,
  User,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export const TREATMENT_OPTIONS = [
  'Dental Implants',
  'Root Canal Treatment (RCT)',
  'Teeth Whitening',
  'Invisible Aligners',
  'Smile Makeover',
  'Tooth Pain / Emergency',
  'Routine Checkup',
];

export const TIME_SLOTS = [
  { id: 'Morning', label: 'Morning (09:30–13:00)' },
  { id: 'Afternoon', label: 'Afternoon (13:00–16:00)' },
  { id: 'Evening', label: 'Evening (16:00–20:30)' },
];

export default function BookingModal({ isOpen, onClose, initialTreatment = '' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    preferredDate: '',
    timeSlot: 'Morning',
    treatment: initialTreatment || 'Routine Checkup',
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | submitted
  const [generatedWhatsAppUrl, setGeneratedWhatsAppUrl] = useState('');

  useEffect(() => {
    if (initialTreatment) {
      setFormData((prev) => ({ ...prev, treatment: initialTreatment }));
    }
  }, [initialTreatment]);

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    setFormData((prev) => ({
      ...prev,
      preferredDate: prev.preferredDate || `${yyyy}-${mm}-${dd}`,
    }));
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setStatus('idle');
      setErrors({});
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Enter your full name (at least 2 characters).';
    }

    const phoneClean = formData.phoneNumber.replace(/[^0-9]/g, '');
    if (phoneClean.length < 10) {
      newErrors.phoneNumber = 'Enter a valid 10-digit mobile number.';
    }

    if (!formData.treatment) {
      newErrors.treatment = 'Select a treatment.';
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Select a preferred date.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    const message = `Hi ${CLINIC_INFO.name}, I want to book an appointment:
• Name: ${formData.fullName.trim()}
• Phone: ${formData.phoneNumber.trim()}
• Treatment: ${formData.treatment}
• Preferred Date: ${formData.preferredDate}
• Time Slot: ${formData.timeSlot}
Please confirm my booking.`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodedMessage}`;
    setGeneratedWhatsAppUrl(waUrl);

    setTimeout(() => {
      setStatus('submitted');
      try {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      } catch (err) {
        console.warn('Unable to open WhatsApp window automatically', err);
      }
    }, 280);
  };

  const handleReset = () => {
    setStatus('idle');
    setFormData((prev) => ({
      ...prev,
      fullName: '',
      phoneNumber: '',
      timeSlot: 'Morning',
      treatment: 'Routine Checkup',
    }));
    setErrors({});
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-ivory-100 rounded-2xl shadow-editorial border border-stone-200 z-10 animate-feedback-in"
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-ivory-100/95 backdrop-blur-md border-b border-stone-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-sage-900 text-ivory-100 flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-accent-light" strokeWidth={1.75} />
            </div>
            <div>
              <h3 id="booking-modal-title" className="font-serif-title text-xl font-bold text-charcoal">
                Book on WhatsApp
              </h3>
              <p className="text-xs text-charcoal-subtle">
                Chair confirmed in <span className="font-mono tabular-nums font-medium text-charcoal">15 mins</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-charcoal-muted hover:text-charcoal hover:bg-champagne-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {status === 'submitted' ? (
            <div className="text-center py-4 animate-feedback-in space-y-6">
              <div className="w-14 h-14 mx-auto rounded-xl bg-sage-900 text-ivory-100 flex items-center justify-center shadow-soft">
                <CheckCircle2 className="w-7 h-7 text-accent-light" strokeWidth={1.75} />
              </div>

              <div className="space-y-2">
                <h4 className="font-serif-title text-2xl font-bold text-charcoal">
                  WhatsApp Booking Ready
                </h4>
                <p className="text-sm text-charcoal-muted max-w-sm mx-auto leading-relaxed">
                  WhatsApp has opened with your formatted appointment request. Press <strong className="text-charcoal">Send</strong> to confirm with our desk.
                </p>
              </div>

              <div className="text-left bg-champagne-100 rounded-lg p-4 border border-stone-200 space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-charcoal-subtle">Patient</span>
                  <span className="font-semibold text-charcoal text-right">{formData.fullName}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-charcoal-subtle">Mobile</span>
                  <span className="font-mono tabular-nums font-semibold text-charcoal text-right">
                    {formData.phoneNumber}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-charcoal-subtle">Treatment</span>
                  <span className="font-semibold text-sage-900 text-right">{formData.treatment}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-charcoal-subtle">Date &amp; Slot</span>
                  <span className="font-mono tabular-nums font-semibold text-charcoal text-right">
                    {formData.preferredDate} · {formData.timeSlot}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={generatedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-sage-900 hover:bg-sage-800 text-ivory-100 rounded-lg font-semibold text-sm transition-all shadow-soft"
                >
                  <MessageCircle className="w-4 h-4 text-accent-light" strokeWidth={1.75} />
                  <span>Open WhatsApp</span>
                  <ExternalLink className="w-4 h-4 text-sage-200" strokeWidth={1.75} />
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-3.5 bg-white hover:bg-champagne-100 text-charcoal border border-stone-300 rounded-lg font-medium text-sm transition-colors cursor-pointer"
                >
                  New Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="modal-name" className="block text-xs font-semibold text-charcoal mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-subtle">
                    <User className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <input
                    id="modal-name"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Priya Sharma"
                    className={`w-full pl-10 pr-4 py-3 bg-white rounded-lg text-sm text-charcoal border transition-all placeholder:text-charcoal-subtle/60 focus:outline-none focus:ring-2 focus:ring-sage-900/20 focus:border-sage-900 ${
                      errors.fullName ? 'border-rose-500 animate-error-shake' : 'border-stone-300'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-rose-700 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="modal-phone" className="block text-xs font-semibold text-charcoal mb-1.5">
                  WhatsApp Mobile Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-muted font-mono tabular-nums text-sm">
                    +91
                  </div>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    placeholder="98765 43210"
                    maxLength={13}
                    className={`w-full pl-12 pr-4 py-3 bg-white rounded-lg text-sm font-mono tabular-nums text-charcoal border transition-all placeholder:text-charcoal-subtle/60 placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-sage-900/20 focus:border-sage-900 ${
                      errors.phoneNumber ? 'border-rose-500 animate-error-shake' : 'border-stone-300'
                    }`}
                  />
                </div>
                {errors.phoneNumber && (
                  <p className="mt-1.5 text-xs text-rose-700 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                    <span>{errors.phoneNumber}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="modal-treatment" className="block text-xs font-semibold text-charcoal mb-1.5">
                  Treatment Required
                </label>
                <select
                  id="modal-treatment"
                  value={formData.treatment}
                  onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                  className="w-full px-3.5 py-3 bg-white rounded-lg text-sm text-charcoal border border-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-900/20 focus:border-sage-900 cursor-pointer"
                >
                  {TREATMENT_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-date" className="block text-xs font-semibold text-charcoal mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    id="modal-date"
                    type="date"
                    value={formData.preferredDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-3.5 py-3 bg-white rounded-lg text-sm font-mono tabular-nums text-charcoal border border-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-900/20 focus:border-sage-900"
                  />
                </div>

                <div>
                  <label htmlFor="modal-slot" className="block text-xs font-semibold text-charcoal mb-1.5">
                    Preferred Time Slot
                  </label>
                  <select
                    id="modal-slot"
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full px-3.5 py-3 bg-white rounded-lg text-sm text-charcoal border border-stone-300 focus:outline-none focus:ring-2 focus:ring-sage-900/20 focus:border-sage-900 cursor-pointer"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot.id} value={slot.id}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-4 mt-2 bg-sage-900 hover:bg-sage-800 active:scale-[0.98] disabled:opacity-75 text-ivory-100 rounded-lg font-semibold text-base transition-all shadow-soft cursor-pointer group"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-accent-light" strokeWidth={1.75} />
                    <span>Opening WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-5 h-5 text-accent-light shrink-0" strokeWidth={1.75} />
                    <span>Confirm &amp; Open WhatsApp</span>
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
  );
}
