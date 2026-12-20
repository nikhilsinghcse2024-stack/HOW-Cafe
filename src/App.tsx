import React from 'react';
import { MotionConfig } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import { SEOHead } from './components/SEOHead';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ItemModal } from './components/ItemModal';
import { SearchModal } from './components/SearchModal';
import { FloatingControls } from './components/FloatingControls';

import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { DriveThroughSection } from './sections/DriveThroughSection';
import { SpecialsSection } from './sections/SpecialsSection';
import { MoodAndQuizSection } from './sections/MoodAndQuizSection';
import { MenuSection } from './sections/MenuSection';
import { OrderSection } from './sections/OrderSection';
import { ReserveSection } from './sections/ReserveSection';
import { EventsSection } from './sections/EventsSection';
import { OffersSection } from './sections/OffersSection';
import { GallerySection } from './sections/GallerySection';
import { AmbienceSection } from './sections/AmbienceSection';
import { ReviewsSection } from './sections/ReviewsSection';
import { JournalSection } from './sections/JournalSection';
import { FAQSection } from './sections/FAQSection';
import { ContactSection } from './sections/ContactSection';

import { AdminPage } from './pages/AdminPage';
import {
  PrivacyPage,
  TermsPage,
  RefundPage,
  JournalArticlePage,
  NotFoundPage,
} from './pages/LegalPages';

const AppContent: React.FC = () => {
  const { route } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#F4ECE1] dark:bg-[#14110F] text-[#1E1915] dark:text-[#F4ECE1]">
      <SEOHead />
      <Navbar />

      <main className="flex-1">
        {route.page === 'home' && (
          <>
            <HeroSection />
            <AboutSection />
            <DriveThroughSection />
            <SpecialsSection />
            <MoodAndQuizSection />
            <OrderSection />
            <ReserveSection />
            <OffersSection />
            <EventsSection />
            <GallerySection />
            <AmbienceSection />
            <ReviewsSection />
            <JournalSection />
            <FAQSection />
            <ContactSection />
          </>
        )}
        {route.page === 'menu' && (
          <div className="pt-[74px] sm:pt-[84px]">
            <MenuSection standalone />
          </div>
        )}
        {route.page === 'admin' && <AdminPage />}
        {route.page === 'privacy' && <PrivacyPage />}
        {route.page === 'terms' && <TermsPage />}
        {route.page === 'refund' && <RefundPage />}
        {route.page === 'journal' && <JournalArticlePage slug={route.slug} />}
        {route.page === '404' && <NotFoundPage />}
      </main>

      <Footer />
      <CartDrawer />
      <ItemModal />
      <SearchModal />
      <FloatingControls />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <AppContent />
      </AppProvider>
    </MotionConfig>
  );
}
