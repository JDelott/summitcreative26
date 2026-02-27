import React, { useEffect, useRef } from 'react';
import { Lightbulb, Users, Target } from 'lucide-react';
import Button from './Button';
import { motion, useInView, useAnimation, Variants } from 'framer-motion';
import Image from 'next/image';

interface ReasonData {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ReasonCard: React.FC<ReasonData> = ({ title, description, icon }) => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  const cardVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      } 
    }
  };

  const iconVariants: Variants = {
    hidden: { rotate: -180, opacity: 0 },
    visible: { 
      rotate: 0, 
      opacity: 1, 
      transition: { 
        delay: 0.3,
        duration: 0.6,
        ease: "easeOut"
      } 
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={cardVariants}
      className="flex items-center space-x-4 sm:space-x-6 bg-gradient-to-br from-gray-800 to-gray-900 p-4 sm:p-6 rounded-lg shadow-xl border-l-4 border-blue-600"
    >
      <motion.div 
        className="flex-shrink-0"
        variants={iconVariants}
      >
        {React.cloneElement(icon as React.ReactElement, { 
          className: "text-blue-400 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" 
        })}
      </motion.div>
      <div>
        <h3 className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 mb-1 sm:mb-2">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-gray-300">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

const WhyChooseUs = () => {
  const reasons: ReasonData[] = [
    {
      id: 1,
      title: 'Innovative Technology',
      description: 'We leverage the latest in AR tech to deliver seamless, captivating experiences that give you a competitive edge.',
      icon: <Lightbulb />,
    },
    {
      id: 2,
      title: 'Experienced Team',
      description: 'Our passionate team is dedicated to delivering results that exceed expectations and drive business success.',
      icon: <Users />,
    },
    {
      id: 3,
      title: 'Client-Centric Approach',
      description: 'We work closely with you to understand your goals, ensuring each project reflects your unique vision and maximizes conversion potential.',
      icon: <Target />,
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.3
      }
    }
  };

  return (
    <section className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-200 min-h-screen flex items-center relative overflow-hidden w-full pt-16 sm:pt-20 md:pt-24 lg:pt-28">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/xr-pattern.svg"
          alt="XR pattern background"
          fill
          sizes="100vw"
          style={{
            objectFit: 'cover',
            filter: 'brightness(0.4) sepia(0.2)',
            transform: 'scale(1.1)',
          }}
          quality={100}
          priority
          className="opacity-40"
        />
      </div>
      <div className="absolute inset-0 bg-[url('/images/xr-pattern.svg')] opacity-10"></div>
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(to right, #ffffff0D 1px, transparent 1px), linear-gradient(to bottom, #ffffff0D 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }}
      ></div>
      <div className="container mx-auto z-10 px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 sm:mb-12 md:mb-16 text-left text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600"
        >
          Why Choose Us?
        </motion.h2>
        <motion.div 
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {reasons.map((reason) => (
            <ReasonCard key={reason.id} {...reason} />
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          className="mt-20 text-left"
        >
          <Button 
            variant="primary" 
            size="large" 
            className="text-xl py-4 px-12 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            onClick={() => {
              const contactSection = document.getElementById("contact");
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            Start Your XR Journey
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
