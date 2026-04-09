import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, UserCheck } from 'lucide-react';

const About = () => {
  const strengths = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#1a1a1a]" />,
      title: "Clean Code",
      description: "Writing maintainable, readable, and scalable code following industry best practices."
    },
    {
      icon: <Zap className="w-6 h-6 text-[#1a1a1a]" />,
      title: "Performance",
      description: "Optimizing every byte to ensure lightning-fast load times and smooth interactions."
    },
    {
      icon: <UserCheck className="w-6 h-6 text-[#1a1a1a]" />,
      title: "Accessibility",
      description: "Building inclusive web experiences that work for everyone, regardless of ability."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">About Me</h2>
            <p className="text-xl text-[#525252] leading-relaxed">
              I'm a developer who believes that the best software is invisible. 
              It should just work, feel natural, and solve problems without getting in the way.
            </p>
          </div>
          <div className="space-y-6 text-[#737373] leading-relaxed">
            <p>
              With over 4 years of experience in the digital space, I've worked with startups and established brands 
              to build products that make an impact. My approach is rooted in minimalism and functional design.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new design trends, contributing to open-source projects, 
              or enjoying a quiet afternoon with a good book and a cup of coffee.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {strengths.map((strength, idx) => (
            <motion.div 
              key={strength.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-white border border-[#e5e5e5] rounded-3xl space-y-4 hover:border-[#1a1a1a] transition-colors"
            >
              <div className="w-12 h-12 bg-[#f5f5f5] rounded-2xl flex items-center justify-center">
                {strength.icon}
              </div>
              <h3 className="text-xl font-bold">{strength.title}</h3>
              <p className="text-[#737373]">{strength.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
