import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Treatments from './components/Treatments';
import DoctorProfile from './components/DoctorProfile';
import SmileTransformations from './components/SmileTransformations';
import TechnologyStandards from './components/TechnologyStandards';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import StickyWhatsApp from './components/StickyWhatsApp';

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState("");

  const handleOpenBooking = (treatmentName = "") => {
    setSelectedTreatment(treatmentName);
    setIsBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingModalOpen(false);
    setSelectedTreatment("");
  };

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#1A202C] flex flex-col selection:bg-[#1B382B] selection:text-[#F3EFEA]">
      {/* 1. Header with Announcement Bar & Sticky Navigation */}
      <Header onOpenBooking={() => handleOpenBooking()} />

      <main className="flex-1">
        {/* 2. Hero Section with Trust Strip & Quick Booking */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* 3. Specialized Treatments Grid */}
        <Treatments onSelectTreatment={handleOpenBooking} />

        {/* 4. Doctor & Specialist Profile */}
        <DoctorProfile onOpenBooking={handleOpenBooking} />

        {/* 5. Interactive Smile Transformations (Before & After) */}
        <SmileTransformations onOpenBooking={handleOpenBooking} />

        {/* 6. Technology & Sterilization Standards (4 Pillars) */}
        <TechnologyStandards onOpenBooking={handleOpenBooking} />

        {/* 7. Patient Testimonials (3-Column Google Maps Grid) */}
        <Testimonials />

        {/* 8. Interactive FAQ Accordion */}
        <FAQ onOpenBooking={handleOpenBooking} />
      </main>

      {/* 9. Final Booking Strip & Comprehensive Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* 10. Interactive WhatsApp Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBooking}
        initialTreatment={selectedTreatment}
      />

      {/* 11. Sticky Mobile & Desktop WhatsApp Quick Action Button */}
      <StickyWhatsApp onOpenBooking={() => handleOpenBooking()} />
    </div>
  );
}
