
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-40 px-8 md:px-24 bg-white/30 backdrop-blur-none">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Section Title */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-4"
        >
          <span className="text-indigo-600 font-semibold tracking-[0.3em] text-xs uppercase block mb-4">
            Professional Profile
          </span>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-slate-900">
            About <span className="text-indigo-900 italic">Me</span>
          </h2>
          <div className="h-1 w-20 bg-indigo-600 mt-6 rounded-full"></div>
        </motion.div>

        {/* Bio Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-8 space-y-8"
        >
          <p className="text-xl md:text-2xl text-slate-700 font-light leading-relaxed">
            Product Manager with <span className="text-indigo-600 font-medium">10+ years of experience</span> building and scaling B2B SaaS products for U.S. mid-market and enterprise finance teams.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            <div className="p-6 bg-slate-50/80 border border-slate-100 rounded-2xl shadow-sm">
              <h3 className="text-slate-900 font-bold mb-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                Strategic Ownership
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                Proven ownership of feature development across data platforms, analytics, and AI-powered workflows. Expert at driving outcomes through data-informed decision-making.
              </p>
            </div>
            
            <div className="p-6 bg-slate-50/80 border border-slate-100 rounded-2xl shadow-sm">
              <h3 className="text-slate-900 font-bold mb-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                Global Collaboration
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                Strong track record of collaborating with offshore engineering teams in fast-paced, high-ownership environments to deliver high-impact products.
              </p>
            </div>
          </div>

          <p className="text-lg text-slate-600 font-light leading-relaxed border-l-2 border-indigo-100 pl-6 italic">
            "Driving innovation at the intersection of enterprise complexity and AI simplicity, ensuring scalable solutions that empower finance professionals."
          </p>
        </motion.div>
      </div>

      {/* Background Accent */}
      <div className="absolute top-0 right-0 -translate-y-1/2 w-96 h-96 bg-indigo-100/20 blur-[120px] rounded-full -z-10"></div>
    </section>
  );
};

export default About;
