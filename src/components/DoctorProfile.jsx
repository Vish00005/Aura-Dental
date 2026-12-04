import React from 'react';
import {
  Award,
  GraduationCap,
  Clock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { DOCTORS } from '../data/clinicData';
import SmartImage from './SmartImage';

export default function DoctorProfile({ onOpenBooking }) {
  return (
    <section id="doctors" className="py-20 bg-ivory-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Specific Section Header */}
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Clinical Leadership
          </p>
          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
            MDS Oral Surgeons &amp; Endodontists
          </h2>
          <p className="text-base text-charcoal-muted leading-relaxed">
            Every implant surgery and root canal is performed directly by board-certified specialists with 28 combined years of clinical practice.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {DOCTORS.map((doctor) => (
            <article
              key={doctor.name}
              className="bg-champagne-100 rounded-2xl border border-stone-300 overflow-hidden shadow-soft flex flex-col md:flex-row"
            >
              {/* Doctor Portrait with Loading Asset */}
              <div className="md:w-5/12 p-2 md:pr-0">
                <SmartImage
                  src={doctor.image}
                  alt={`${doctor.name} — ${doctor.role}`}
                  wrapperClassName="w-full h-72 md:h-full rounded-lg"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Doctor Details */}
              <div className="md:w-7/12 p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {doctor.role}
                    </p>
                    <h3 className="font-serif-title text-2xl font-bold text-charcoal mt-1">
                      {doctor.name}
                    </h3>
                  </div>

                  <div className="space-y-1.5 text-xs text-charcoal-muted">
                    <div className="flex items-center gap-2 font-semibold text-sage-900">
                      <GraduationCap className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                      <span>{doctor.degrees}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 shrink-0 text-charcoal-subtle" strokeWidth={1.75} />
                      <span className="font-mono tabular-nums">{doctor.experience}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Award className="w-4 h-4 shrink-0 text-accent mt-0.5" strokeWidth={1.75} />
                      <span>{doctor.affiliations}</span>
                    </div>
                  </div>

                  <p className="text-sm text-charcoal-muted leading-relaxed pt-2 border-t border-stone-200">
                    {doctor.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {doctor.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="px-2.5 py-1 bg-white text-charcoal text-xs rounded-md border border-stone-200 font-medium"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-200 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-charcoal-muted">
                    Conservative tooth-first approach
                  </span>
                  <button
                    onClick={() => onOpenBooking()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-sage-900 hover:bg-sage-800 active:scale-[0.98] text-ivory-100 rounded-lg text-xs font-semibold transition-all shadow-soft-sm cursor-pointer shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-accent-light" strokeWidth={1.75} />
                    <span>Consult</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Conservative Ethics Strip */}
        <div className="mt-10 bg-white rounded-2xl border border-stone-200 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-soft-sm">
          <div className="w-11 h-11 rounded-lg bg-sage-50 border border-sage-200 flex items-center justify-center text-sage-900 shrink-0">
            <ShieldCheck className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <div>
            <h4 className="font-serif-title text-lg font-bold text-charcoal">
              Tooth-Preservation Ethics Standard
            </h4>
            <p className="text-sm text-charcoal-muted mt-0.5">
              We exhaust conservative restorative and endodontic options before recommending extraction or prosthetic replacement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
