import { useState, useCallback } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import FacilitiesSection from './components/FacilitiesSection';
import ServicesSection from './components/ServicesSection';
import DoctorsSection from './components/DoctorsSection';
import WhyChooseSection from './components/WhyChooseSection';
import LocationsSection from './components/LocationsSection';
import NewsSection from './components/NewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FacilityDetailView from './components/FacilityDetailView';
import FindFacilityModal from './components/FindFacilityModal';

export default function App() {
  // 'home' | 'bogor' | 'samarinda'
  const [activeView, setActiveView] = useState('home');
  const [findModalOpen, setFindModalOpen] = useState(false);
  const [appointmentContext, setAppointmentContext] = useState({
    facility: 'bogor',
    service: '',
  });

  const scrollToElement = useCallback((sectionId) => {
    setTimeout(() => {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId) => {
      if (activeView !== 'home') {
        setActiveView('home');
        setTimeout(() => scrollToElement(sectionId), 180);
      } else {
        scrollToElement(sectionId);
      }
    },
    [activeView, scrollToElement]
  );

  const handleOpenFacility = useCallback((facilityId) => {
    setActiveView(facilityId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRequestAppointment = useCallback(
    (facilityId = 'bogor', serviceName = '') => {
      setAppointmentContext({ facility: facilityId, service: serviceName });
      if (activeView !== 'home') {
        setActiveView('home');
        setTimeout(() => scrollToElement('contact'), 220);
      } else {
        scrollToElement('contact');
      }
    },
    [activeView, scrollToElement]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-hansai-text">
        <Navbar
          activeView={activeView}
          onNavigateSection={handleNavigateSection}
          onOpenFacility={handleOpenFacility}
          onFindFacility={() => setFindModalOpen(true)}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activeView === 'home' ? (
              <motion.div
                key="homepage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <HeroSection
                  onExploreFacilities={() => handleNavigateSection('facilities')}
                  onDiscoverServices={() => handleNavigateSection('services')}
                  onOpenFacility={handleOpenFacility}
                />
                <AboutSection />
                <FacilitiesSection onOpenFacility={handleOpenFacility} />
                <ServicesSection
                  onOpenFacility={handleOpenFacility}
                  onBookService={handleRequestAppointment}
                />
                <DoctorsSection onRequestAppointment={handleRequestAppointment} />
                <WhyChooseSection />
                <LocationsSection onOpenFacility={handleOpenFacility} />
                <NewsSection />
                <ContactSection
                  preselectedFacility={appointmentContext.facility}
                  preselectedService={appointmentContext.service}
                />
              </motion.div>
            ) : (
              <FacilityDetailView
                key={activeView}
                facilityId={activeView}
                onBackHome={() => handleNavigateSection('home')}
                onSwitchFacility={handleOpenFacility}
                onRequestAppointment={handleRequestAppointment}
              />
            )}
          </AnimatePresence>
        </main>

        <Footer
          onNavigateSection={handleNavigateSection}
          onOpenFacility={handleOpenFacility}
        />

        <FindFacilityModal
          isOpen={findModalOpen}
          onClose={() => setFindModalOpen(false)}
          onSelectFacility={handleOpenFacility}
          onViewLocations={() => handleNavigateSection('locations')}
        />
      </div>
    </MotionConfig>
  );
}
