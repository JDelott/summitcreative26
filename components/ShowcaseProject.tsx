import React, { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation, Variants } from 'framer-motion';
import Button from './Button';

const ShowcaseProject: React.FC = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.2
      }
    }
  };

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      className="bg-gradient-to-br from-gray-900 to-black text-white py-16 sm:py-20 md:py-24"
    >
      <div className="container mx-auto z-10 px-4 sm:px-6 lg:px-8 text-left">
        <motion.h2 
          variants={childVariants}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600"
        >
          Showcase Your Project
        </motion.h2>
        <motion.p 
          variants={childVariants}
          className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 text-gray-300 max-w-3xl"
        >
          Ready to redefine what's possible? Connect with us today to explore how Summit Creative can transform your ideas into powerful AR experiences that convert. Elevate your brand with solutions designed for those bold enough to lead.
        </motion.p>
        <motion.div variants={childVariants}>
          <a href="#contact">
            <Button variant="primary" size="large" className="text-base sm:text-lg px-6 sm:px-8 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white transform transition-all duration-300 hover:scale-105">
              Get Started
            </Button>
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ShowcaseProject;
