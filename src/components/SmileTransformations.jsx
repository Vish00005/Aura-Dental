import React, { useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  Clock,
  MessageCircle,
} from 'lucide-react';
import { SMILE_TRANSFORMATIONS } from '../data/clinicData';

export default function SmileTransformations({ onOpenBooking }) {
  const [activeTab, setActiveTab] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [loadedImages, setLoadedImages] = useState({});

  const activeCase = SMILE_TRANSFORMATIONS[activeTab];

  const handlePointerMove = (e) => {
    if (e.buttons !== 1 && e.type !== 'touchmove' && e.type !== 'mousemove') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.round(Math.max(5, Math.min((x / rect.width) * 100, 95)));
    setSliderPosition(percent);
  };

  const markLoaded = (key) => {
    setLoadedImages((prev) => ({ ...prev, [key]: true }));
  };

  const isCaseLoaded =
    loadedImages[`${activeCase.id}-before`] && loadedImages[`${activeCase.id}-after`];

  return (
    <section id="transformations" className="py-20 bg-ivory-200 border-t border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Documented Cases
          </p>
          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
            Before &amp; After Smile Transformations
          </h2>
          <p className="text-base text-charcoal-muted leading-relaxed">
            Drag the divider across each clinical case to compare initial presentation with the final restoration.
          </p>
        </div>

        {/* Case Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SMILE_TRANSFORMATIONS.map((c, index) => {
            const isActive = activeTab === index;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setActiveTab(index);
                  setSliderPosition(50);
                }}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all border cursor-pointer ${
                  isActive
                    ? 'bg-sage-900 text-ivory-100 border-sage-900 shadow-soft-sm'
                    : 'bg-white text-charcoal-muted border-stone-300 hover:bg-champagne-100'
                }`}
              >
                {c.treatmentType}
              </button>
            );
          })}
        </div>

        {/* Comparison Showcase */}
        <div className="bg-ivory-100 rounded-2xl border border-stone-300 overflow-hidden shadow-editorial grid grid-cols-1 lg:grid-cols-12">
          {/* Interactive Split Comparison */}
          <div className="lg:col-span-7 p-4 bg-charcoal select-none flex flex-col justify-center">
            <div
              className="relative w-full h-80 sm:h-[420px] rounded-lg overflow-hidden cursor-ew-resize touch-none bg-sage-950"
              onMouseMove={handlePointerMove}
              onTouchMove={handlePointerMove}
            >
              {!isCaseLoaded && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-20 bg-gradient-to-r from-sage-900 via-sage-800 to-sage-900 animate-pulse"
                />
              )}

              {/* After Image */}
              <img
                src={activeCase.afterImg}
                alt={`${activeCase.title} — After`}
                onLoad={() => markLoaded(`${activeCase.id}-after`)}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span className="absolute top-3 right-3 z-10 bg-sage-900/90 text-ivory-100 px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-wider">
                After
              </span>

              {/* Before Image (Clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeCase.beforeImg}
                  alt={`${activeCase.title} — Before`}
                  onLoad={() => markLoaded(`${activeCase.id}-before`)}
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: '100%', minWidth: '100%' }}
                />
                <span className="absolute top-3 left-3 z-10 bg-charcoal/85 text-ivory-100 px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-wider">
                  Before
                </span>
              </div>

              {/* Divider Handle */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-ivory-100 shadow-md pointer-events-none flex items-center justify-center"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-9 h-9 rounded-full bg-ivory-100 text-sage-900 flex items-center justify-center shadow-editorial border border-stone-300">
                  <ArrowLeftRight className="w-4 h-4" strokeWidth={1.75} />
                </div>
              </div>
            </div>

            {/* Accessible Slider Control */}
            <div className="mt-3 flex items-center justify-between gap-4 px-1 text-xs text-sage-100">
              <label htmlFor="smile-range" className="sr-only">
                Before and after comparison slider
              </label>
              <span className="font-mono tabular-nums">Before {sliderPosition}%</span>
              <input
                id="smile-range"
                type="range"
                min={5}
                max={95}
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="flex-1 accent-amber-500 cursor-pointer"
              />
              <span className="font-mono tabular-nums">After {100 - sliderPosition}%</span>
            </div>
          </div>

          {/* Case Details */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-ivory-100 animate-feedback-in" key={activeCase.id}>
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-accent uppercase tracking-wider">
                  {activeCase.treatmentType}
                </span>
                <span className="font-mono tabular-nums text-charcoal-subtle">
                  {activeCase.patientProfile}
                </span>
              </div>

              <h3 className="font-serif-title text-2xl font-bold text-charcoal leading-snug">
                {activeCase.title}
              </h3>

              <div className="flex items-center gap-2 text-xs text-charcoal-muted pb-4 border-b border-stone-200">
                <Clock className="w-4 h-4 text-sage-800 shrink-0" strokeWidth={1.75} />
                <span>
                  Timeline:{' '}
                  <strong className="font-mono tabular-nums text-charcoal">
                    {activeCase.duration}
                  </strong>
                </span>
              </div>

              <p className="text-sm text-charcoal-muted leading-relaxed">
                {activeCase.clinicalSummary}
              </p>

              <ul className="space-y-2.5 pt-1">
                {activeCase.outcomes.map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-charcoal-muted">
                    <CheckCircle2
                      className="w-4 h-4 text-sage-800 shrink-0 mt-0.5"
                      strokeWidth={1.75}
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-stone-200">
              <button
                onClick={() => onOpenBooking(activeCase.treatmentType)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-sage-900 hover:bg-sage-800 active:scale-[0.98] text-ivory-100 rounded-lg text-sm font-semibold transition-all shadow-soft-sm cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-accent-light shrink-0" strokeWidth={1.75} />
                <span>Book Similar Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
