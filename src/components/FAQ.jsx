import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQS, CLINIC_INFO } from '../data/clinicData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const handleCustomQuestionWhatsApp = () => {
    const text = `Hi ${CLINIC_INFO.name}, I have a question about a dental procedure. Could you assist me?`;
    const encoded = encodeURIComponent(text);
    window.open(
      `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encoded}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="faq" className="py-20 bg-ivory-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Patient FAQ
          </p>
          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
            Common Questions on Pain, Cost &amp; Timelines
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="bg-champagne-100 rounded-2xl border border-stone-300 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif-title text-lg sm:text-xl font-bold text-charcoal">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'rotate-180 bg-sage-900 border-sage-900 text-ivory-100'
                        : 'bg-white border-stone-300 text-charcoal'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-3 text-sm text-charcoal-muted leading-relaxed border-t border-stone-200 animate-feedback-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct Clinical Coordinator Card */}
        <div className="mt-10 p-6 bg-white rounded-2xl border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-soft-sm">
          <div>
            <h4 className="font-serif-title text-xl font-bold text-charcoal">
              Have a specific clinical question?
            </h4>
            <p className="text-sm text-charcoal-muted mt-0.5">
              Message our patient coordinator directly on WhatsApp.
            </p>
          </div>

          <button
            onClick={handleCustomQuestionWhatsApp}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-sage-900 hover:bg-sage-800 active:scale-[0.98] text-ivory-100 rounded-lg text-sm font-semibold transition-all shadow-soft-sm shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-accent-light shrink-0" strokeWidth={1.75} />
            <span>Ask on WhatsApp</span>
          </button>
        </div>
      </div>
    </section>
  );
}
