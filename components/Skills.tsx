
import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Customer Centricity",
    skills: [
      "User Research & Discovery",
      "Customer Journey Mapping",
      "User Experience (UX)",
      "Tracking Customer Engagement",
      "User Feedback Synthesis"
    ]
  },
  {
    title: "Business Value",
    skills: [
      "Market Research",
      "Competitor Analysis",
      "Strategic Roadmaps",
      "Business Goal Alignment",
      "Leadership & Communication"
    ]
  },
  {
    title: "Product Development",
    skills: [
      "Technical & Analytical Depth",
      "Agile Methodologies",
      "Cross-functional Collaboration",
      "Initiative Prioritization",
      "Stakeholder Management",
      "Strategy Execution"
    ]
  }
];

const toolsCategories = [
  {
    title: "AI/ML Expertise",
    skills: [
      "Model integration",
      "MLOps",
      "NLP",
      "Ethical AI in Healthcare"
    ]
  },
  {
    title: "Database/BI",
    skills: [
      "Python & SQL",
      "Delta Lake",
      "APIs & SDKs",
      "AWS, Azure, GCP",
      "Power BI & Tableau",
      "Snowflake",
      "Sisense & Knowi"
    ]
  },
  {
    title: "Security & Compliance",
    skills: [
      "HIPAA Compliance",
      "GDPR",
      "SOC2"
    ]
  }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative py-24 md:py-40 px-8 md:px-24 bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Core Competencies Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <span className="text-indigo-600 font-semibold tracking-[0.3em] text-xs uppercase block mb-2">
            Professional Strengths
          </span>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-slate-900">Core Competencies</h2>
          <div className="h-1.5 w-24 bg-indigo-600 mt-8 rounded-full"></div>
        </motion.div>

        <div className="space-y-0 mb-32">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group border-t border-slate-100 py-12 md:py-16 first:border-t-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="text-indigo-200 font-display text-4xl md:text-5xl font-black group-hover:text-indigo-600 transition-colors duration-500">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-slate-900 group-hover:translate-x-2 transition-transform duration-500">
                      {category.title}
                    </h3>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap gap-x-6 gap-y-4">
                    {category.skills.map((skill) => (
                      <div key={skill} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 opacity-40"></div>
                        <span className="text-lg md:text-xl text-slate-600 font-light hover:text-slate-900 transition-colors">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-slate-100 w-full"></div>
        </div>

        {/* Tools & Tech Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <span className="text-indigo-600 font-semibold tracking-[0.3em] text-xs uppercase block mb-2">
            Technical Stack
          </span>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-slate-900">Tools & Technologies</h2>
          <div className="h-1.5 w-24 bg-indigo-600 mt-8 rounded-full"></div>
        </motion.div>

        <div className="space-y-0">
          {toolsCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group border-t border-slate-100 py-12 md:py-16 first:border-t-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="text-slate-200 font-display text-4xl md:text-5xl font-black group-hover:text-indigo-600 transition-colors duration-500">
                      {(index + skillCategories.length + 1).toString().padStart(2, '0')}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-slate-900 group-hover:translate-x-2 transition-transform duration-500">
                      {category.title}
                    </h3>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap gap-x-6 gap-y-4">
                    {category.skills.map((skill) => (
                      <div key={skill} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400 group-hover:bg-indigo-600 transition-colors duration-500"></div>
                        <span className="text-lg md:text-xl text-slate-600 font-light hover:text-slate-900 transition-colors">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-slate-100 w-full"></div>
        </div>

      </div>

      {/* Background visual element */}
      <div className="absolute right-0 top-1/4 -z-10 opacity-[0.02] pointer-events-none select-none overflow-hidden">
        <span className="text-[20rem] font-display font-bold text-indigo-900 leading-none block translate-x-1/4">
          Capabilities
        </span>
      </div>
    </section>
  );
};

export default Skills;
