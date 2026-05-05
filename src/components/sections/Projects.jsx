import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';

export default function Projects() {
  const { projects, texts, theme } = useAdmin();
  const isLight = theme === 'light';
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto" id="projects">
      <div className="text-center mb-16">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          className={`font-mono text-sm tracking-widest mb-4 ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>
          {texts.projectsSubtitle}
        </motion.p>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className={`text-4xl font-bold neon-text ${isLight ? 'text-slate-800' : 'text-white'}`}>
          {texts.projectsTitle} <span className={isLight ? 'text-sky-500' : 'text-cyber-neon'}>{texts.projectsProjectWord}</span>
        </motion.h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div 
            key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10 }} onMouseEnter={() => setHoveredIndex(i)} onMouseLeave={() => setHoveredIndex(null)}
            className={`glass-panel p-8 rounded-2xl group relative overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-500 ${
              hoveredIndex !== null && hoveredIndex !== i ? 'opacity-60 scale-[0.98]' : ''
            }`}>
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.gradient}`}></span>
                <span className={`font-mono text-xs uppercase tracking-widest ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>{project.type}</span>
              </div>
              <h3 className={`text-xl font-bold mb-3 mt-2 transition-colors duration-300 ${
                isLight ? 'text-slate-800 group-hover:text-sky-500' : 'text-white group-hover:text-cyber-neon'
              }`}>{project.title}</h3>
              <p className={`mb-6 text-sm leading-relaxed ${isLight ? 'text-slate-500 group-hover:text-slate-600' : 'text-gray-400'}`}>{project.desc}</p>
            </div>
            <div className="relative z-10">
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.split(',').map(t => (
                  <span key={t.trim()} className={`text-xs font-mono px-3 py-1 rounded-full border transition-all ${
                    isLight 
                      ? 'bg-sky-50 text-sky-600 border-sky-200 group-hover:border-sky-400' 
                      : 'bg-cyber-neon/10 text-cyber-neon border-cyber-neon/20 group-hover:border-cyber-neon/40'
                  }`}>{t.trim()}</span>
                ))}
              </div>
              <div className="flex gap-4">
                {project.codeLink && (
                  <a href={project.codeLink} target="_blank" rel="noopener noreferrer" 
                    className={`flex items-center gap-2 text-sm transition-all font-bold tracking-wider ${
                      isLight ? 'text-slate-400 hover:text-sky-500' : 'text-gray-400 hover:text-cyber-neon'
                    }`}>→ CODE</a>
                )}
                {project.demoLink && (
                  <a href={project.demoLink} target="_blank" rel="noopener noreferrer" 
                    className={`flex items-center gap-2 text-sm transition-all font-bold tracking-wider ${
                      isLight ? 'text-slate-400 hover:text-green-500' : 'text-gray-400 hover:text-green-400'
                    }`}>→ LIVE DEMO</a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}