import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { motion } from 'framer-motion';
import Link from 'next/link';

const Navbar = () => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setHasScrolled(currentScrollY > 32);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleBookingClick = (e) => {
    e.preventDefault();
    const bookingSection = document.getElementById("contact");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const NavLink = ({ title, href }) => {
    const handleClick = (e) => {
      e.preventDefault();
      setIsOpen(false);
      const section = document.getElementById(href.slice(1));
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    };

    return (
      <motion.a
        href={href}
        onClick={handleClick}
        className="text-gray-300 transition-colors duration-300 hover:text-blue-400 px-2 sm:px-4 py-2 font-sans text-sm sm:text-base"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {title}
      </motion.a>
    );
  };

  NavLink.propTypes = {
    title: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
  };

  const navItems = [
    
    { name: 'What We Offer', href: '#offer' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Showcase', href: '#showcase-project' },
    { name: 'Team', href: '#team' },
   
  ];

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500
        ${hasScrolled ? "bg-gradient-to-r from-gray-900/70 via-gray-800/70 to-gray-900/70 backdrop-blur-sm" : "bg-transparent"}
        ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:justify-start md:space-x-4 lg:space-x-10">
          <div className="flex justify-start lg:w-0 lg:flex-1">
            <Link href="/" className="text-white font-bold text-lg sm:text-xl font-sans">
              Summit Creative
            </Link>
          </div>
          <div className="-mr-2 -my-2 md:hidden">
            <button
              type="button"
              className="bg-blue-600 rounded-md p-2 inline-flex items-center justify-center text-gray-100 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              onClick={() => setIsOpen(!isOpen)}
            >
              <span className="sr-only">Open menu</span>
              {/* Menu icon */}
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
          <nav className="hidden md:flex space-x-4 lg:space-x-10">
            {navItems.map((item, index) => (
              <NavLink key={index} title={item.name} href={item.href} />
            ))}
          </nav>
          <div className="hidden md:flex items-center justify-end md:flex-1 lg:w-0">
            <motion.a
              href="#contact"
              onClick={handleBookingClick}
              className="ml-4 sm:ml-8 whitespace-nowrap inline-flex items-center justify-center px-3 sm:px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm sm:text-base font-medium text-white bg-blue-600 hover:bg-blue-700 transform transition-all duration-300 hover:scale-105"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Contact Us Now!
            </motion.a>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`absolute top-0 inset-x-0 p-2 transition transform origin-top-right md:hidden ${isOpen ? 'block' : 'hidden'}`}
      >
        <div className="rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 bg-gradient-to-br from-gray-800 to-gray-900 divide-y-2 divide-gray-700">
          <div className="pt-5 pb-6 px-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-white font-bold text-lg sm:text-xl font-sans">Summit Creative</span>
              </div>
              <div className="-mr-2">
                <button
                  type="button"
                  className="bg-blue-600 rounded-md p-2 inline-flex items-center justify-center text-gray-100 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="sr-only">Close menu</span>
                  {/* Close icon */}
                  <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="mt-6">
              <nav className="grid gap-y-8">
                {navItems.map((item, index) => (
                  <NavLink key={index} title={item.name} href={item.href} />
                ))}
                <motion.a
                  href="#contact"
                  onClick={handleBookingClick}
                  className="text-gray-300 font-medium hover:text-blue-400 font-sans"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  Schedule a Demo
                </motion.a>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
