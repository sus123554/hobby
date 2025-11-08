import React, { useEffect } from 'react';
import About from '../components/About';
import PageTransition from '../components/PageTransition';

const AboutPage = () => {
  useEffect(() => {
    // Update meta description for about page
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Learn about CraftWood Works - 20+ years of expert wood craftsmanship in custom wooden furniture, kitchen cabinets, doors, and interior paneling. Quality materials, customer-focused service.');
    }
  }, []);

  return (
    <PageTransition>
      <div className="pt-20">
      <About />
      </div>
    </PageTransition>
  );
};

export default AboutPage;