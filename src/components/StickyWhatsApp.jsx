import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export default function StickyWhatsApp({ onOpenBooking }) {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      
      {/* Subtle floating bubble prompt */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 bg-white text-[#1A202C] px-3.5 py-2 rounded-xl shadow-editorial border border-stone-200 text-xs font-medium animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>Need quick advice? Chat on WhatsApp</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-stone-400 hover:text-stone-700 ml-1"
            title="Dismiss"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => onOpenBooking()}
        className="group relative flex items-center gap-2.5 px-4 py-3.5 sm:px-5 sm:py-3.5 bg-[#1B382B] hover:bg-[#1E3D34] active:scale-95 text-[#F3EFEA] rounded-full shadow-editorial border border-[#2F5247] transition-all duration-300 cursor-pointer"
        aria-label="Book appointment on WhatsApp"
      >
        {/* Pulsing indicator */}
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
        </span>

        {/* WhatsApp Icon */}
        <MessageCircle className="w-5 h-5 text-[#25D366] group-hover:scale-110 transition-transform" />

        {/* Text */}
        <span className="font-semibold text-xs sm:text-sm tracking-wide">
          Book on WhatsApp
        </span>
      </button>

    </div>
  );
}
