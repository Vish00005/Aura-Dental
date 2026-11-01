import React, { useState } from 'react';
import { 
  ChevronDown, 
  HelpCircle, 
  MessageCircle, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { FAQS, CLINIC_INFO } from '../data/clinicData';

export default function FAQ({ onOpenBooking }) {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const handleCustomQuestionWhatsApp = () => {
    const text = `Hi ${CLINIC_INFO.name}, I have a clinical query regarding dental treatment that is not listed in the FAQ. Could you please assist me?`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="faq" className="py-20 bg-[#FBFBFA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EFEA] border border-stone-200 text-[#1B382B] text-xs font-semibold uppercase tracking-wider mb-3">
            Clear Answers
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1A202C]">
            Frequently Asked Clinical Questions
          </h2>
          <p className="mt-3 text-base text-[#4A5568]">
            Straightforward clinical facts on pain management, timelines, warranties, and WhatsApp reservations.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-[#F3EFEA] rounded-2xl border border-stone-300 transition-all duration-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-5 px-6 sm:px-7 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif-title text-lg sm:text-xl font-bold text-[#1A202C]">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#1B382B] text-white' : 'text-stone-600'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-7 pb-6 pt-1 text-sm text-[#4A5568] leading-relaxed border-t border-stone-200/70 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions card */}
        <div className="mt-12 p-6 sm:p-7 bg-white rounded-2xl border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-soft-sm text-center sm:text-left">
          <div>
            <h4 className="font-serif-title text-xl font-bold text-[#1A202C]">
              Have a specific clinical or pricing query?
            </h4>
            <p className="text-xs sm:text-sm text-[#718096] mt-0.5">
              Chat directly with our senior clinical coordinator on WhatsApp.
            </p>
          </div>

          <button
            onClick={handleCustomQuestionWhatsApp}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1B382B] hover:bg-[#1E3D34] text-[#F3EFEA] rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-soft shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#9EBFB1]" />
            <span>Ask Clinical Coordinator</span>
          </button>
        </div>

      </div>
    </section>
  );
}
