import React from 'react';

const Home = ({ name, role }) => {
  return (
    <section id="home" className="min-h-[80vh] flex flex-col items-center justify-center text-center space-y-6">
      <div className="w-24 h-24 bg-[#1a1a1a] rounded-3xl flex items-center justify-center mb-4">
        <span className="text-white text-4xl font-bold">{name?.charAt(0)}</span>
      </div>
      <h1 className="text-6xl font-bold tracking-tight text-[#1a1a1a]">
        Hi, I'm <span className="text-[#666]">{name || 'Loading...'}</span>
      </h1>
      <p className="text-2xl text-[#737373] font-light max-w-lg">
        A passionate <span className="font-medium text-[#1a1a1a]">{role || 'Web Developer'}</span> focused on building clean and functional web experiences.
      </p>
      <div className="flex gap-4 pt-4">
        <a href="#projects" className="px-8 py-3 bg-[#1a1a1a] text-white rounded-full font-medium hover:bg-black transition-all">
          View My Work
        </a>
        <a href="#contact" className="px-8 py-3 border border-[#e5e5e5] text-[#1a1a1a] rounded-full font-medium hover:bg-[#f5f5f5] transition-all">
          Contact Me
        </a>
      </div>
    </section>
  );
};

export default Home;
