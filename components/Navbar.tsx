
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#credentials' },
  { name: 'Contact', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'py-4 bg-white/70 backdrop-blur-lg border-b border-slate-200 shadow-sm' : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-24 flex justify-between items-center">
        <motion.a 
          href="#home" 
          onClick={(e) => handleClick(e, '#home')}
          className="font-display text-2xl font-bold text-slate-900 tracking-tight"
        >
          MS<span className="text-indigo-600">.</span>
        </motion.a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-indigo-600 transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="md:hidden w-6 h-6 flex flex-col justify-between items-end">
           <div className="w-6 h-[2px] bg-slate-900"></div>
           <div className="w-4 h-[2px] bg-slate-900"></div>
           <div className="w-6 h-[2px] bg-slate-900"></div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
