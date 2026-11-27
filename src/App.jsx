import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import HowItWorksPage from './pages/HowItWorksPage';
import ApplyPage from './pages/ApplyPage';
import InvestPage from './pages/InvestPage';
import CategoriesPage from './pages/CategoriesPage';
import AboutPage from './pages/AboutPage';
import FAQsPage from './pages/FAQsPage';
import InsightsPage from './pages/InsightsPage';
import ContactPage from './pages/ContactPage';
import RiskDisclosurePage from './pages/RiskDisclosurePage';
import FeePolicyPage from './pages/FeePolicyPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ApplicationsPage from './pages/ApplicationsPage';
import ApplicationDetailPage from './pages/ApplicationDetailPage';
import InvestorsPage from './pages/InvestorsPage';

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function AppContent() {
  const location = useLocation();
  const isDashboard =
    location.pathname.startsWith('/dashboard') ||
    location.pathname.startsWith('/applications') ||
    location.pathname.startsWith('/application-detail') ||
    location.pathname.startsWith('/investors');

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fc] selection:bg-[#683feb] selection:text-white">
      {!isDashboard && <Header />}
      
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/apply" element={<ApplyPage />} />
          <Route path="/invest" element={<InvestPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faqs" element={<FAQsPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/risk-disclosure" element={<RiskDisclosurePage />} />
          <Route path="/fee-policy" element={<FeePolicyPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />
          <Route path="/applications/:id" element={<ApplicationDetailPage />} />
          <Route path="/application-detail" element={<ApplicationDetailPage />} />
          <Route path="/investors" element={<InvestorsPage />} />
        </Routes>
      </main>

      {!isDashboard && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollHandler />
      <AppContent />
    </Router>
  );
}

export default App;
