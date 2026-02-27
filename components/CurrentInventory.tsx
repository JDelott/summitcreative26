import React, { useEffect, useRef } from 'react';
import { Dumbbell, Heart, Users, Clock, Zap, Apple } from 'lucide-react';
import Button from './Button';
import { motion, useInView, useAnimation } from 'framer-motion';
import Image from 'next/image';

interface ServiceData {
  id: number;
  name: string;
  description: string;
  price: number;
  icon: React.ReactNode;
  features: string[];
}

const ServiceCard: React.FC<ServiceData> = ({ name, description, price, icon, features }) => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
      }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="bg-gray-800 bg-opacity-70 rounded-2xl shadow-2xl overflow-hidden border border-blue-700 backdrop-filter backdrop-blur-sm"
    >
      <div className="w-full h-48 flex items-center justify-center bg-gradient-to-r from-gray-900 to-blue-900">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.5 }}
        >
          {icon}
        </motion.div>
      </div>
      <div className="p-6 sm:p-8">
        <motion.h3
          variants={{
            hidden: { opacity: 0, x: -20 },
            visible: { opacity: 1, x: 0, transition: { delay: 0.2, duration: 0.5 } }
          }}
          className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400 mb-3 sm:mb-4"
        >
          {name}
        </motion.h3>
        <motion.p
          variants={{
            hidden: { opacity: 0, x: -20 },
            visible: { opacity: 1, x: 0, transition: { delay: 0.3, duration: 0.5 } }
          }}
          className="text-gray-200 text-lg sm:text-xl mb-4 sm:mb-6"
        >
          {description}
        </motion.p>
        <motion.p
          variants={{
            hidden: { opacity: 0, x: -20 },
            visible: { opacity: 1, x: 0, transition: { delay: 0.4, duration: 0.5 } }
          }}
          className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400 mb-4 sm:mb-6"
        >
          ${price}/month
        </motion.p>
        <ul className="text-gray-300 mb-6 sm:mb-8 space-y-2 sm:space-y-3">
          {features.map((feature, index) => (
            <motion.li
              key={index}
              className="flex items-center"
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0, transition: { delay: 0.5 + index * 0.1, duration: 0.5 } }
              }}
            >
              <Zap size={20} className="text-blue-400 mr-3" />
              <span className="text-base sm:text-lg">{feature}</span>
            </motion.li>
          ))}
        </ul>
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { delay: 0.8, duration: 0.5 } }
            }}
          >
            <Button variant="primary" size="large" onClick={() => {}} className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-base sm:text-lg text-white font-semibold">
              Learn More
            </Button>
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { delay: 0.9, duration: 0.5 } }
            }}
          >
            <Button variant="secondary" size="large" onClick={() => {}} className="w-full bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-800 hover:to-gray-700 text-base sm:text-lg text-white font-semibold">
              Book a Session
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const Services: React.FC = () => {
  const services: ServiceData[] = [
    { 
      id: 1, 
      name: 'Personal Training', 
      description: 'One-on-one customized fitness plans', 
      price: 200, 
      icon: <Dumbbell size={64} className="text-blue-400" />,
      features: ['Personalized workout routines', 'Nutrition guidance', 'Progress tracking']
    },
    { 
      id: 2, 
      name: 'Group Fitness Classes', 
      description: 'High-energy group workouts', 
      price: 100, 
      icon: <Users size={64} className="text-blue-400" />,
      features: ['Variety of class types', 'Motivating group environment', 'Flexible scheduling']
    },
    { 
      id: 3, 
      name: 'Nutrition Coaching', 
      description: 'Expert dietary advice and meal planning', 
      price: 150, 
      icon: <Apple size={64} className="text-blue-400" />,
      features: ['Customized meal plans', 'Nutritional education', 'Ongoing support']
    },
    { 
      id: 4, 
      name: 'Online Training', 
      description: 'Remote coaching and workouts', 
      price: 120, 
      icon: <Clock size={64} className="text-blue-400" />,
      features: ['Flexible scheduling', 'Video workout library', '24/7 coach access']
    },
  ];

  const handleInquireClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="services"
      className="bg-gradient-to-r from-gray-900 via-gray-800 to-blue-900 text-gray-100 min-h-screen flex items-center relative overflow-hidden w-full py-12 sm:py-16 lg:py-20"
    >
      
      <div className="container mx-auto z-10 px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-8 sm:mb-12 lg:mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400"
        >
          Transform Your Body with Our Expert Services
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {services.map((service, index) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
        <motion.div
          className="text-center mt-12 sm:mt-16 lg:mt-20"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Button 
            variant="primary" 
            size="large" 
            onClick={handleInquireClick}
            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-base sm:text-lg md:text-xl text-white font-semibold px-8 sm:px-12 py-3 sm:py-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
          >
            Get Started Today
          </Button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Services;
