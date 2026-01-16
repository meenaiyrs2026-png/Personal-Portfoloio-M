
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import BackgroundEffect from './components/BackgroundEffect';

const App: React.FC = () => {
  return (
    <main className="relative min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden scroll-smooth">
      {/* Background Image Layer */}
      <div 
        className="fixed inset-0 z-0 opacity-[0.03] mix-blend-multiply pointer-events-none"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <BackgroundEffect />
      <Navbar />
      
      <div className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Credentials />
        <Contact />
      </div>

      <footer className="relative z-10 py-16 px-8 md:px-24 border-t border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900">Meenakshi Singh</h3>
            <p className="text-slate-500 mt-2">AI Product Leadership • Enterprise Innovation</p>
          </div>
          <p className="text-slate-400 text-sm tracking-widest uppercase">
            &copy; 2024 • Built with Precision
          </p>
        </div>
      </footer>
    </main>
  );
};

export default App;
