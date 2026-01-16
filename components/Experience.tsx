
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string;
  tech: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: "BlackLine Inc",
    role: "Senior Product Manager",
    period: "Aug 2022 - Apr 2025",
    description: "Owned end-to-end feature development for analytics and AI platforms. Led the launch of Matching & Reconciliations Dashboards (20% retention increase) and introduced AI-powered Journal Analyzer for operational efficiency.",
    tech: ["Snowflake", "PostgreSQL", "Kafka", "dbt", "GCP", "Airflow"]
  },
  {
    company: "GE Healthcare",
    role: "Senior Product Manager",
    period: "Jun 2019 - Aug 2022",
    description: "Defined vision for Edison AI onboarding platform, reducing integration time by 30%. Managed AI Workbench for model development and partnered with clinicians to enhance enterprise imaging workflows.",
    tech: ["BigQuery", "Kubernetes", "Python", "ML Pipelines", "FHIR/DICOM"]
  },
  {
    company: "Symphony AI Retail",
    role: "Technical Product Manager",
    period: "Mar 2017 - Jan 2019",
    description: "Led the Retail Intelligence Suite roadmap. Standardized data ingestion, reducing client onboarding from 90 days to under 10 days via API-accessible data models and self-service automation.",
    tech: ["Informatica", "Snowflake", "Fivetran", "Power BI", "REST APIs"]
  },
  {
    company: "Symphony Advanced Media",
    role: "Senior Technical Product Manager",
    period: "Feb 2013 - Mar 2017",
    description: "Managed cross-functional teams for SaaS analytical products in cross-media measurement. Launched MiMobile App feature, increasing user engagement by 18% and data accuracy by 22%.",
    tech: ["AWS Redshift", "Python", "Spark", "ElasticSearch", "Tableau"]
  },
  {
    company: "eBay Inc",
    role: "Software Engineer",
    period: "Jun 2007 - Oct 2012",
    description: "Led projects as part of the Analytics Platform and Delivery (APD) group. Maintained high project deliverability standards and core development for eBay's internal data systems.",
    tech: ["Analytics Platforms", "Java", "SQL", "Scalable Systems"]
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 md:py-40 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <span className="text-indigo-600 font-semibold tracking-[0.3em] text-xs uppercase block mb-4">
            Track Record
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-bold text-slate-900 mb-6">
            Key <span className="text-indigo-900 italic">Initiatives</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl font-light">
            A decade of delivering high-impact B2B SaaS solutions, specializing in the intersection of data platforms and AI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company + exp.period}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -12 }}
              className="group relative bg-white p-8 md:p-10 rounded-[2rem] border border-slate-100 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(79,70,229,0.15)] hover:border-indigo-100"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-4 bg-indigo-50 rounded-2xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <Briefcase size={24} />
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                  <Calendar size={14} />
                  {exp.period}
                </div>
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-1">
                {exp.company}
              </h3>
              <p className="text-indigo-600 font-semibold text-sm mb-6 uppercase tracking-wider">
                {exp.role}
              </p>
              
              <p className="text-slate-600 leading-relaxed mb-8 font-light line-clamp-4 group-hover:line-clamp-none transition-all duration-500">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {exp.tech.map(t => (
                  <span key={t} className="px-3 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-tighter rounded-md border border-slate-100">
                    {t}
                  </span>
                ))}
              </div>

              <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white">
                  <ChevronRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-slate-100/50 to-transparent -z-10"></div>
    </section>
  );
};

export default Experience;
