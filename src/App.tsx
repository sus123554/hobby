import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingQuoteButton from './components/FloatingQuoteButton';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const PartnershipsPage = lazy(() => import('./pages/PartnershipsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-warm-50">
    <div className="animate-pulse text-wood-600">Loading...</div>
  </div>
);

function App() {
  const location = useLocation();

  useEffect(() => {
    // Smooth scrolling for the entire page
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Update page title based on route
    const pageTitles: { [key: string]: string } = {
      '/': 'CraftWood Works - Custom Wooden Furniture & Interiors | Doors, Cabinets, Paneling',
      '/about': 'About Us - 20+ Years of Expert Wood Craftsmanship | CraftWood Works',
      '/services': 'Our Services - Custom Wooden Furniture, Doors, Cabinets | CraftWood Works',
      '/portfolio': 'Portfolio - Custom Wooden Furniture Projects | CraftWood Works',
      '/partnerships': 'Partnerships - Work With Us | CraftWood Works',
      '/contact': 'Contact Us - Get Your Free Quote | CraftWood Works'
    };
    
    document.title = pageTitles[location.pathname] || 'CraftWood Works - Custom Wooden Furniture & Interiors';
    
    // Scroll to top on route change
    window.scrollTo(0, 0);
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, [location]);

  return (
    <div className="min-h-screen bg-warm-50">
      <Header />
      <main className="relative">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<Suspense fallback={<PageLoader />}><AboutPage /></Suspense>} />
            <Route path="/services" element={<Suspense fallback={<PageLoader />}><ServicesPage /></Suspense>} />
            <Route path="/portfolio" element={<Suspense fallback={<PageLoader />}><PortfolioPage /></Suspense>} />
            <Route path="/partnerships" element={<Suspense fallback={<PageLoader />}><PartnershipsPage /></Suspense>} />
            <Route path="/contact" element={<Suspense fallback={<PageLoader />}><ContactPage /></Suspense>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingQuoteButton />
      
      {/* Call-to-Action Footer */}
      <div className="bg-gradient-to-r from-wood-800 to-wood-900 text-warm-50 py-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.05\"%3E%3Cpath d=\"M0 0h20v20H0V0zm10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14z\"/%3E%3C/g%3E%3C/svg%3E')" }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg font-medium font-display">
            Let's Build Your Dream Space – Contact Us Today
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;