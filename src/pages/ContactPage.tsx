import React, { useEffect } from 'react';
import Contact from '../components/Contact';
import PageTransition from '../components/PageTransition';

const ContactPage = () => {
  useEffect(() => {
    // Update meta description for contact page
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Contact CraftWood Works for your custom wooden furniture project. Get a free consultation for kitchen cabinets, wooden doors, wall paneling, and interior solutions. Located in Mumbai.');
    }
  }, []);

  return (
    <PageTransition>
      <div className="pt-20">
      <Contact />
      </div>
    </PageTransition>
  );
};

export default ContactPage;