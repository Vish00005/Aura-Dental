import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { TESTIMONIALS, CLINIC_INFO } from '../data/clinicData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-ivory-200 border-t border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Google Rating */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Patient Reviews
            </p>
            <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
              Verified Google Maps Feedback
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-stone-300 px-5 py-4 shadow-soft-sm flex items-center gap-4 shrink-0">
            <div className="w-10 h-10 rounded-lg bg-accent-light border border-amber-200 flex items-center justify-center text-accent">
              <Star className="w-5 h-5 fill-accent text-accent" strokeWidth={1.75} />
            </div>
            <div>
              <div className="font-mono tabular-nums font-bold text-base text-charcoal">
                {CLINIC_INFO.rating.score} / 5.0
              </div>
              <p className="text-xs text-charcoal-subtle">
                <span className="font-mono tabular-nums font-semibold text-charcoal">
                  {CLINIC_INFO.rating.reviewsCount}
                </span>{' '}
                Google Maps reviews
              </p>
            </div>
          </div>
        </div>

        {/* 3-Column Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="bg-ivory-100 rounded-2xl border border-stone-200 p-6 flex flex-col justify-between shadow-soft-sm hover:border-stone-300 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-accent text-accent"
                        strokeWidth={1.75}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-sage-900 bg-champagne-100 px-2.5 py-1 rounded-md border border-stone-200">
                    {review.treatment}
                  </span>
                </div>

                <p className="text-sm text-charcoal-muted leading-relaxed">
                  {review.text}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-stone-200 flex items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif-title font-bold text-charcoal text-base">
                    {review.name}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-charcoal-subtle mt-0.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                    <span>{review.location}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
