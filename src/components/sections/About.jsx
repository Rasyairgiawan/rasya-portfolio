import { motion } from 'framer-motion';
import { useAdmin } from '../../contexts/AdminContext';

export default function About() {
  const { about, theme } = useAdmin();
  const isLight = theme === 'light';

  const stats = [
    { value: about.stat1Value, label: about.stat1Label },
    { value: about.stat2Value, label: about.stat2Label },
    { value: about.stat3Value, label: about.stat3Label },
    { value: about.stat4Value, label: about.stat4Label }
  ];

  return (
    <section id="about" className="py-24 px-6 flex justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl glass-panel p-10 rounded-[2.5rem] relative overflow-hidden group"
      >
        <div className={`absolute top-0 right-0 w-32 h-32 blur-[50px] group-hover:opacity-80 transition-all duration-700 ${
          isLight ? 'bg-sky-200/30' : 'bg-cyber-neon/10'
        }`}></div>
        <div className={`absolute bottom-0 left-0 w-32 h-32 blur-[50px] group-hover:opacity-80 transition-all duration-700 ${
          isLight ? 'bg-indigo-200/30' : 'bg-blue-500/10'
        }`}></div>
        <div className={`absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 ${
          isLight ? 'border-sky-300' : 'border-cyber-neon/40'
        }`}></div>
        <div className={`absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 ${
          isLight ? 'border-sky-300' : 'border-cyber-neon/40'
        }`}></div>

        <h2 className={`text-3xl font-bold mb-6 neon-text ${isLight ? 'text-slate-800' : 'text-white'}`}>
          {about.title.split(' ')[0]} <span className={isLight ? 'text-sky-500' : 'text-cyber-neon'}>{about.title.split(' ')[1]}</span>
        </h2>
        <p className={`leading-relaxed text-lg mb-8 ${isLight ? 'text-slate-600' : 'text-gray-400'}`}>
          {about.description}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.05 }} className={`text-center p-4 rounded-2xl border transition-all ${
                isLight ? 'bg-white/40 border-slate-200 hover:border-sky-300' : 'bg-white/[0.02] border-white/5 hover:border-cyber-neon/30'
              }`}>
              <div className={`text-3xl font-bold neon-text ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>{stat.value}</div>
              <div className={`text-xs font-mono uppercase tracking-wider mt-2 ${isLight ? 'text-slate-400' : 'text-gray-500'}`}>{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 text-sm pt-8 border-t ${isLight ? 'border-slate-200' : 'border-white/5'}`}>
          <motion.div whileHover={{ y: -5 }} className="transition-transform">
            <h4 className={`font-mono uppercase tracking-widest mb-3 text-xs ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>🎓 Education</h4>
            <p className={`font-semibold ${isLight ? 'text-slate-700' : 'text-gray-300'}`}>{about.educationTitle}</p>
            <p className={isLight ? 'text-slate-500' : 'text-gray-500'}>{about.educationDesc}</p>
            <p className={`font-mono text-xs mt-2 ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>{about.educationGpa}</p>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="transition-transform">
            <h4 className={`font-mono uppercase tracking-widest mb-3 text-xs ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>💼 Experience</h4>
            <p className={`font-semibold ${isLight ? 'text-slate-700' : 'text-gray-300'}`}>{about.experienceTitle}</p>
            <p className={isLight ? 'text-slate-500' : 'text-gray-500'}>{about.experienceDesc}</p>
            <p className={`text-xs mt-1 ${isLight ? 'text-slate-400' : 'text-gray-500'}`}>{about.experienceExtra}</p>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="transition-transform">
            <h4 className={`font-mono uppercase tracking-widest mb-3 text-xs ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>🏆 Achievement</h4>
            <p className={isLight ? 'text-slate-500' : 'text-gray-500'}>{about.achievement1}</p>
            <p className={`text-xs mt-1 ${isLight ? 'text-slate-400' : 'text-gray-500'}`}>{about.achievement2}</p>
            <p className={`text-xs ${isLight ? 'text-slate-400' : 'text-gray-500'}`}>{about.achievement3}</p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}