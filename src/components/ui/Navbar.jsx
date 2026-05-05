import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdmin } from '../../contexts/AdminContext';

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useAdmin();
  const isLight = theme === 'light';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => setTheme(isLight ? 'dark' : 'light');

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? isLight 
            ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-lg shadow-slate-200/50'
            : 'bg-cyber-bg/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className={`font-mono font-bold text-xl tracking-widest neon-text hover:scale-105 transition-transform ${
          isLight ? 'text-sky-500' : 'text-cyber-neon'
        }`}>&lt;RASYA /&gt;</a>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setActive(item.label)}
              className={`relative px-4 py-2 text-sm font-mono tracking-wider transition-all duration-300 rounded-lg ${
                active === item.label
                  ? isLight ? 'text-sky-500 bg-sky-50' : 'text-cyber-neon bg-cyber-neon/10'
                  : isLight ? 'text-slate-500 hover:text-slate-800 hover:bg-slate-50' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}>
              {item.label}
              {active === item.label && (
                <motion.div layoutId="activeTab" className={`absolute bottom-0 left-0 right-0 h-0.5 ${isLight ? 'bg-sky-500' : 'bg-cyber-neon'}`}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
              )}
            </a>
          ))}
          <button onClick={toggleTheme} className={`ml-3 px-3 py-2 rounded-xl text-sm font-mono transition-all ${
            isLight ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
          }`} title={isLight ? 'Switch to Dark' : 'Switch to Light'}>
            {isLight ? '☀️' : '🌙'}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button onClick={toggleTheme} className="p-2 text-lg">{isLight ? '☀️' : '🌙'}</button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className={`p-2 ${isLight ? 'text-slate-700' : 'text-white'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"} />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className={`md:hidden backdrop-blur-xl border-b ${isLight ? 'bg-white/95 border-slate-200' : 'bg-cyber-bg/95 border-white/10'}`}>
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => { setActive(item.label); setMobileOpen(false); }}
                className={`block px-6 py-3 text-sm font-mono tracking-wider transition-all ${
                  active === item.label
                    ? isLight ? 'text-sky-500 bg-sky-50' : 'text-cyber-neon bg-cyber-neon/10'
                    : isLight ? 'text-slate-500 hover:text-slate-800 hover:bg-slate-50' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}>{item.label}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}