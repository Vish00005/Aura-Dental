import React from 'react';
import { 
  Award, 
  GraduationCap, 
  Clock, 
  CheckCircle2, 
  MessageCircle, 
  HeartHandshake,
  ShieldCheck
} from 'lucide-react';
import { DOCTORS } from '../data/clinicData';

export default function DoctorProfile({ onOpenBooking }) {
  return (
    <section id="doctors" className="py-20 bg-[#FBFBFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EFEA] border border-stone-200 text-[#1B382B] text-xs font-semibold uppercase tracking-wider mb-3">
            Clinical Leadership
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1A202C]">
            Meet Your Senior Dental Specialists
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#4A5568] leading-relaxed">
            Our surgeries and aesthetic cases are personally executed by board-certified oral surgeons and endodontists trained at prestigious institutions with over 28 years of combined mastery.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {DOCTORS.map((doctor, index) => (
            <div
              key={index}
              className="bg-[#F3EFEA] rounded-2xl border border-stone-300 overflow-hidden shadow-editorial flex flex-col md:flex-row transition-all duration-300 hover:border-stone-400"
            >
              {/* Doctor Photo */}
              <div className="md:w-5/12 relative min-h-[300px] md:min-h-full overflow-hidden bg-stone-200">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover object-top filter contrast-[1.03] transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B382B]/60 via-transparent to-transparent md:hidden" />
                <div className="absolute bottom-3 left-3 md:hidden text-white">
                  <p className="font-serif-title text-xl font-bold">{doctor.name}</p>
                  <p className="text-xs text-[#E1ECE6]">{doctor.role}</p>
                </div>
              </div>

              {/* Doctor Details */}
              <div className="md:w-7/12 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div>
                  <div className="hidden md:block">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#518271]">
                      {doctor.role}
                    </span>
                    <h3 className="font-serif-title text-2xl font-bold text-[#1A202C] mt-1">
                      {doctor.name}
                    </h3>
                  </div>

                  {/* Degrees & Affiliation */}
                  <div className="mt-3 space-y-1.5 text-xs text-[#2D3748]">
                    <div className="flex items-center gap-2 font-semibold text-[#1B382B]">
                      <GraduationCap className="w-4 h-4 shrink-0 text-[#1B382B]" />
                      <span>{doctor.degrees}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#4A5568]">
                      <Clock className="w-4 h-4 shrink-0 text-stone-500" />
                      <span>{doctor.experience}</span>
                    </div>
                    <div className="flex items-start gap-2 text-stone-600 italic">
                      <Award className="w-4 h-4 shrink-0 text-amber-700 mt-0.5" />
                      <span>{doctor.affiliations}</span>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="mt-4 text-xs sm:text-sm text-[#4A5568] leading-relaxed border-t border-stone-200 pt-3">
                    {doctor.bio}
                  </p>

                  {/* Clinical Specialties */}
                  <div className="mt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1A202C] mb-2">
                      Key Clinical Focus:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {doctor.specialties.map((spec, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 bg-white text-[#1A202C] text-xs rounded-md border border-stone-200 font-medium"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Patient First Pledge & Booking */}
                <div className="pt-4 border-t border-stone-200/90 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-[#1B382B] font-medium">
                    <HeartHandshake className="w-4 h-4 text-[#518271]" />
                    <span>Gentle, patient-first care</span>
                  </div>

                  <button
                    onClick={() => onOpenBooking()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1B382B] hover:bg-[#1E3D34] text-[#F3EFEA] rounded-xl text-xs font-semibold transition-all shadow-soft cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#9EBFB1]" />
                    <span>Consult</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Philosophy Strip */}
        <div className="mt-14 max-w-4xl mx-auto p-6 bg-white rounded-2xl border border-stone-200 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left shadow-soft-sm">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#1B382B] shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-serif-title text-lg font-bold text-[#1A202C]">
              Strict "No Over-Treatment" Ethics Code
            </h4>
            <p className="text-xs sm:text-sm text-[#4A5568]">
              We believe in conservative dentistry. We exhaust every possibility to preserve your natural dentition before discussing extraction or invasive prosthetics.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
