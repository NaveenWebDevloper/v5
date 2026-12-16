import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import AiServicesPage from './pages/AiServicesPage.jsx';
import CybersecurityPage from './pages/CybersecurityPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import {
  ItConsultingPage,
  StaffingPage,
  RpoPage,
  PayrollPage
} from './pages/ServicePages.jsx';
import TermsOfUsePage from './pages/TermsOfUsePage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import CareersPage from './pages/CareersPage.jsx';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ai-services" element={<AiServicesPage />} />
        <Route path="/cybersecurity" element={<CybersecurityPage />} />
        <Route path="/it-consulting" element={<ItConsultingPage />} />
        <Route path="/staffing" element={<StaffingPage />} />
        <Route path="/rpo" element={<RpoPage />} />
        <Route path="/payroll" element={<PayrollPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/terms-of-use" element={<TermsOfUsePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  );
}

