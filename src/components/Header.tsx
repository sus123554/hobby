import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-warm-50/95 backdrop-blur-sm shadow-sm border-b border-wood-200' : 'bg-warm-50/95 backdrop-blur-sm'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <div className="flex-shrink-0">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link to="/" className="text-xl sm:text-2xl font-display font-semibold text-wood-800 hover:text-wood-700 transition-colors">
                CraftWood Works
              </Link>
            </motion.div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-6 lg:ml-10 flex items-center space-x-4 lg:space-x-8">
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  to="/"
                  className={`text-sm lg:text-base font-medium transition-colors duration-200 relative ${
                    isActive('/') ? 'text-wood-700 font-semibold' : 'text-warm-700 hover:text-wood-700'
                  }`}
                >
                  Home
                  {isActive('/') && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-wood-700"
                      layoutId="underline"
                    />
                  )}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  to="/about"
                  className={`text-sm lg:text-base font-medium transition-colors duration-200 relative ${
                    isActive('/about') ? 'text-wood-700 font-semibold' : 'text-warm-700 hover:text-wood-700'
                  }`}
                >
                  About
                  {isActive('/about') && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-wood-700"
                      layoutId="underline"
                    />
                  )}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  to="/services"
                  className={`text-sm lg:text-base font-medium transition-colors duration-200 relative ${
                    isActive('/services') ? 'text-wood-700 font-semibold' : 'text-warm-700 hover:text-wood-700'
                  }`}
                >
                  Services
                  {isActive('/services') && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-wood-700"
                      layoutId="underline"
                    />
                  )}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  to="/portfolio"
                  className={`text-sm lg:text-base font-medium transition-colors duration-200 relative ${
                    isActive('/portfolio') ? 'text-wood-700 font-semibold' : 'text-warm-700 hover:text-wood-700'
                  }`}
                >
                  Portfolio
                  {isActive('/portfolio') && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-wood-700"
                      layoutId="underline"
                    />
                  )}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  to="/partnerships"
                  className={`text-sm lg:text-base font-medium transition-colors duration-200 relative ${
                    isActive('/partnerships') ? 'text-wood-700 font-semibold' : 'text-warm-700 hover:text-wood-700'
                  }`}
                >
                  <span className="hidden lg:inline">Partnerships</span>
                  <span className="lg:hidden">Partners</span>
                  {isActive('/partnerships') && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-wood-700"
                      layoutId="underline"
                    />
                  )}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 4px 15px rgba(125, 94, 63, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  to="/contact"
                  className="btn-primary px-4 lg:px-6 py-2 text-sm lg:text-base rounded-lg relative overflow-hidden group"
                >
                  <span className="relative z-10">Contact</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-wood-600 to-wood-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </Link>
              </motion.div>
            </div>
          </div>
          
          <div className="md:hidden">
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-warm-700 hover:text-wood-700 transition-colors duration-200"
              whileTap={{ scale: 0.95 }}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
        
        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              className="md:hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-warm-50 border-t border-wood-200">
              <Link
                to="/"
                className={`block px-3 py-2 text-base font-medium rounded-lg transition-colors duration-200 w-full text-left ${
                  isActive('/') ? 'text-wood-700 bg-wood-50 font-semibold' : 'text-warm-700 hover:text-wood-700 hover:bg-wood-50'
                }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`block px-3 py-2 text-base font-medium rounded-lg transition-colors duration-200 w-full text-left ${
                  isActive('/about') ? 'text-wood-700 bg-wood-50 font-semibold' : 'text-warm-700 hover:text-wood-700 hover:bg-wood-50'
                }`}
              >
                About
              </Link>
              <Link
                to="/services"
                className={`block px-3 py-2 text-base font-medium rounded-lg transition-colors duration-200 w-full text-left ${
                  isActive('/services') ? 'text-wood-700 bg-wood-50 font-semibold' : 'text-warm-700 hover:text-wood-700 hover:bg-wood-50'
                }`}
              >
                Services
              </Link>
              <Link
                to="/portfolio"
                className={`block px-3 py-2 text-base font-medium rounded-lg transition-colors duration-200 w-full text-left ${
                  isActive('/portfolio') ? 'text-wood-700 bg-wood-50 font-semibold' : 'text-warm-700 hover:text-wood-700 hover:bg-wood-50'
                }`}
              >
                Portfolio
              </Link>
              <Link
                to="/partnerships"
                className={`block px-3 py-2 text-base font-medium rounded-lg transition-colors duration-200 w-full text-left ${
                  isActive('/partnerships') ? 'text-wood-700 bg-wood-50 font-semibold' : 'text-warm-700 hover:text-wood-700 hover:bg-wood-50'
                }`}
              >
                Partnerships
              </Link>
              <Link
                to="/contact"
                className="block px-3 py-2 text-base font-medium bg-wood-700 text-warm-50 hover:bg-wood-800 rounded-lg transition-colors duration-200 w-full text-left"
              >
                Contact
              </Link>
            </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;