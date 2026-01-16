
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin } from 'lucide-react';

const Credentials: React.FC = () => {
  return (
    <section id="credentials" className="relative py-24 md:py-40 px-8 md:px-24 bg-slate-50/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-12">
            <span className="text-indigo-600 font-semibold tracking-[0.3em] text-xs uppercase block mb-4">
              Academic Background
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">
              Education
            </h2>
          </div>

          <div className="space-y-12">
            <div className="relative pl-10 border-l border-slate-200">
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-indigo-600"></div>
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-2">
                <GraduationCap size={16} />
                2019 — 2021
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900">Master’s in Business Administration & Management</h3>
              <p className="text-slate-600 text-lg mt-1">Santa Clara University</p>
              <div className="flex items-center gap-1 text-slate-400 text-sm mt-2">
                <MapPin size={14} />
                Santa Clara, CA
              </div>
            </div>

            <div className="relative pl-10 border-l border-slate-200">
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-indigo-600"></div>
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-2">
                <GraduationCap size={16} />
                2004 — 2006
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900">Master’s in Computer & Information Science</h3>
              <p className="text-slate-600 text-lg mt-1">Cleveland State University</p>
              <div className="flex items-center gap-1 text-slate-400 text-sm mt-2">
                <MapPin size={14} />
                Cleveland, OH
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-12">
            <span className="text-indigo-600 font-semibold tracking-[0.3em] text-xs uppercase block mb-4">
              Continuous Learning
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">
              Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-start gap-6 group hover:border-indigo-200 hover:shadow-md transition-all">
              <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <Award size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">AI Product Management</h3>
                <p className="text-slate-600 mt-1">Coursera</p>
                <span className="inline-block mt-3 px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-bold uppercase rounded">Issued 2022</span>
              </div>
            </div>

            <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-start gap-6 group hover:border-indigo-200 hover:shadow-md transition-all">
              <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <Award size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Certified Scrum Product Owner (CSPO)</h3>
                <p className="text-slate-600 mt-1">Scrum Alliance</p>
                <span className="inline-block mt-3 px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-bold uppercase rounded">Issued 2018</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Credentials;
