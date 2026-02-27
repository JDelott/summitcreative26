import React, { useEffect, useRef } from 'react';
import Button from './Button';
import { motion, useAnimation } from 'framer-motion';
import { Calendar } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, author }) => (
  <motion.div
    className="bg-gradient-to-br from-gray-800 to-gray-900 p-4 xs:p-6 sm:p-8 md:p-10 lg:p-12 xl:p-14 rounded-3xl shadow-2xl border border-green-800 backdrop-filter backdrop-blur-sm transform hover:scale-105 transition-all duration-300 flex-shrink-0 w-full xs:w-80 sm:w-96 md:w-[420px] lg:w-[480px] xl:w-[540px] mx-2 xs:mx-3 sm:mx-4 md:mx-5 lg:mx-6 xl:mx-8 my-4 xl:my-6"
    whileHover={{ y: -10 }}
  >
    <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl mb-4 xs:mb-5 sm:mb-6 md:mb-7 lg:mb-8 xl:mb-10 text-gray-300 italic">&ldquo;{quote}&rdquo;</p>
    <p className="font-bold text-green-400 text-right text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl">{author}</p>
  </motion.div>
);

const Testimonials: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();

  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const testimonials = [
    {
      quote: "Evergreen Consulting has transformed my financial outlook. Their sustainable approach aligns perfectly with my values!",
      author: "Emily S., Eco-conscious Investor"
    },
    {
      quote: "The holistic financial strategies provided by Evergreen have given me peace of mind and a clear path to a sustainable future.",
      author: "Mark D., Small Business Owner"
    },
    {
      quote: "As a professional committed to sustainability, Evergreen's expertise in ethical investing has been invaluable to my portfolio.",
      author: "Sarah L., Environmental Scientist"
    }
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      const scrollWidth = carousel.scrollWidth;
      const viewportWidth = carousel.offsetWidth;

      const scroll = async () => {
        await controls.start({
          x: [0, -(scrollWidth - viewportWidth)],
          transition: {
            x: {
              repeat: Infinity,
              repeatType: "reverse",
              duration: 80,
              ease: "linear",
            },
          },
        });
      };

      scroll();
    }
  }, [controls]);

  return (
    <section className="py-12 xs:py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/images/nature-pattern.svg')] opacity-20"></div>
      <motion.div 
        className="absolute inset-0 bg-[url('/images/nature-pattern.svg')] opacity-20"
        animate={{ 
          backgroundPosition: ['0% 0%', '100% 100%'],
          opacity: [0.2, 0.3, 0.2]
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity,
          repeatType: "reverse"
        }}
      ></motion.div>
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(to right, #ffffff0D 1px, transparent 1px), linear-gradient(to bottom, #ffffff0D 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }}
      ></div>
      <div className="container mx-auto px-4 xs:px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring", damping: 10 }}
          className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-8 xs:mb-10 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-24 text-left text-transparent bg-clip-text bg-gradient-to-r text-white leading-tight py-2 xs:py-3 sm:py-4"
        >
          What Our Clients Say
        </motion.h2>
        <div className="mb-12 xs:mb-14 sm:mb-16 md:mb-20 lg:mb-24 xl:mb-28">
          <motion.div 
            ref={carouselRef}
            className="flex"
            animate={controls}
          >
            {testimonials.concat(testimonials).map((testimonial, index) => (
              <TestimonialCard key={index} quote={testimonial.quote} author={testimonial.author} />
            ))}
          </motion.div>
        </div>
        <div className="text-left mt-8 xs:mt-10 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-24">
          <Button
            variant="secondary"
            size="large"
            onClick={handleScrollToContact}
            className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl px-6 xs:px-8 sm:px-10 md:px-12 lg:px-14 xl:px-16 py-3 xs:py-4 sm:py-5 md:py-6 lg:py-7 xl:py-8 rounded-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white transform transition-all duration-300 hover:scale-105"
          >
            <Calendar className="inline-block mr-2 xs:mr-3 sm:mr-4 w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 xl:w-10 xl:h-10" />
            Schedule Your Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
