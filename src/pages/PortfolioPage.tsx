import React, { useEffect } from 'react';
import Portfolio from '../components/Portfolio';
import PageTransition from '../components/PageTransition';

const PortfolioPage = () => {
  useEffect(() => {
    // Update meta description for portfolio page
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'View our portfolio of custom wooden furniture projects including kitchen cabinets, wooden doors, wall paneling, and bespoke furniture. 20+ years of quality craftsmanship showcase.');
    }
  }, []);

  return (
    <PageTransition>
      <div className="pt-20">
      <Portfolio />
      </div>
    </PageTransition>
  );
};

export default PortfolioPage;