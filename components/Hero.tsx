
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] },
    },
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative h-screen w-full flex flex-col justify-end md:justify-center items-start px-8 md:px-24 pb-24 md:pb-0 z-10">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl"
      >
        {/* Name Header */}
        <motion.div variants={itemVariants} className="mb-4">
          <span className="text-indigo-600 font-semibold tracking-[0.3em] text-xs uppercase">
            AI Product Leader
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-display text-7xl md:text-9xl font-bold tracking-tight text-slate-900 leading-[0.85]"
        >
          Meenakshi <br className="hidden md:block" />
          <span className="text-indigo-900">Singh</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="mt-12 text-lg md:text-2xl text-slate-600 font-light max-w-3xl leading-relaxed"
        >
          AI Product Manager | Driving Enterprise-Scale AI Innovation | 
          <span className="text-slate-900 font-normal"> Data Platforms</span>, 
          <span className="text-slate-900 font-normal"> GenAI</span>, and 
          <span className="text-slate-900 font-normal"> Responsible AI</span>
        </motion.p>

        {/* CTA Button */}
        <motion.div variants={itemVariants} className="mt-12">
          <motion.button
            onClick={scrollToAbout}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex items-center gap-3 px-8 py-4 bg-slate-900 text-white font-bold rounded-full transition-all duration-300 hover:bg-indigo-700 shadow-[0_10px_30px_rgba(15,23,42,0.15)] hover:shadow-[0_15px_35px_rgba(79,70,229,0.3)]"
          >
            Learn More
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white text-slate-900 group-hover:bg-white group-hover:text-indigo-700 transition-colors duration-300">
              <ChevronRight size={16} />
            </div>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Decorative side element */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute right-0 bottom-0 p-12 hidden lg:block"
      >
        <div className="flex flex-col items-end space-y-4">
          <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-indigo-500/50"></div>
          <span className="rotate-90 origin-right text-[10px] tracking-[0.4em] uppercase text-slate-400 font-bold translate-y-24">
            EST. 2024 PORTFOLIO
          </span>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
