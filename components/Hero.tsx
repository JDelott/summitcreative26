import { motion } from 'framer-motion';
import Button from './Button';
import Image from 'next/image';

const Hero = () => {
  const scrollToWhatWeOffer = () => {
    const whatWeOfferSection = document.getElementById("offer");
    if (whatWeOfferSection) {
      whatWeOfferSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-200 min-h-screen flex items-center relative overflow-hidden w-full pt-16 sm:pt-20 md:pt-24 lg:pt-28"
    >
      <div className="absolute inset-0 z-0">
        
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
        <div className="flex flex-col items-center text-center">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 text-white font-sans"
          >
            Welcome to Summit Creative!
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 text-gray-300 font-sans max-w-3xl"
          >
            For brands bold enough to lead, Summit Creative is your partner in crafting XR experiences that convert. We're the client-centric agency where daring visions meet immersive realities, helping you stand out and stay ahead.
          </motion.p>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 text-blue-400 font-sans font-bold"
          >
            Augment your expectations and transform your audience engagement with the Summit Creative drip!
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              variant="primary" 
              size="large" 
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-sans rounded-lg py-4 px-8 transform transition-all duration-300 hover:scale-105"
              onClick={scrollToWhatWeOffer}
            >
              Explore Our Services
            </Button>
            <Button
              variant="secondary"
              size="large"
              className="w-full sm:w-auto bg-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-700 text-white font-sans rounded-lg py-4 px-8 transform transition-all duration-300 hover:scale-105 border-2 border-blue-400"
              onClick={() => {
                const contactSection = document.getElementById("contact");
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              Schedule a Demo
            </Button>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
