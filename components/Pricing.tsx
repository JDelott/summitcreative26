import React, { useState } from 'react';
import Button from './Button';
import { Leaf, Zap, Star, Sunrise, TreePine, Calendar, Sprout } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ConsultationPlan = ({ title, description, features, isPopular }) => (
  <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-4 xs:p-6 sm:p-8 md:p-10 rounded-3xl shadow-2xl flex flex-col relative overflow-hidden max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl ml-0">
    <h3 className="text-2xl xs:text-3xl sm:text-4xl font-extrabold mb-2 xs:mb-3 sm:mb-4 md:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">{title}</h3>
    <p className="text-lg xs:text-xl sm:text-2xl font-bold mb-4 xs:mb-5 sm:mb-6 md:mb-8 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">
      {description}
    </p>
    <ul className="mb-6 xs:mb-7 sm:mb-8 md:mb-10 flex-grow">
      {features.map((feature, index) => (
        <li 
          key={index} 
          className="mb-2 xs:mb-3 sm:mb-4 md:mb-5 flex items-center text-gray-300 text-base xs:text-lg sm:text-xl"
        >
          {index === 0 && <Zap className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 mr-2 xs:mr-3 text-green-500 flex-shrink-0" />}
          {index === 1 && <Star className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 mr-2 xs:mr-3 text-green-500 flex-shrink-0" />}
          {index === 2 && <Sunrise className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 mr-2 xs:mr-3 text-green-500 flex-shrink-0" />}
          {index > 2 && <Leaf className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 mr-2 xs:mr-3 text-green-500 flex-shrink-0" />}
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <Button 
      variant="primary" 
      size="large" 
      className="w-full text-lg xs:text-xl sm:text-2xl py-3 xs:py-4 sm:py-5 rounded-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white transform transition-all duration-300 hover:scale-105"
      onClick={() => {}}
    >
      Schedule Consultation
    </Button>
  </div>
);

const ToggleButton = ({ active, onClick, children, icon: Icon }) => (
  <button
    className={`px-4 xs:px-6 sm:px-8 py-2 xs:py-3 sm:py-4 rounded-full flex items-center justify-center transition-all duration-300 text-base xs:text-lg sm:text-xl ${
      active 
        ? 'bg-gradient-to-r from-green-500 to-green-400 text-white shadow-lg transform scale-110' 
        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
    }`}
    onClick={onClick}
  >
    <Icon className={`w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 mr-2 xs:mr-3 ${active ? 'text-white' : 'text-green-400'}`} />
    <span className="font-semibold">{children}</span>
  </button>
);

const ConsultationOptions = () => {
  const [selectedOption, setSelectedOption] = useState(0);

  const options = [
    { 
      title: 'Seed', 
      description: 'Plant the Seeds of Financial Success', 
      features: ['Initial financial assessment', 'Basic goal setting', 'Introduction to sustainable investing', 'Personalized action plan'], 
      isPopular: false,
      icon: Sprout
    },
    { 
      title: 'Sapling', 
      description: 'Nurture Your Growing Wealth', 
      features: ['Comprehensive financial analysis', 'Advanced goal strategizing', 'Sustainable investment planning', 'Tax optimization overview', 'Regular progress check-ins'], 
      isPopular: true,
      icon: TreePine
    },
    { 
      title: 'Evergreen', 
      description: 'Sustain Long-Term Financial Health', 
      features: ['Holistic wealth management', 'Legacy and estate planning', 'Advanced tax strategies', 'Philanthropic planning', 'Quarterly in-depth reviews'], 
      isPopular: false,
      icon: Leaf
    }
  ];

  return (
    <section id="consultation-options" className="py-8 xs:py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 relative">
      <div className="absolute inset-0 bg-[url('/images/nature-pattern.svg')] opacity-10"></div>
      <div className="max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 xs:mb-5 sm:mb-6 md:mb-8 lg:mb-10 text-left text-transparent bg-clip-text bg-gradient-to-r text-white">
          CULTIVATE YOUR FINANCIAL FUTURE
        </h2>
        <p className="text-lg xs:text-xl sm:text-2xl md:text-3xl text-left mb-6 xs:mb-8 sm:mb-10 md:mb-12 lg:mb-14 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-500">
          Choose Your Path to Sustainable Financial Growth
        </p>
        
        <div className="flex flex-col xs:flex-row justify-start space-y-4 xs:space-y-0 xs:space-x-4 sm:space-x-6 mb-8 xs:mb-10 sm:mb-12">
          {options.map((option, index) => (
            <ToggleButton
              key={index}
              active={selectedOption === index}
              onClick={() => setSelectedOption(index)}
              icon={option.icon}
            >
              {option.title}
            </ToggleButton>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedOption}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <ConsultationPlan {...options[selectedOption]} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="text-left mt-8 xs:mt-10 sm:mt-12 md:mt-14 lg:mt-16">
        <Button 
          variant="secondary" 
          size="large" 
          className="text-lg xs:text-xl sm:text-2xl px-6 xs:px-7 sm:px-8 md:px-9 lg:px-10 py-3 xs:py-3.5 sm:py-4 md:py-4.5 lg:py-5 rounded-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white transform transition-all duration-300 hover:scale-105"
          onClick={() => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
              contactSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        >
          <Calendar className="inline-block mr-2 xs:mr-3 w-5 h-5 xs:w-6 xs:h-6" />
          Schedule Your Consultation
        </Button>
      </div>
      <p className="text-left text-gray-300 mt-4 xs:mt-5 sm:mt-6 md:mt-7 lg:mt-8 text-base xs:text-lg sm:text-xl">
        Not sure which option is right for you? Book a <span className="text-green-400 font-bold cursor-pointer hover:underline">free 15-minute discovery call</span> to explore your needs.
      </p>
    </section>
  );
};

export default ConsultationOptions;
