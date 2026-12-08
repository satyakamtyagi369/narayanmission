import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutMissionPage from './pages/AboutMissionPage.jsx';
import FounderPage from './pages/FounderPage.jsx';
import OurHistoryPage from './pages/OurHistoryPage.jsx';
import HospitalServicesPage from './pages/HospitalServicesPage.jsx';
import CommunityOutreachPage from './pages/CommunityOutreachPage.jsx';
import AshramActivitiesPage from './pages/AshramActivitiesPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import NewsPage from './pages/NewsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import AppointmentPage from './pages/AppointmentPage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  const { pathname } = useLocation();

  // Start each page at the top on navigation.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-mission" element={<AboutMissionPage />} />
          <Route path="/founder" element={<FounderPage />} />
          <Route path="/our-history" element={<OurHistoryPage />} />
          <Route path="/hospital-services" element={<HospitalServicesPage />} />
          <Route path="/community-outreach" element={<CommunityOutreachPage />} />
          <Route path="/ashram-spiritual-activities" element={<AshramActivitiesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/news-updates" element={<NewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/appointment-request" element={<AppointmentPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
