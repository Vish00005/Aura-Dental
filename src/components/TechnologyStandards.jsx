import React from 'react';
import { 
  ShieldCheck, 
  Scan, 
  Cpu, 
  Sparkles, 
  CheckCircle, 
  Layers,
  Flame,
  ArrowRight
} from 'lucide-react';
import { TECHNOLOGY_PILLARS } from '../data/clinicData';

export default function TechnologyStandards({ onOpenBooking }) {
  const iconMap = {
    ShieldCheck: ShieldCheck,
    Scan: Scan,
    Cpu: Cpu,
    Sparkles: Sparkles,
  };

  return (
    <section id="technology" className="py-20 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EFEA] border border-stone-200 text-[#1B382B] text-xs font-semibold uppercase tracking-wider mb-3">
            Safety &amp; Precision Protocols
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1A202C]">
            Hospital-Grade Sterilization &amp; Digital Diagnostics
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4A5568] leading-relaxed">
            We adhere to European EN 13060 infection prevention standards and utilize low-radiation sub-millimeter 3D imaging for completely predictable outcomes.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TECHNOLOGY_PILLARS.map((pillar) => {
            const IconComponent = iconMap[pillar.icon] || ShieldCheck;
            return (
              <div
                key={pillar.step}
                className="bg-[#F3EFEA] rounded-2xl border border-stone-300 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-editorial hover:border-stone-400 group"
              >
                <div>
                  {/* Top Bar with Number & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-serif text-2xl font-bold text-stone-400 group-hover:text-[#1B382B] transition-colors">
                      {pillar.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-[#1B382B] shadow-soft-sm group-hover:bg-[#1B382B] group-hover:text-[#F3EFEA] transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-serif-title text-xl font-bold text-[#1A202C] leading-snug mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#518271] mb-3">
                    {pillar.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed mb-5">
                    {pillar.description}
                  </p>
                </div>

                {/* Metric Strip */}
                <div className="pt-3 border-t border-stone-200/90 flex items-center gap-1.5 text-xs font-semibold text-[#1B382B]">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>{pillar.metrics}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sterilization Audit Callout */}
        <div className="mt-12 bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-soft-sm">
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Transparent Sterilization Transparency</span>
            </div>
            <h4 className="font-serif-title text-2xl font-bold text-[#1A202C]">
              Sterile Pouches Unsealed Directly in Your Presence
            </h4>
            <p className="text-sm text-[#4A5568] leading-relaxed">
              Every instrument pack contains chemical integrator indicators that change color only upon achieving sterile temperature and pressure in our Class-B vacuum autoclave. You inspect the sealed pouch before we begin.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1B382B] hover:bg-[#1E3D34] text-[#F3EFEA] rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-soft cursor-pointer"
            >
              <span>Schedule Clinical Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#9EBFB1]" />
            </button>
            <span className="text-[11px] text-center text-stone-500">
              Strict NABH &amp; ADA Infection Control Guidelines
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
