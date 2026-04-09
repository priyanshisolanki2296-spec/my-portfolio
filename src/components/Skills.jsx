import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "Next.js", "Tailwind CSS", "JavaScript (ES6+)", "TypeScript", "HTML5/CSS3"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs", "GraphQL"]
    },
    {
      title: "Tools & Others",
      skills: ["Git", "Docker", "Vite", "Figma", "Jest", "CI/CD"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="space-y-12">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">Technical Skills</h2>
          <p className="text-[#737373] max-w-2xl">
            A comprehensive list of technologies and tools I use to bring digital products to life.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-6"
            >
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#a3a3a3]">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-white border border-[#e5e5e5] text-[#525252] rounded-xl text-sm font-medium hover:border-[#1a1a1a] hover:text-[#1a1a1a] transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
