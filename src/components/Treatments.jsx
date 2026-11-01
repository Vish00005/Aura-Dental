import React from 'react';
import { 
  Clock, 
  Activity, 
  MessageCircle, 
  CheckCircle2, 
  Sparkles, 
  ArrowUpRight,
  ShieldAlert
} from 'lucide-react';
import { TREATMENTS, CLINIC_INFO } from '../data/clinicData';

export default function Treatments({ onSelectTreatment }) {
  const handleDirectWhatsApp = (treatmentTitle) => {
    const text = `Hi ${CLINIC_INFO.name}, I would like to enquire about ${treatmentTitle}. Please share treatment timeline and available consultation slots.`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="treatments" className="py-20 bg-[#F8F9FA] border-t border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EFEA] border border-stone-200 text-[#1B382B] text-xs font-semibold uppercase tracking-wider mb-3">
            Clinical Excellence
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1A202C]">
            Specialized Treatments Designed for Comfort &amp; Longevity
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4A5568] leading-relaxed">
            Every procedure is planned using 3D digital imaging, microscope visualization, and biological tissue preservation protocols.
          </p>
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {TREATMENTS.map((treatment) => (
            <div
              key={treatment.id}
              className="group bg-[#FBFBFA] hover:bg-[#F3EFEA]/70 rounded-2xl border border-stone-200 p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-editorial hover:border-stone-300 relative"
            >
              <div>
                {/* Category & Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#518271] bg-white px-2.5 py-1 rounded-md border border-stone-200">
                    {treatment.category}
                  </span>
                  <span className="text-[11px] font-medium text-stone-500">
                    {treatment.highlight}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-serif-title text-2xl font-bold text-[#1A202C] group-hover:text-[#1B382B] transition-colors leading-snug">
                  {treatment.title}
                </h3>
                <p className="text-xs font-medium text-[#718096] mt-1 mb-4 italic">
                  "{treatment.tagline}"
                </p>

                {/* Description */}
                <p className="text-sm text-[#4A5568] leading-relaxed mb-6">
                  {treatment.description}
                </p>

                {/* Clinical Features List */}
                <ul className="space-y-2 mb-6">
                  {treatment.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[#2D3748]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1B382B] mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {/* Duration & Recovery Badges */}
                <div className="pt-4 border-t border-stone-200/90 grid grid-cols-2 gap-3 text-xs mb-5">
                  <div className="flex items-center gap-1.5 text-stone-600">
                    <Clock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                    <span className="truncate">{treatment.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-stone-600">
                    <Activity className="w-3.5 h-3.5 text-[#518271] shrink-0" />
                    <span className="truncate">{treatment.recovery}</span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectTreatment(treatment.title)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 bg-[#1B382B] hover:bg-[#1E3D34] text-[#F3EFEA] rounded-xl text-xs font-semibold tracking-wide transition-all shadow-soft cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#9EBFB1]" />
                    <span>Book Slot</span>
                  </button>

                  <button
                    onClick={() => handleDirectWhatsApp(treatment.title)}
                    className="p-2.5 bg-white hover:bg-stone-100 text-stone-700 hover:text-[#1B382B] rounded-xl border border-stone-300 transition-colors"
                    title="Enquire price & details on WhatsApp"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Emergency Triage Strip */}
        <div className="mt-12 bg-[#F3EFEA] rounded-2xl border border-stone-300 p-6 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-6 shadow-soft-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-rose-100 border border-rose-200 flex items-center justify-center text-rose-700 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif-title text-xl font-bold text-[#1A202C]">
                Experiencing Acute Tooth Pain or a Dental Emergency?
              </h4>
              <p className="text-xs sm:text-sm text-[#4A5568] mt-0.5">
                We prioritize same-day emergency triage for throbbing pain, chipped front teeth, and broken restorations.
              </p>
            </div>
          </div>

          <button
            onClick={() => onSelectTreatment("Tooth Pain / Emergency")}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-rose-700 hover:bg-rose-800 text-white rounded-xl text-sm font-semibold tracking-wide transition-colors shrink-0 shadow-soft cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Emergency WhatsApp Triage</span>
          </button>
        </div>

      </div>
    </section>
  );
}
