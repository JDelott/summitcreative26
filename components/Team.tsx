import React, { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import Image from 'next/image';

const teamMembers = [
  {
    name: 'Ian Harrison',
    role: 'Co-Founder / CIO',
    bio: 'Spent a career studying how humans signal identity through objects, then built the tech to turn those objects into media. Cultural Anthropology (UNT), ethnographic design + game theory applied to UX. 15+ years building and scaling operational teams across managed IT and supply chain, 4x team growth. Web3/metaverse brand strategy at Muenster Vision.',
    image: '/images/ian.png',
  },
  {
    name: 'Mike Goldstein',
    role: 'Co-Founder / CCO',
    bio: "14+ years shaping visual narratives across illustration and design. Leads Summit Creative's creative direction: art, copy, design, and ideation. Every brand activation, campaign visual, and XR concept starts with Mike's creative vision before it ever hits production.",
    image: '/images/mike.png',
  },
  {
    name: 'Lee Goldstein',
    role: 'Co-Founder / CEO',
    bio: "A decade building ad tech businesses and forging brand partnerships from scratch. Runs Summit Creative's commercial engine, turning a zero-revenue prototype into a pipeline of signed deals, strategic partnerships, and global market expansion.",
    image: '/images/lee.png',
  },
];

const Team: React.FC = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  return (
    <section id="team" className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-200 py-16 sm:py-20 md:py-24 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 opacity-10 blur-[100px] rounded-full -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-900 opacity-10 blur-[100px] rounded-full -ml-48 -mb-48"></div>

      <div className="container mx-auto z-10 px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          className="text-left mb-8 sm:mb-12 md:mb-16"
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
          }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
            Meet The Team
          </h2>
          <div className="h-1 w-20 bg-blue-500 rounded-full"></div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12"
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
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="group bg-gray-800/40 backdrop-blur-sm p-5 sm:p-6 md:p-8 rounded-3xl border border-blue-500/20 hover:border-blue-500/40 transition-all duration-500 flex flex-col items-start text-left relative"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
              }}
            >
              <div className="relative w-36 h-36 sm:w-40 sm:h-40 md:w-48 md:h-48 mb-5 sm:mb-6 md:mb-8">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-blue-500 rounded-2xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-blue-500/30 group-hover:border-blue-500/60 transition-colors duration-500 shadow-2xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 192px, 192px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors duration-300">
                {member.name}
              </h3>
              <p className="text-blue-400 font-medium text-sm tracking-widest uppercase mb-6">
                {member.role}
              </p>
              
              <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent mb-6"></div>
              
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
