import { useState, useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProgramSection } from './components/ProgramSection';
import { GallerySection } from './components/GallerySection';
import { GroupSchedule } from './components/GroupSchedule';
import { CertificatesSection } from './components/CertificatesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingModal } from './components/BookingModal';
import { CallbackModal } from './components/CallbackModal';
import { SuccessModal } from './components/SuccessModal';
import { ProgramModal } from './components/ProgramModal';
import { Footer } from './components/Footer';
import { AnalyticsScripts } from './components/AnalyticsScripts';
import { Group } from './lib/supabase';

function App() {
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showProgram, setShowProgram] = useState(false);
  const [showCallback, setShowCallback] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const scheduleRef = useRef<HTMLDivElement>(null);

  const handleBookClick = (group: Group) => {
    setSelectedGroup(group);
  };

  const handleEnrollClick = () => {
    scheduleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleProgramClick = () => {
    const programSection = document.getElementById('programs');
    if (programSection) {
      programSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCloseBooking = () => {
    setSelectedGroup(null);
  };

  const handleBookingSuccess = () => {
    setSelectedGroup(null);
    setShowSuccess(true);
    setRefreshKey((prev) => prev + 1);
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
  };

  const handleCloseProgram = () => {
    setShowProgram(false);
  };

  const handleCallbackClick = () => {
    setShowCallback(true);
  };

  const handleCloseCallback = () => {
    setShowCallback(false);
  };

  const handleCallbackSuccess = () => {
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AnalyticsScripts />
      <Header onCallbackClick={handleCallbackClick} />
      <div className="pt-20">
        <Hero onEnrollClick={handleEnrollClick} onProgramClick={handleProgramClick} />
      </div>
      <ProgramSection />
      <GallerySection />
      <div ref={scheduleRef}>
        <GroupSchedule key={refreshKey} onBookClick={handleBookClick} />
      </div>
      <CertificatesSection />
      <TestimonialsSection />
      <Footer />

      {selectedGroup && (
        <BookingModal
          group={selectedGroup}
          onClose={handleCloseBooking}
          onSuccess={handleBookingSuccess}
        />
      )}

      {showSuccess && <SuccessModal onClose={handleCloseSuccess} />}
      {showProgram && <ProgramModal onClose={handleCloseProgram} />}
      {showCallback && (
        <CallbackModal
          onClose={handleCloseCallback}
          onSuccess={handleCallbackSuccess}
        />
      )}
    </div>
  );
}

export default App;
