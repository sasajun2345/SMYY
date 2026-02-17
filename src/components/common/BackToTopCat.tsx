import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const BackToTopCat = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Check scroll position to toggle visibility
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-8 right-8 z-50 cursor-pointer group"
          onClick={scrollToTop}
          whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          {/* Tooltip */}
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white/90 text-primary-blue text-xs font-bold py-1 px-3 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            ice叫你回去啦~
          </span>

          {/* Cute Calico Cat SVG */}
          <svg
            width="70"
            height="70"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-lg"
          >
            {/* Body/Head Shape - Rounded and Fluffy */}
            <circle cx="50" cy="50" r="45" fill="#FFFFFF" />
            
            {/* Left Ear (Black) */}
            <path d="M15 35 L5 15 L35 25 Z" fill="#333333" stroke="#333333" strokeWidth="2" strokeLinejoin="round" />
            
            {/* Right Ear (Yellow/Orange) */}
            <path d="M85 35 L95 15 L65 25 Z" fill="#F4A261" stroke="#F4A261" strokeWidth="2" strokeLinejoin="round" />

            {/* Face Patches */}
            {/* Left Black Patch */}
            <path d="M5 50 C5 25 25 5 50 5 C35 5 20 20 15 35 C10 40 5 45 5 50 Z" fill="#333333" />
            
            {/* Right Yellow Patch */}
            <path d="M95 50 C95 25 75 5 50 5 C65 5 80 20 85 35 C90 40 95 45 95 50 Z" fill="#F4A261" />

            {/* Eyes - Big and Cute */}
            <ellipse cx="35" cy="55" rx="5" ry="7" fill="#333333" />
            <circle cx="37" cy="53" r="1.5" fill="white" /> {/* Eye shine */}
            
            <ellipse cx="65" cy="55" rx="5" ry="7" fill="#333333" />
            <circle cx="67" cy="53" r="1.5" fill="white" /> {/* Eye shine */}

            {/* Nose */}
            <path d="M48 65 L52 65 L50 68 Z" fill="#FF9999" />

            {/* Mouth */}
            <path d="M45 70 Q50 75 55 70" stroke="#333333" strokeWidth="2" strokeLinecap="round" fill="none" />
            
            {/* Blush */}
            <circle cx="25" cy="65" r="4" fill="#FF9999" opacity="0.4" />
            <circle cx="75" cy="65" r="4" fill="#FF9999" opacity="0.4" />

            {/* Whiskers */}
            <path d="M20 65 L10 62" stroke="#333333" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <path d="M20 70 L10 70" stroke="#333333" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <path d="M80 65 L90 62" stroke="#333333" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <path d="M80 70 L90 70" stroke="#333333" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />

            {/* Paws (peeking over bottom) */}
            <ellipse cx="35" cy="85" rx="9" ry="7" fill="#FFFFFF" stroke="#EEEEEE" strokeWidth="1" />
            <ellipse cx="65" cy="85" rx="9" ry="7" fill="#FFFFFF" stroke="#EEEEEE" strokeWidth="1" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}