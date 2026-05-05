import { motion } from 'framer-motion';
import { useAdmin } from '../../contexts/AdminContext';

export default function Skills() {
  const { skills, texts, theme } = useAdmin();
  const isLight = theme === 'light';

  return (
    <section id="skills" className="py-24 px-6">
      <div className="text-center mb-16">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          className={`font-mono text-sm tracking-widest mb-4 ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>
          {texts.skillsSubtitle}
        </motion.p>
        <h2 className={`text-4xl font-bold neon-text ${isLight ? 'text-slate-800' : 'text-white'}`}>
          {texts.skillsTitle} <span className={isLight ? 'text-sky-500' : 'text-cyber-neon'}>{texts.skillsStackWord}</span>
        </h2>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {skills.map((cat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}
            whileHover={{ y: -5 }} className="glass-panel p-8 rounded-2xl group relative overflow-hidden">
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
              isLight ? 'bg-gradient-to-r from-sky-100/50 via-sky-50/30 to-sky-100/50' : 'bg-gradient-to-r from-cyber-neon/0 via-cyber-neon/5 to-cyber-neon/0'
            }`}></div>
            <div className="relative z-10">
              <h4 className={`font-mono text-lg mb-6 flex items-center gap-3 ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>
                <span className="text-2xl">{cat.icon}</span>{cat.title}
              </h4>
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill, j) => (
                  <motion.span key={j} whileHover={{ scale: 1.1, y: -3 }}
                    className={`px-5 py-2.5 font-mono text-sm rounded-xl border transition-all cursor-default ${
                      isLight 
                        ? 'bg-sky-50/50 text-slate-700 border-sky-200 hover:border-sky-400 hover:bg-sky-100/50' 
                        : 'bg-cyber-neon/5 text-white border-cyber-neon/20 hover:border-cyber-neon/50 hover:bg-cyber-neon/10'
                    }`}>
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}