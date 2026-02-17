import React from 'react';
import { motion, Variants } from 'framer-motion';

export const HeroBanner: React.FC = () => {
  const titleVariants: Variants = {
    hover: {
      scale: 1.2,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  return (
    <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-red to-primary-blue opacity-90" />
      
      {/* Decorative Particles (Simulated with CSS) */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              scale: Math.random() * 0.5 + 0.5,
              opacity: Math.random() * 0.5 + 0.2
            }}
            animate={{
              y: [null, Math.random() * -100],
              opacity: [null, 0]
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              width: Math.random() * 10 + 4 + "px",
              height: Math.random() * 10 + 4 + "px",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative h-full container mx-auto px-4 flex flex-col items-center justify-center text-white z-10">
        <motion.div 
          className="cursor-default"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <motion.h1 
            className="text-4xl md:text-6xl font-bold drop-shadow-lg tracking-wider flex space-x-2"
            initial="rest"
            whileHover="hover"
            animate="rest"
          >
            <motion.span variants={titleVariants} className="inline-block origin-bottom">世</motion.span>
            <motion.span variants={titleVariants} className="inline-block origin-bottom">弥</motion.span>
            <motion.span variants={titleVariants} className="inline-block origin-bottom">Yoya</motion.span>
          </motion.h1>
        </motion.div>
        
        <motion.div 
          className="flex items-center space-x-4 text-lg md:text-xl font-light opacity-90 mt-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <span>✦</span>
          <span>天才饿魔闪亮登场</span>
          <span>✦</span>
        </motion.div>
      </div>
      
      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent" />
    </div>
  );
};
