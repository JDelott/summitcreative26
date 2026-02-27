

import React, { useEffect, useRef } from 'react';
import Button from './Button';
import { Mail } from 'lucide-react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { FaInstagram, FaXTwitter, FaLinkedin } from 'react-icons/fa6';

const ContactForm = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  return (
    <section id="contact" className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-16 sm:py-24 md:py-32 lg:py-40 relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 to-black opacity-90"></div>
      <div className="absolute inset-0 bg-[url('/images/nature-pattern.svg')] opacity-10"></div>
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(to right, #ffffff0D 1px, transparent 1px), linear-gradient(to bottom, #ffffff0D 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }}
      ></div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.h2
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, type: "spring", damping: 10 } }
          }}
          className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 leading-tight py-2 xs:py-3 sm:py-4"
        >
          Contact Us
        </motion.h2>
        <motion.p 
          className="text-center mb-8 text-xl sm:text-2xl font-bold text-gray-300"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }
          }}
        >
          Join the AR revolution with Summit Creative and let our expertise take your brand to new heights!
        </motion.p>
        <motion.form 
          className="max-w-2xl mx-auto bg-gray-900 bg-opacity-80 p-8 rounded-2xl shadow-2xl border border-blue-800 backdrop-filter backdrop-blur-sm"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.4 } }
          }}
        >
          <div className="mb-6">
            <label htmlFor="name" className="block text-xl font-bold mb-2 text-gray-300">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="w-full px-4 py-3 text-gray-200 bg-gray-800 border-2 border-blue-700 rounded-lg focus:outline-none focus:border-blue-600"
              required
              placeholder="Enter your name"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="email" className="block text-xl font-bold mb-2 text-gray-300">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full px-4 py-3 text-gray-200 bg-gray-800 border-2 border-blue-700 rounded-lg focus:outline-none focus:border-blue-600"
              required
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-xl font-bold mb-2 text-gray-300">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full px-4 py-3 text-gray-200 bg-gray-800 border-2 border-blue-700 rounded-lg focus:outline-none focus:border-blue-600"
              required
              placeholder="Tell us about your AR project"
            ></textarea>
          </div>
          <Button 
            variant="primary" 
            size="large" 
            type="submit" 
            className="w-full text-2xl py-4 uppercase font-bold bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-600 hover:to-blue-500 text-white transform transition-all duration-300 hover:scale-105"
          >
            Start Your AR Journey
          </Button>
        </motion.form>
        <motion.div 
          className="mt-12 flex flex-wrap justify-center space-x-8"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.6 } }
          }}
        >
          <div className="flex items-center text-gray-300 mb-4 sm:mb-0">
            <Mail className="w-6 h-6 mr-2 text-blue-600" />
            <span className="font-bold">Email: info@summitcreative.com</span>
          </div>
        </motion.div>
        <motion.div 
          className="mt-8 flex justify-center space-x-6"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.8 } }
          }}
        >
          <a href="#" className="text-white hover:text-blue-500 transition-colors duration-300">
            <FaInstagram className="w-8 h-8" />
          </a>
          <a href="#" className="text-white hover:text-blue-500 transition-colors duration-300">
            <FaXTwitter className="w-8 h-8" />
          </a>
          <a href="#" className="text-white hover:text-blue-500 transition-colors duration-300">
            <FaLinkedin className="w-8 h-8" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;
