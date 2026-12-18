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
import JobDetailPage from './pages/JobDetailPage.jsx';
import ServiceDetailPage from './pages/ServiceDetailPage.jsx';
import AdminLoginPage from './pages/admin/AdminLoginPage.jsx';
import AdminForgotPasswordPage from './pages/admin/AdminForgotPasswordPage.jsx';
import AdminResetPasswordPage from './pages/admin/AdminResetPasswordPage.jsx';
import AdminDashboardPage from './pages/admin/AdminDashboardPage.jsx';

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
        <Route path="/careers/:jobKey" element={<CareersPage />} />
        <Route path="/jobs/:slug" element={<JobDetailPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/terms-of-use" element={<TermsOfUsePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/forgot-password" element={<AdminForgotPasswordPage />} />
        <Route path="/admin/reset-password" element={<AdminResetPasswordPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  );
}

