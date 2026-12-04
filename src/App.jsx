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
    <div className="min-h-screen bg-ivory-100 text-charcoal flex flex-col selection:bg-sage-900 selection:text-champagne-100">
      <Header onOpenBooking={() => handleOpenBooking()} />

      <main className="flex-1">
        <Hero onOpenBooking={handleOpenBooking} />
        <Treatments onSelectTreatment={handleOpenBooking} />
        <DoctorProfile onOpenBooking={handleOpenBooking} />
        <SmileTransformations onOpenBooking={handleOpenBooking} />
        <TechnologyStandards onOpenBooking={handleOpenBooking} />
        <Testimonials />
        <FAQ />
      </main>

      <Footer onOpenBooking={handleOpenBooking} />

      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBooking}
        initialTreatment={selectedTreatment}
      />

      <StickyWhatsApp onOpenBooking={() => handleOpenBooking()} />
    </div>
  );
}
