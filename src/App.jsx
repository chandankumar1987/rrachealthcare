import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom"; // ✅ no Router here
import usePageTitle from "./hooks/usePageTitle";
import ErrorBoundary from "./components/ErrorBoundary";
import FullPageLoader from "./components/FullPageLoader";

import Header from "./components/Header";
const Home = lazy(() => import("./pages/Home"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const CareersPage = lazy(() => import("./pages/CareersPage"));

const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ResearchPage = lazy(() => import("./pages/ResearchPage"));
const CSRPage = lazy(() => import("./pages/CSRPage"));
const NewsPage = lazy(() => import("./pages/NewsPage"));

// ✅ New Legal Pages
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const Disclaimer = lazy(() => import("./pages/Disclaimer"));
const CorporateMediaPage = lazy(() => import("./pages/CorporateMediaPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));


/// admin 
const AdminDashboard = lazy(() => import("./pages/Admin/AdminDashboard"));
const InventoryDashboard  = lazy(() => import("./pages/Admin/InventoryDashboard"));
const Email = lazy(() => import("./pages/Admin/Email"));
const ChatBox = lazy(() => import("./pages/Admin/ChatBox"));

const PageTitleUpdater = () => {
  usePageTitle();
  return null;
};

const App = () => {
  return (
    <ErrorBoundary>
      <PageTitleUpdater />
      <Suspense fallback={<FullPageLoader text="Loading ..." />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/csr" element={<CSRPage />} />
          <Route path="/news" element={<NewsPage />} />

          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/CorporateMediaPage" element={<CorporateMediaPage />} />
          {/* ✅ Legal Pages */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/login" element={<LoginPage />} />
           <Route path="/dashboard" element={<AdminDashboard />} />
           <Route path="/InventoryDashboard" element={<InventoryDashboard />} />
          <Route path="/Email" element={<Email />} />
           <Route path="/chat" element={<ChatBox />} />
           
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
};

export default App;
