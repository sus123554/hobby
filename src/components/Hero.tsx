import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-warm-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-medium text-wood-900 leading-tight">
                Custom Wooden
                <br />
                <span className="font-semibold text-wood-700">Furniture & Interiors</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-warm-700 leading-relaxed max-w-lg">
                Handcrafted wooden furniture, custom doors, kitchen cabinets, and interior paneling solutions. 20+ years of expert craftsmanship bringing natural beauty and timeless elegance to your space.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/portfolio"
                className="btn-primary px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-lg"
              >
                Explore Our Work
              </Link>
              <Link
                to="/partnerships"
                className="btn-secondary px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-lg"
              >
                <span className="hidden sm:inline">Work With Us (For Builders/Agencies)</span>
                <span className="sm:hidden">Partner With Us</span>
              </Link>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative">
            <div className="aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] overflow-hidden bg-wood-100 rounded-lg shadow-lg">
              <img
                src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg"
                alt="Custom wooden furniture and interior design showcase"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                loading="eager"
                width="600"
                height="750"
              />
            </div>
            {/* Subtle overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-wood-900/10 to-transparent pointer-events-none rounded-lg"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;