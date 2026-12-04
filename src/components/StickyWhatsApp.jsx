import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function StickyWhatsApp({ onOpenBooking }) {
  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        onClick={() => onOpenBooking()}
        className="flex items-center gap-2.5 px-5 py-3.5 bg-sage-900 hover:bg-sage-800 active:scale-[0.97] text-ivory-100 rounded-xl shadow-editorial border border-sage-700 transition-all duration-200 cursor-pointer"
        aria-label="Book appointment on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 text-accent-light shrink-0" strokeWidth={1.75} />
        <span className="font-semibold text-sm">Book on WhatsApp</span>
      </button>
    </div>
  );
}
