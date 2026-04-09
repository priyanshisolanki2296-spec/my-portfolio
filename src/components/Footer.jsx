import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = ({ name }) => {
  return (
    <footer className="py-12 px-6 border-t border-[#e5e5e5] bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-xl font-bold tracking-tighter">{name || 'Portfolio'}</h3>
          <p className="text-sm text-[#a3a3a3]">
            © {new Date().getFullYear()} {name}. All rights reserved.
          </p>
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="text-[#737373] hover:text-[#1a1a1a] transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="text-[#737373] hover:text-[#1a1a1a] transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="text-[#737373] hover:text-[#1a1a1a] transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
        </div>
        
        <div className="flex gap-8 text-sm font-medium text-[#737373]">
          <a href="#home" className="hover:text-[#1a1a1a] transition-colors">Home</a>
          <a href="#about" className="hover:text-[#1a1a1a] transition-colors">About</a>
          <a href="#projects" className="hover:text-[#1a1a1a] transition-colors">Projects</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
