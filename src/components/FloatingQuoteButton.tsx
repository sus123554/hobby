import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, ArrowRight } from 'lucide-react';

const FloatingQuoteButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.5, type: "spring" }}
    >
      <motion.div
        onHoverStart={() => setIsExpanded(true)}
        onHoverEnd={() => setIsExpanded(false)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link
          to="/contact"
          className="group relative flex items-center bg-gradient-to-r from-wood-600 to-wood-700 text-warm-50 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <AnimatePresence>
            {isExpanded && (
              <motion.span
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "auto", opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="pl-6 pr-2 py-4 font-medium whitespace-nowrap overflow-hidden"
              >
                Request a Quote
              </motion.span>
            )}
          </AnimatePresence>
          
          <div className="p-4 flex items-center justify-center">
            <motion.div
              animate={{ rotate: isExpanded ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isExpanded ? (
                <ArrowRight className="w-6 h-6" />
              ) : (
                <MessageSquare className="w-6 h-6" />
              )}
            </motion.div>
          </div>
          
          {/* Ripple Effect */}
          <div className="absolute inset-0 rounded-full bg-wood-500 opacity-0 group-hover:opacity-20 group-hover:animate-ping"></div>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default FloatingQuoteButton;