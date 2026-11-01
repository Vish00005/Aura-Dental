import React from 'react';
import { 
  Star, 
  CheckCircle2, 
  MapPin, 
  MessageSquare,
  Quote
} from 'lucide-react';
import { TESTIMONIALS, CLINIC_INFO } from '../data/clinicData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-[#F8F9FA] border-t border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EFEA] border border-stone-200 text-[#1B382B] text-xs font-semibold uppercase tracking-wider mb-3">
              Patient Experiences
            </div>
            <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1A202C]">
              What Our Patients Say About Gentle Dental Care
            </h2>
          </div>

          {/* Google Verified Reviews Badge */}
          <div className="bg-white rounded-2xl border border-stone-300 p-4 sm:px-6 shadow-soft flex items-center gap-4 shrink-0">
            <div className="w-10 h-10 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
              <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-bold text-sm text-[#1A202C]">
                <span>{CLINIC_INFO.rating.score} / 5.0 Rating</span>
                <span className="text-emerald-700 text-xs">★★★★★</span>
              </div>
              <p className="text-xs text-[#718096]">
                {CLINIC_INFO.rating.reviewsCount}+ Verified Google Maps Reviews
              </p>
            </div>
          </div>
        </div>

        {/* 3-Column Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-[#FBFBFA] rounded-2xl border border-stone-200 p-7 flex flex-col justify-between shadow-soft hover:shadow-editorial hover:border-stone-300 transition-all duration-300 relative group"
            >
              <div>
                {/* Header: Stars & Treatment Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#1B382B] bg-[#F3EFEA] px-2.5 py-0.5 rounded-full border border-stone-200">
                    {review.treatment}
                  </span>
                </div>

                {/* Review Text */}
                <div className="relative mb-6">
                  <Quote className="w-8 h-8 text-stone-200 absolute -top-3 -left-2 -z-0 opacity-80" />
                  <p className="text-sm text-[#4A5568] leading-relaxed relative z-10 italic">
                    "{review.text}"
                  </p>
                </div>
              </div>

              {/* Patient Footer */}
              <div className="pt-4 border-t border-stone-200/90 flex items-center justify-between">
                <div>
                  <h4 className="font-serif-title font-bold text-[#1A202C] text-base">
                    {review.name}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-[#718096] mt-0.5">
                    <MapPin className="w-3 h-3 text-stone-400" />
                    <span>{review.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-medium text-emerald-800 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Verified</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
