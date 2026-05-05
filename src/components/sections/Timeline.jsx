import { motion } from 'framer-motion';
import { useAdmin } from '../../contexts/AdminContext';

export default function Timeline() {
  const { milestones, certifications, texts, theme } = useAdmin();
  const isLight = theme === 'light';

  return (
    <section id="journey" className="py-24 px-6">
      <div className="text-center mb-20">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          className={`font-mono text-sm tracking-widest mb-4 ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>
          {texts.timelineSubtitle}
        </motion.p>
        <h2 className={`text-4xl font-bold neon-text ${isLight ? 'text-slate-800' : 'text-white'}`}>
          {texts.timelineTitle} <span className={isLight ? 'text-sky-500' : 'text-cyber-neon'}>{texts.timelineJourneyWord}</span>
        </h2>
      </div>
      
      <div className="max-w-5xl mx-auto relative">
        {/* Center Line */}
        <div className={`absolute left-1/2 -translate-x-1/2 h-full w-[1px] ${isLight ? 'bg-sky-200' : 'bg-cyber-neon/30'}`}></div>

        {milestones.map((item, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }}
            className={`flex items-center mb-16 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
            <motion.div whileHover={{ scale: 1.02 }} 
              className={`w-[42%] glass-panel p-8 rounded-2xl relative overflow-hidden group border transition-all duration-500 ${
                isLight ? 'border-slate-200 hover:border-sky-300' : 'border-white/5 hover:border-white/10'
              }`}>
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color}`}></div>
              <div className="flex items-center gap-4 mb-3">
                <span className="text-4xl group-hover:scale-110 transition-transform duration-300 inline-block">{item.icon}</span>
                <div>
                  <span className={`font-mono text-sm tracking-wider ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>{item.year}</span>
                  <h3 className={`text-xl font-bold ${isLight ? 'text-slate-800' : 'text-white'}`}>{item.title}</h3>
                </div>
              </div>
              <p className={isLight ? 'text-slate-500' : 'text-gray-400'}>{item.desc}</p>
            </motion.div>

            <div className="w-[16%] flex justify-center">
              <div className={`relative w-7 h-7 rounded-full bg-gradient-to-r ${item.color} shadow-[0_0_30px_rgba(6,182,212,0.4)] z-10`}>
                <div className={`absolute inset-0 rounded-full animate-ping bg-gradient-to-r ${item.color} opacity-30`}></div>
                <div className={`absolute inset-2 rounded-full ${isLight ? 'bg-white' : 'bg-cyber-bg'}`}></div>
              </div>
            </div>

            <div className="w-[42%]"></div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto mt-24 glass-panel p-10 rounded-[2.5rem]">
        <h3 className={`text-center text-2xl font-bold mb-10 neon-text ${isLight ? 'text-slate-800' : 'text-white'}`}>
          Certifications & <span className={isLight ? 'text-sky-500' : 'text-cyber-neon'}>Achievements</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }} className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                isLight ? 'bg-white/40 border-slate-200 hover:border-sky-300' : 'bg-white/[0.02] border-white/5 hover:border-cyber-neon/20'
              }`}>
              <span className={`text-lg group-hover:scale-110 transition-transform ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>✦</span>
              <div>
                <span className={`font-mono text-sm block ${isLight ? 'text-slate-700' : 'text-gray-300'}`}>{cert.title}</span>
                {cert.valid && <span className={`text-xs font-mono ${isLight ? 'text-slate-400' : 'text-gray-600'}`}>{cert.valid}</span>}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}