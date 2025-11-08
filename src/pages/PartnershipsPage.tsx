import React, { useEffect } from 'react';
import Partnerships from '../components/Partnerships';
import PageTransition from '../components/PageTransition';

const PartnershipsPage = () => {
  useEffect(() => {
    // Update meta description for partnerships page
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Partner with CraftWood Works for your projects. We work with builders, architects, and interior designers to deliver custom wooden furniture, cabinets, and interior solutions.');
    }
  }, []);

  return (
    <PageTransition>
      <div className="pt-20">
      <Partnerships />
      </div>
    </PageTransition>
  );
};

export default PartnershipsPage;