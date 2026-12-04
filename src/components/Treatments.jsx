import React from 'react';
import {
  Clock,
  Activity,
  MessageCircle,
  CheckCircle2,
  ArrowUpRight,
  ShieldAlert,
} from 'lucide-react';
import { TREATMENTS, CLINIC_INFO } from '../data/clinicData';

export default function Treatments({ onSelectTreatment }) {
  const handleDirectWhatsApp = (treatmentTitle) => {
    const text = `Hi ${CLINIC_INFO.name}, I would like to enquire about ${treatmentTitle}. Please share available consultation slots.`;
    const encoded = encodeURIComponent(text);
    window.open(
      `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encoded}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="treatments" className="py-20 bg-ivory-200 border-t border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Specific Section Header */}
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Specialized Procedures
          </p>
          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
            Six Core Treatments with Clear Timelines
          </h2>
          <p className="text-base text-charcoal-muted leading-relaxed">
            Every procedure uses 3D CBCT diagnostics, operating microscopes, and documented sterilization protocols.
          </p>
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TREATMENTS.map((treatment) => (
            <article
              key={treatment.id}
              className="bg-ivory-100 hover:bg-champagne-50 rounded-2xl border border-stone-200 hover:border-stone-300 p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-soft"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-wider text-sage-800">
                    {treatment.category}
                  </span>
                  <span className="text-charcoal-subtle font-medium">
                    {treatment.system}
                  </span>
                </div>

                <h3 className="font-serif-title text-2xl font-bold text-charcoal leading-snug">
                  {treatment.title}
                </h3>

                <p className="text-sm text-charcoal-muted leading-relaxed">
                  {treatment.description}
                </p>

                <ul className="space-y-2 pt-1">
                  {treatment.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-charcoal-muted">
                      <CheckCircle2
                        className="w-4 h-4 text-sage-800 mt-0.5 shrink-0"
                        strokeWidth={1.75}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-stone-200 space-y-4">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-1.5 text-charcoal-muted">
                    <Clock className="w-4 h-4 text-accent shrink-0" strokeWidth={1.75} />
                    <span className="font-mono tabular-nums truncate">{treatment.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-charcoal-muted">
                    <Activity className="w-4 h-4 text-sage-700 shrink-0" strokeWidth={1.75} />
                    <span className="truncate">{treatment.recovery}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectTreatment(treatment.title)}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-sage-900 hover:bg-sage-800 active:scale-[0.98] text-ivory-100 rounded-lg text-xs font-semibold transition-all shadow-soft-sm cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-accent-light shrink-0" strokeWidth={1.75} />
                    <span>Book Slot</span>
                  </button>

                  <button
                    onClick={() => handleDirectWhatsApp(treatment.title)}
                    className="p-3 bg-white hover:bg-champagne-100 text-charcoal border border-stone-300 rounded-lg transition-colors cursor-pointer"
                    aria-label={`Enquire about ${treatment.title} on WhatsApp`}
                    title="Enquire on WhatsApp"
                  >
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Emergency Triage Strip */}
        <div className="mt-10 bg-champagne-100 rounded-2xl border border-stone-300 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-rose-100 border border-rose-200 flex items-center justify-center text-rose-800 shrink-0">
              <ShieldAlert className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div>
              <h4 className="font-serif-title text-xl font-bold text-charcoal">
                Same-Day Dental Emergency Triage
              </h4>
              <p className="text-sm text-charcoal-muted mt-0.5">
                Priority daily slots held for acute toothache, fractured teeth, and dislodged crowns.
              </p>
            </div>
          </div>

          <button
            onClick={() => onSelectTreatment('Tooth Pain / Emergency')}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-rose-700 hover:bg-rose-800 active:scale-[0.98] text-white rounded-lg text-sm font-semibold transition-all shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>Emergency WhatsApp</span>
          </button>
        </div>
      </div>
    </section>
  );
}
