import React from 'react';
import {
  ShieldCheck,
  Scan,
  Cpu,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { TECHNOLOGY_PILLARS } from '../data/clinicData';

export default function TechnologyStandards({ onOpenBooking }) {
  const iconMap = {
    ShieldCheck,
    Scan,
    Cpu,
    Sparkles,
  };

  return (
    <section id="technology" className="py-20 bg-ivory-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Specific Section Header */}
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Equipment &amp; Sterilization
          </p>
          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
            Four Clinical Safety &amp; Digital Diagnostic Standards
          </h2>
          <p className="text-base text-charcoal-muted leading-relaxed">
            European EN 13060 autoclave sterilization paired with sub-millimeter 3D CBCT bone imaging and optical intraoral scanning.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TECHNOLOGY_PILLARS.map((pillar) => {
            const IconComponent = iconMap[pillar.icon] || ShieldCheck;
            return (
              <article
                key={pillar.step}
                className="bg-champagne-100 rounded-2xl border border-stone-300 p-6 flex flex-col justify-between transition-all duration-200 hover:border-stone-400 hover:shadow-soft"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono tabular-nums text-lg font-semibold text-accent">
                      {pillar.step}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-sage-900">
                      <IconComponent className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif-title text-xl font-bold text-charcoal leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-semibold text-sage-800 mt-1">
                      {pillar.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-stone-200 flex items-center gap-2 text-xs font-semibold text-charcoal">
                  <CheckCircle2 className="w-4 h-4 text-sage-800 shrink-0" strokeWidth={1.75} />
                  <span className="font-mono tabular-nums">{pillar.metrics}</span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Chairside Sterilization Callout */}
        <div className="mt-10 bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-soft-sm">
          <div className="max-w-2xl space-y-1.5">
            <h4 className="font-serif-title text-xl sm:text-2xl font-bold text-charcoal">
              Sterile Pouches Unsealed Chairside
            </h4>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Every surgical instrument pouch carries a chemical integrator strip confirming full vacuum sterilization at{' '}
              <span className="font-mono tabular-nums font-semibold text-charcoal">134°C</span> before your procedure starts.
            </p>
          </div>

          <button
            onClick={() => onOpenBooking()}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-sage-900 hover:bg-sage-800 active:scale-[0.98] text-ivory-100 rounded-lg text-sm font-semibold transition-all shadow-soft-sm shrink-0 cursor-pointer group"
          >
            <span>Book Consultation</span>
            <ArrowRight
              className="w-4 h-4 text-accent-light group-hover:translate-x-0.5 transition-transform"
              strokeWidth={1.75}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
