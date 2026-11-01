import React, { useState, useEffect } from 'react';
import { 
  X, 
  MessageCircle, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  CheckCircle2, 
  ExternalLink, 
  ArrowRight,
  Shield,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export const TREATMENT_OPTIONS = [
  "Dental Implants",
  "Root Canal Treatment (RCT)",
  "Teeth Whitening",
  "Invisible Aligners",
  "Smile Makeover",
  "Tooth Pain / Emergency",
  "Routine Checkup"
];

export const TIME_SLOTS = [
  { id: "Morning", label: "Morning (9:30 AM – 1:00 PM)", icon: "🌅" },
  { id: "Afternoon", label: "Afternoon (1:00 PM – 4:00 PM)", icon: "☀️" },
  { id: "Evening", label: "Evening (4:00 PM – 8:30 PM)", icon: "🌙" }
];

export default function BookingModal({ isOpen, onClose, initialTreatment = "" }) {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    preferredDate: "",
    timeSlot: "Morning",
    treatment: initialTreatment || "Routine Checkup"
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [generatedWhatsAppUrl, setGeneratedWhatsAppUrl] = useState("");

  // Update initial treatment when prop changes
  useEffect(() => {
    if (initialTreatment) {
      setFormData(prev => ({ ...prev, treatment: initialTreatment }));
    }
  }, [initialTreatment]);

  // Set default date to tomorrow in YYYY-MM-DD
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    setFormData(prev => ({
      ...prev,
      preferredDate: prev.preferredDate || `${yyyy}-${mm}-${dd}`
    }));
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setIsSubmitted(false);
      setErrors({});
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters";
    }

    const phoneClean = formData.phoneNumber.replace(/[^0-9]/g, '');
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Please enter your mobile phone number";
    } else if (phoneClean.length < 10) {
      newErrors.phoneNumber = "Please enter a valid 10-digit mobile number";
    }

    if (!formData.treatment) {
      newErrors.treatment = "Please select a required dental treatment";
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = "Please choose a preferred appointment date";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Construct the structured WhatsApp message
    const message = 
`Hi ${CLINIC_INFO.name}, I want to book an appointment:
• Name: ${formData.fullName.trim()}
• Phone: ${formData.phoneNumber.trim()}
• Treatment: ${formData.treatment}
• Preferred Date: ${formData.preferredDate}
• Time Slot: ${formData.timeSlot}
Please confirm my booking.`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodedMessage}`;
    setGeneratedWhatsAppUrl(waUrl);
    setIsSubmitted(true);

    // Open WhatsApp in new tab / application
    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.warn("Popup blocked or error opening WhatsApp window", err);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      fullName: "",
      phoneNumber: "",
      preferredDate: "",
      timeSlot: "Morning",
      treatment: "Routine Checkup"
    });
    setErrors({});
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#1A202C]/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto bg-[#FBFBFA] rounded-2xl shadow-editorial border border-stone-200 z-10 transition-all duration-300">
        
        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#FBFBFA]/95 backdrop-blur-md border-b border-stone-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1B382B] text-[#F3EFEA] flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-[#9EBFB1]" />
            </div>
            <div>
              <h3 className="font-serif-title text-xl font-semibold text-[#1A202C] tracking-tight">
                Direct WhatsApp Appointment
              </h3>
              <p className="text-xs text-[#718096]">
                Guaranteed chair confirmation within 15 minutes
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-500 hover:text-[#1A202C] hover:bg-stone-200/60 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-7">
          {isSubmitted ? (
            /* Success State */
            <div className="text-center py-6 animate-fade-in space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-soft">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <span className="inline-block px-3 py-1 bg-[#1B382B]/10 text-[#1B382B] text-xs font-semibold rounded-full uppercase tracking-wider mb-2">
                  WhatsApp Triggered
                </span>
                <h4 className="font-serif-title text-2xl font-bold text-[#1A202C]">
                  Appointment Request Generated!
                </h4>
                <p className="text-sm text-[#4A5568] max-w-md mx-auto mt-2 leading-relaxed">
                  We have opened your WhatsApp app with your formatted booking details. Simply hit <strong className="text-[#1B382B]">Send</strong> in WhatsApp to dispatch your reservation to our senior desk.
                </p>
              </div>

              {/* Booking Summary Card */}
              <div className="text-left bg-[#F3EFEA] rounded-xl p-5 border border-stone-200 shadow-soft-sm space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between py-1 border-b border-stone-200/80">
                  <span className="text-stone-500">Patient Name:</span>
                  <span className="font-semibold text-[#1A202C]">{formData.fullName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-200/80">
                  <span className="text-stone-500">Mobile Phone:</span>
                  <span className="font-semibold text-[#1A202C]">{formData.phoneNumber}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-200/80">
                  <span className="text-stone-500">Treatment:</span>
                  <span className="font-semibold text-[#1B382B]">{formData.treatment}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-200/80">
                  <span className="text-stone-500">Requested Date:</span>
                  <span className="font-semibold text-[#1A202C]">{formData.preferredDate}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-stone-500">Preferred Slot:</span>
                  <span className="font-semibold text-[#1A202C]">{formData.timeSlot}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={generatedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#1B382B] hover:bg-[#1E3D34] text-[#F3EFEA] rounded-xl font-medium text-sm transition-all shadow-soft group"
                >
                  <MessageCircle className="w-4 h-4 text-[#9EBFB1]" />
                  <span>Re-open WhatsApp</span>
                  <ExternalLink className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
                </a>
                <button
                  onClick={handleReset}
                  className="px-5 py-3.5 bg-white hover:bg-stone-100 text-[#1A202C] border border-stone-300 rounded-xl font-medium text-sm transition-colors"
                >
                  Book Another Slot
                </button>
              </div>

              <p className="text-xs text-[#718096] flex items-center justify-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-stone-400" />
                Your private medical data is strictly confidential under HIPAA / NABH guidelines.
              </p>
            </div>
          ) : (
            /* Interactive Booking Form */
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-[#1A202C] uppercase tracking-wider mb-1.5">
                  Full Name <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Priya Sharma"
                    className={`w-full pl-10 pr-4 py-3 bg-white rounded-xl text-sm text-[#1A202C] border transition-all placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#1B382B]/20 focus:border-[#1B382B] ${
                      errors.fullName ? 'border-rose-400 bg-rose-50/20' : 'border-stone-200'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.fullName}
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-semibold text-[#1A202C] uppercase tracking-wider mb-1.5">
                  WhatsApp Mobile Number <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-500 font-medium text-sm">
                    +91
                  </div>
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    placeholder="98765 43210"
                    maxLength={13}
                    className={`w-full pl-12 pr-4 py-3 bg-white rounded-xl text-sm text-[#1A202C] border transition-all placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#1B382B]/20 focus:border-[#1B382B] ${
                      errors.phoneNumber ? 'border-rose-400 bg-rose-50/20' : 'border-stone-200'
                    }`}
                  />
                </div>
                {errors.phoneNumber && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.phoneNumber}
                  </p>
                )}
              </div>

              {/* Treatment Required Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-[#1A202C] uppercase tracking-wider mb-1.5">
                  Treatment Required <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <select
                    value={formData.treatment}
                    onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                    className="w-full px-4 py-3 bg-white rounded-xl text-sm text-[#1A202C] border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#1B382B]/20 focus:border-[#1B382B] appearance-none cursor-pointer"
                  >
                    {TREATMENT_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-stone-400">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>
                </div>
              </div>

              {/* Date & Time Slot Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Preferred Date */}
                <div>
                  <label className="block text-xs font-semibold text-[#1A202C] uppercase tracking-wider mb-1.5">
                    Preferred Date <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={formData.preferredDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-3.5 py-3 bg-white rounded-xl text-sm text-[#1A202C] border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#1B382B]/20 focus:border-[#1B382B]"
                    />
                  </div>
                </div>

                {/* Preferred Time Slot */}
                <div>
                  <label className="block text-xs font-semibold text-[#1A202C] uppercase tracking-wider mb-1.5">
                    Preferred Time Slot
                  </label>
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full px-3.5 py-3 bg-white rounded-xl text-sm text-[#1A202C] border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#1B382B]/20 focus:border-[#1B382B] cursor-pointer"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot.id} value={slot.id}>
                        {slot.id} ({slot.id === 'Morning' ? '9:30 AM-1 PM' : slot.id === 'Afternoon' ? '1 PM-4 PM' : '4 PM-8:30 PM'})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Trust Callout */}
              <div className="p-3.5 bg-[#F3EFEA] rounded-xl border border-stone-200/90 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-[#1B382B] mt-0.5 shrink-0" />
                <p className="text-xs text-[#4A5568] leading-relaxed">
                  <strong className="text-[#1A202C]">Zero Obligation Consultation:</strong> Clicking below opens WhatsApp with your pre-formatted booking text. No advance payment required online.
                </p>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-[#1B382B] hover:bg-[#1E3D34] active:scale-[0.99] text-[#F3EFEA] rounded-xl font-medium text-base transition-all duration-200 shadow-editorial cursor-pointer group"
              >
                <MessageCircle className="w-5 h-5 text-[#9EBFB1] group-hover:scale-110 transition-transform" />
                <span>Confirm & Open WhatsApp</span>
                <ArrowRight className="w-4 h-4 text-[#9EBFB1] group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-between text-xs text-[#718096] pt-1">
                <span className="flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-emerald-700" /> WhatsApp encrypted
                </span>
                <span>Response time: &lt; 15 mins</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
