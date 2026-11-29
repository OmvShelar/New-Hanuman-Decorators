import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

import { SiteProvider } from './context/SiteContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

import PublicLayout from './layouts/PublicLayout';
import AdminGuard from './admin/components/AdminGuard';
import AdminLayout from './admin/components/AdminLayout';

// Lazy-loaded public pages for optimal bundle splitting
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Lazy-loaded Admin CMS pages
import {
  AdminLoginPage,
  AdminForgotPasswordPage,
  AdminResetPasswordPage,
} from './admin/pages/AdminLoginPage';

const AdminDashboardPage = lazy(() => import('./admin/pages/AdminDashboardPage'));
const AdminHomepagePage = lazy(() => import('./admin/pages/AdminHomepagePage'));
const AdminAboutPage = lazy(() => import('./admin/pages/AdminAboutPage'));
const AdminServicesPage = lazy(() => import('./admin/pages/AdminServicesPage'));
const AdminProjectsPage = lazy(() => import('./admin/pages/AdminProjectsPage'));
const AdminGalleryPage = lazy(() => import('./admin/pages/AdminGalleryPage'));
const AdminTestimonialsPage = lazy(() => import('./admin/pages/AdminTestimonialsPage'));
const AdminEnquiriesPage = lazy(() => import('./admin/pages/AdminEnquiriesPage'));
const AdminFAQsPage = lazy(() => import('./admin/pages/AdminFAQsPage'));
const AdminNavigationPage = lazy(() => import('./admin/pages/AdminNavigationPage'));
const AdminSEOPage = lazy(() => import('./admin/pages/AdminSEOPage'));
const AdminSettingsPage = lazy(() => import('./admin/pages/AdminSettingsPage'));
const AdminPasswordPage = lazy(() => import('./admin/pages/AdminPasswordPage'));

function RouteFallback() {
  return (
    <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-[#C5A15B] border-t-[#4A1026] rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <ToastProvider>
        <SiteProvider>
          <AuthProvider>
            <BrowserRouter>
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  {/* Public Website Routes */}
                  <Route element={<PublicLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/services/:slug" element={<ServiceDetailPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                    <Route path="/gallery" element={<GalleryPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/faq" element={<FAQPage />} />
                    <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
                    <Route path="/terms" element={<LegalPage type="terms" />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>

                  {/* Admin Auth Routes */}
                  <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                  <Route path="/admin/login" element={<AdminLoginPage />} />
                  <Route path="/admin/forgot-password" element={<AdminForgotPasswordPage />} />
                  <Route path="/admin/reset-password/:token" element={<AdminResetPasswordPage />} />

                  {/* Protected Owner CMS Routes */}
                  <Route element={<AdminGuard />}>
                    <Route element={<AdminLayout />}>
                      <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                      <Route path="/admin/homepage" element={<AdminHomepagePage />} />
                      <Route path="/admin/about" element={<AdminAboutPage />} />
                      <Route path="/admin/services" element={<AdminServicesPage />} />
                      <Route path="/admin/projects" element={<AdminProjectsPage />} />
                      <Route path="/admin/gallery" element={<AdminGalleryPage />} />
                      <Route path="/admin/testimonials" element={<AdminTestimonialsPage />} />
                      <Route path="/admin/enquiries" element={<AdminEnquiriesPage />} />
                      <Route path="/admin/faqs" element={<AdminFAQsPage />} />
                      <Route path="/admin/navigation" element={<AdminNavigationPage />} />
                      <Route path="/admin/seo" element={<AdminSEOPage />} />
                      <Route path="/admin/settings" element={<AdminSettingsPage />} />
                      <Route path="/admin/password" element={<AdminPasswordPage />} />
                    </Route>
                  </Route>
                </Routes>
              </Suspense>
            </BrowserRouter>
          </AuthProvider>
        </SiteProvider>
      </ToastProvider>
    </HelmetProvider>
  );
}
