import React, { useEffect } from 'react';
import Services from '../components/Services';
import PageTransition from '../components/PageTransition';

const ServicesPage = () => {
  useEffect(() => {
    // Update meta description for services page
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Custom wooden furniture services including kitchen cabinets, wooden doors, wall paneling, bespoke furniture, and complete interior solutions. Expert craftsmanship with premium wood materials.');
    }
  }, []);

  return (
    <PageTransition>
      <div className="pt-20">
      <Services />
      </div>
    </PageTransition>
  );
};

export default ServicesPage;