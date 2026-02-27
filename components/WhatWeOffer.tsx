import React, { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { Box, Lightbulb, Palette, Users } from 'lucide-react';
import Image from 'next/image';

const WhatWeOffer: React.FC = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  const offerings = [
    {
      title: 'Custom AR Experiences',
      description: 'Elevate your brand with bespoke AR solutions designed to captivate and convert. From concept to execution, our experiences are crafted to resonate deeply with your audience, ensuring unforgettable interactions.',
      icon: <Box className="w-8 h-8 text-blue-400" />,
    },
    {
      title: 'Educational Tools',
      description: 'Transform traditional learning into dynamic, interactive experiences. Our AR tools empower educators to create lessons that not only engage but also inspire and enhance understanding.',
      icon: <Lightbulb className="w-8 h-8 text-green-400" />,
    },
    {
      title: 'Artistic Collaborations',
      description: 'Collaborate with cutting-edge AR artists to create visual masterpieces that elevate your brand\'s narrative. Our creative touch ensures your projects are not just seen but remembered.',
      icon: <Palette className="w-8 h-8 text-purple-400" />,
    },
    {
      title: 'Workshops & Tutorials',
      description: 'Join a community of innovators! Our workshops and resources equip you with the skills to integrate AR into your strategy, keeping you at the forefront of technological advancement.',
      icon: <Users className="w-8 h-8 text-yellow-400" />,
    },
  ];

  return (
    <section className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-200 py-16 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/xr-pattern.svg"
          alt="XR pattern background"
          fill
          sizes="100vw"
          style={{
            objectFit: 'cover',
            filter: 'brightness(0.3) sepia(0.2)',
            transform: 'scale(1.1)',
          }}
          quality={100}
          priority
          className="opacity-30"
        />
      </div>
      <div className="container mx-auto z-10 px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.h2 
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 sm:mb-12 md:mb-16 text-left text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
          }}
        >
          Elevate Your Reality
        </motion.h2>
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0 },
            visible: { 
              opacity: 1,
              transition: { 
                staggerChildren: 0.2
              }
            }
          }}
        >
          {offerings.map((offering, index) => (
            <motion.div 
              key={index}
              className="bg-gray-800 bg-opacity-50 p-5 sm:p-6 md:p-8 rounded-2xl shadow-2xl border border-blue-500 border-opacity-30 hover:border-opacity-50 transition-all duration-300 transform hover:-translate-y-2"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  transition: { duration: 0.5 }
                }
              }}
            >
              <div className="flex items-center mb-6">
                <div className="bg-gray-700 p-3 rounded-full mr-4">
                  {offering.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-blue-400">{offering.title}</h3>
              </div>
              <p className="text-base sm:text-lg leading-relaxed text-gray-300">{offering.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhatWeOffer;
