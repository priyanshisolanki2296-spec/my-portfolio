import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ name, role }) => {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6 max-w-3xl"
      >
        <div className="inline-block px-4 py-1.5 bg-[#f5f5f5] text-[#737373] text-xs font-bold uppercase tracking-widest rounded-full mb-4">
          Available for new opportunities
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#1a1a1a] leading-tight">
          I'm <span className="text-[#737373]">{name || 'Priyanshi Solanki'}</span>, a <br />
          <span className="relative">
            {role || 'Full Stack Developer'}
            <span className="absolute bottom-2 left-0 w-full h-3 bg-[#e5e5e5] -z-10 opacity-50"></span>
          </span>
        </h1>
        <p className="text-xl text-[#525252] font-light max-w-xl mx-auto leading-relaxed">
          Building clean, modern, and performant web applications with a focus on user experience and minimalist design.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <a 
            href="#projects" 
            className="px-8 py-4 bg-[#1a1a1a] text-white rounded-xl font-medium hover:bg-black transition-all shadow-lg shadow-black/5"
          >
            View Projects
          </a>
          <a 
            href="#contact" 
            className="px-8 py-4 border border-[#e5e5e5] text-[#1a1a1a] rounded-xl font-medium hover:bg-[#f5f5f5] transition-all"
          >
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
