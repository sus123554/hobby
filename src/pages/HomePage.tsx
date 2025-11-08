import React, { useEffect, lazy, Suspense } from 'react';
import Hero3D from '../components/Hero3D';
import PageTransition from '../components/PageTransition';

const FurnitureShowcase3D = lazy(() => import('../components/FurnitureShowcase3D'));

const ShowcaseLoader = () => (
  <div className="py-24 px-4 flex items-center justify-center bg-gradient-to-b from-warm-50 to-wood-50 min-h-96">
    <div className="animate-pulse text-wood-600">Loading showcase...</div>
  </div>
);

const HomePage = () => {
  useEffect(() => {
    // Update meta description for home page
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Custom wooden furniture, doors, cabinets, and interior paneling. 20+ years of craftsmanship creating beautiful custom interiors, kitchen cabinets, wooden doors, and bespoke furniture solutions.');
    }
  }, []);

  return (
    <PageTransition>
      <Hero3D />
      <Suspense fallback={<ShowcaseLoader />}>
        <FurnitureShowcase3D />
      </Suspense>
    </PageTransition>
  );
};

export default HomePage;