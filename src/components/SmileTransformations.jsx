import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowLeftRight, 
  CheckCircle2, 
  Clock, 
  User, 
  MessageCircle,
  Eye
} from 'lucide-react';
import { SMILE_TRANSFORMATIONS, CLINIC_INFO } from '../data/clinicData';

export default function SmileTransformations({ onOpenBooking }) {
  const [activeTab, setActiveTab] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isHovered, setIsHovered] = useState(false);

  const activeCase = SMILE_TRANSFORMATIONS[activeTab];

  const handleSliderMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleTouchMove = (e) => {
    if (!e.touches[0]) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  return (
    <section id="transformations" className="py-20 bg-[#F8F9FA] border-t border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EFEA] border border-stone-200 text-[#1B382B] text-xs font-semibold uppercase tracking-wider mb-3">
            Real Clinical Outcomes
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1A202C]">
            Interactive Smile Transformations
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A5568] leading-relaxed">
            Drag the clinical divider slider below to inspect genuine before-and-after cases treated at our clinic under dental loupes and microscopes.
          </p>
        </div>

        {/* Case Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SMILE_TRANSFORMATIONS.map((c, index) => (
            <button
              key={c.id}
              onClick={() => {
                setActiveTab(index);
                setSliderPosition(50);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all border cursor-pointer ${
                activeTab === index
                  ? 'bg-[#1B382B] text-[#F3EFEA] border-[#1B382B] shadow-soft'
                  : 'bg-white text-stone-700 border-stone-200 hover:bg-[#F3EFEA]'
              }`}
            >
              <span>{c.treatmentType}</span>
              <span className="hidden sm:inline-block ml-1 opacity-70">({c.patientAge})</span>
            </button>
          ))}
        </div>

        {/* Interactive Comparison Card */}
        <div className="bg-[#FBFBFA] rounded-2xl border border-stone-300 overflow-hidden shadow-editorial grid grid-cols-1 lg:grid-cols-12">
          
          {/* Interactive Split Image Slider Container */}
          <div className="lg:col-span-7 relative p-4 sm:p-6 bg-stone-900 select-none flex flex-col justify-center min-h-[360px] sm:min-h-[440px]">
            
            <div
              className="relative w-full h-80 sm:h-96 rounded-xl overflow-hidden cursor-ew-resize touch-none group"
              onMouseMove={handleSliderMove}
              onTouchMove={handleTouchMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* "After" Image (Full background) */}
              <img
                src={activeCase.afterImg}
                alt={`${activeCase.title} - After treatment`}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-[#1B382B]/90 text-[#F3EFEA] backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-soft">
                After Transformation
              </div>

              {/* "Before" Image (Clipped by slider width) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeCase.beforeImg}
                  alt={`${activeCase.title} - Before treatment`}
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: '100%', minWidth: '100%' }}
                />
                <div className="absolute top-4 left-4 bg-stone-900/80 text-white backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-soft">
                  Initial Presentation
                </div>
              </div>

              {/* Divider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] cursor-ew-resize flex items-center justify-center pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-9 h-9 rounded-full bg-white text-[#1B382B] flex items-center justify-center shadow-editorial -ml-[1px]">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Slider hint banner */}
            <div className="mt-3 flex items-center justify-between text-xs text-stone-300 px-1">
              <span className="flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#9EBFB1]" /> Drag slider left or right
              </span>
              <span>100% Unretouched Clinical Photos</span>
            </div>
          </div>

          {/* Clinical Case Notes */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#FBFBFA]">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-1 bg-[#F3EFEA] text-[#1B382B] text-xs font-semibold rounded-md border border-stone-200">
                  {activeCase.treatmentType}
                </span>
                <span className="text-xs text-stone-500">{activeCase.patientAge}</span>
              </div>

              <h3 className="font-serif-title text-2xl font-bold text-[#1A202C] leading-snug">
                {activeCase.title}
              </h3>

              <div className="flex items-center gap-2 text-xs text-stone-600 mt-2 pb-4 border-b border-stone-200">
                <Clock className="w-3.5 h-3.5 text-[#518271]" />
                <span>Total Clinical Timeline: <strong>{activeCase.duration}</strong></span>
              </div>

              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                  Clinical Summary:
                </p>
                <p className="text-sm text-[#4A5568] leading-relaxed">
                  {activeCase.clinicalSummary}
                </p>
              </div>

              {/* Key Clinical Outcomes */}
              <div className="mt-5 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Key Patient Outcomes:
                </p>
                {activeCase.outcomes.map((outcome, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#2D3748]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action to book similar case */}
            <div className="pt-6 border-t border-stone-200 mt-6">
              <button
                onClick={() => onOpenBooking(activeCase.treatmentType)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#1B382B] hover:bg-[#1E3D34] text-[#F3EFEA] rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-soft cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#9EBFB1]" />
                <span>Enquire About Similar Smile Case</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
