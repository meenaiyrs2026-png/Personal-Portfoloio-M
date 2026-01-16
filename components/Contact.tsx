
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative py-24 md:py-40 px-8 md:px-24 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-indigo-600 font-semibold tracking-[0.3em] text-xs uppercase block mb-4">
            Get in touch
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-bold text-slate-900 mb-8">
            Let's build the <span className="text-indigo-900 italic">future</span>.
          </h2>
          <p className="text-slate-500 text-xl max-w-2xl mx-auto font-light mb-16">
            Currently open to strategic AI product leadership opportunities or speaking engagements on Responsible AI and data platforms.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            <motion.a
              href="mailto:smeenu@gmail.com"
              whileHover={{ y: -5 }}
              className="flex items-center gap-4 group p-6 rounded-3xl border border-slate-100 hover:border-indigo-200 hover:bg-slate-50/50 transition-all w-full md:w-auto justify-center"
            >
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center">
                <Mail size={20} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Me</p>
                <p className="text-lg font-medium text-slate-900">smeenu@gmail.com</p>
              </div>
              <ArrowUpRight size={16} className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/smeenu/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5 }}
              className="flex items-center gap-4 group p-6 rounded-3xl border border-slate-100 hover:border-indigo-200 hover:bg-slate-50/50 transition-all w-full md:w-auto justify-center"
            >
              <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                <Linkedin size={20} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Network</p>
                <p className="text-lg font-medium text-slate-900">LinkedIn Profile</p>
              </div>
              <ArrowUpRight size={16} className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-96 bg-indigo-100/10 blur-[120px] rounded-full -z-10"></div>
    </section>
  );
};

export default Contact;
