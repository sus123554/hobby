import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import { DoorOpen as Door, Package, Grid2x2 as Grid, Home, Building } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Door,
      title: "Custom Wooden Doors & Frames",
      description: "Handcrafted wooden doors and frames made to perfection. From elegant entry doors to interior solutions, our custom doors combine security, beauty, and durability with premium wood materials.",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg"
    },
    {
      icon: Package,
      title: "Kitchen Cabinets & Storage",
      description: "Beautiful and functional kitchen cabinets and storage solutions. Custom-built cabinetry for kitchens, bathrooms, and storage spaces using premium wood materials and expert craftsmanship.",
      image: "https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg"
    },
    {
      icon: Grid,
      title: "Wood Wall Paneling",
      description: "Transform your interiors with stunning wood wall paneling. From traditional wainscoting to modern accent walls, our custom paneling adds warmth and character to any space.",
      image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg"
    },
    {
      icon: Home,
      title: "Custom Furniture",
      description: "Bespoke wooden furniture pieces designed and handcrafted for your space. Custom tables, shelving, built-ins, and unique furniture that reflects your personal style with quality wood construction.",
      image: "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg"
    },
    {
      icon: Building,
      title: "Complete Interior Solutions",
      description: "Full interior transformations combining custom furniture, cabinets, doors, and paneling. From concept to completion, we handle every aspect of your wooden interior project with expert craftsmanship.",
      image: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg"
    }
  ];

  const handleQuoteRequest = (serviceName: string) => {
    // Navigate to contact page
    window.location.href = '/contact';
  };

  return (
    <section id="services" className="section-spacing bg-gradient-to-br from-wood-50 via-warm-50 to-wood-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%23654321\" fill-opacity=\"0.1\"%3E%3Cpath d=\"M20 20.5V18H18v2.5h-2.5V22H18v2.5h2V22h2.5v-1.5H20zM0 38.59l2.59-2.59 1.41 1.41L1.41 40H0v-1.41zM0 1.4l2.59 2.6L1.41 5.6L0 4.19V1.4zm38.59 0l-2.6 2.6 1.41 1.41L40 2.82V0h-1.41zM40 38.59L37.41 36l-1.41 1.41L38.59 40H40v-1.41z\"/%3E%3C/g%3E%3C/svg%3E')" }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="slideUp" className="text-center mb-16">
          <motion.h2 
            className="text-2xl sm:text-3xl md:text-4xl font-display font-medium text-wood-900 mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Our Services
          </motion.h2>
          <motion.p 
            className="text-base sm:text-lg text-warm-700 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            From custom wooden furniture and kitchen cabinets to doors and wall paneling, we deliver exceptional craftsmanship in wood that stands the test of time.
          </motion.p>
        </AnimatedSection>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="card overflow-hidden group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -8, 
                boxShadow: "0 20px 40px rgba(125, 94, 63, 0.15)",
                transition: { duration: 0.3 }
              }}
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={service.image}
                  alt={`${service.title} - Custom wooden furniture and interior solutions`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  width="400"
                  height="300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wood-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <motion.div 
                  className="flex items-center mb-4"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div 
                    className="bg-wood-100 p-2 mr-3 rounded-lg group-hover:bg-wood-200 transition-colors duration-300"
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <service.icon className="w-5 h-5 text-wood-700" />
                  </motion.div>
                  <h3 className="text-lg sm:text-xl font-display font-medium text-wood-900">{service.title}</h3>
                </motion.div>
                <p className="text-warm-700 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <motion.button
                  onClick={() => handleQuoteRequest(service.title)}
                  className="w-full btn-primary py-3 px-4 sm:px-6 text-sm sm:text-base rounded-lg relative overflow-hidden group/btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">Request a Quote</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-wood-600 to-wood-800 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left"></div>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <AnimatedSection animation="slideUp" delay={0.4} className="text-center mt-16">
          <div className="bg-warm-50 border border-wood-200 rounded-lg p-8 shadow-sm">
            <motion.h3 
              className="text-2xl font-display font-medium text-wood-900 mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              Not Sure Which Service You Need?
            </motion.h3>
            <motion.p 
              className="text-warm-700 mb-6 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Our design consultants can help you determine the best approach for your project. 
              Schedule a free consultation to discuss your vision and get expert recommendations.
            </motion.p>
            <motion.div
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(125, 94, 63, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link
                to="/contact"
                className="btn-primary px-8 py-3 rounded-lg inline-block relative overflow-hidden group"
              >
                <span className="relative z-10">Schedule Free Consultation</span>
                <div className="absolute inset-0 bg-gradient-to-r from-wood-600 to-wood-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </Link>
            </motion.div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Services;