import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const Projects = () => {
  const projectList = [
    {
      title: "Voting Web App",
      description: "A full-stack voting application with real-time results and user authentication.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      github: "https://github.com/Priyanshii-2296/Voting-Website",
      live: "https://priyanshii-2296.github.io/Voting-Website/"
    },
    {
      title: "Task Management App",
      description: "A minimalist productivity tool focused on deep work and simplicity. Features drag-and-drop and real-time sync.",
      tech: ["React", "Tailwind", "Firebase", "Motion"],
      github: "#",
      live: "#"
    },
    {
      title: "Weather Dashboard",
      description: "A clean visualization of global weather data using public APIs and D3.js for interactive charts.",
      tech: ["JavaScript", "D3.js", "OpenWeather API"],
      github: "#",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="space-y-12">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">Selected Projects</h2>
          <p className="text-[#737373] max-w-2xl">
            A selection of my recent work, ranging from complex web applications to experimental design prototypes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, idx) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col bg-white border border-[#e5e5e5] rounded-[2rem] overflow-hidden hover:border-[#1a1a1a] transition-all"
            >
              <div className="aspect-video bg-[#f5f5f5] flex items-center justify-center p-8">
                <div className="w-full h-full bg-white rounded-xl shadow-sm border border-[#e5e5e5] flex items-center justify-center text-[#d4d4d4] font-bold text-lg italic">
                  Project Preview
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col space-y-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold group-hover:underline underline-offset-4 decoration-2">
                    {project.title}
                  </h3>
                  <p className="text-[#525252] text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] font-bold uppercase text-[#a3a3a3] tracking-widest">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 mt-auto flex gap-4">
                  <a href={project.github} className="flex items-center gap-2 text-sm font-medium text-[#737373] hover:text-[#1a1a1a] transition-colors">
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  <a href={project.live} className="flex items-center gap-2 text-sm font-medium text-[#737373] hover:text-[#1a1a1a] transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
