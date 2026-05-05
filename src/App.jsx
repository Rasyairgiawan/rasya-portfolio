import { AdminProvider, useAdmin } from './contexts/AdminContext';
import Navbar from './components/ui/Navbar';
import CyberGrid from './components/ui/CyberGrid';
import Scene from './components/3d/Scene';
import LightScene from './components/3d/LightScene';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Timeline from './components/sections/Timeline';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';

function PortfolioApp() {
  const { footer, theme } = useAdmin();
  const isLight = theme === 'light';

  return (
    <main className={`relative font-sans bg-transparent overflow-x-hidden ${
      isLight ? 'text-slate-800 selection:bg-sky-500 selection:text-white' : 'text-white selection:bg-cyber-neon selection:text-black'
    }`}>
      <CyberGrid />
      {/* Dark Mode: Scene 3D dengan partikel neon, Light Mode: Scene 3D dengan partikel abu-abu */}
      {isLight ? <LightScene /> : <Scene />}
      <Navbar />

      <div className="relative z-10 bg-transparent">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />

        <footer className={`py-20 text-center border-t backdrop-blur-sm relative ${
          isLight ? 'border-slate-200 bg-white/50' : 'border-white/5'
        }`}>
          <div className={`absolute inset-0 pointer-events-none ${
            isLight ? 'bg-gradient-to-t from-sky-100/50 to-transparent' : 'bg-gradient-to-t from-cyber-neon/5 to-transparent'
          }`}></div>
          <div className="relative z-10">
            <h2 className={`font-mono mb-4 tracking-widest ${isLight ? 'text-slate-400' : 'text-gray-400'}`}>{footer.title}</h2>
            <a href={`mailto:${footer.email}`} className={`font-bold text-2xl hover:neon-text transition-all inline-block ${
              isLight ? 'text-sky-500' : 'text-cyber-neon'
            }`}>{footer.email}</a>
            <div className="flex justify-center gap-8 mt-8">
              <a href={footer.linkedin} target="_blank" rel="noopener noreferrer" className={`font-mono text-sm hover:scale-110 transform inline-block transition-all ${
                isLight ? 'text-slate-400 hover:text-sky-500' : 'text-gray-500 hover:text-cyber-neon'
              }`}>◈ LINKEDIN</a>
              <a href={footer.github} target="_blank" rel="noopener noreferrer" className={`font-mono text-sm hover:scale-110 transform inline-block transition-all ${
                isLight ? 'text-slate-400 hover:text-sky-500' : 'text-gray-500 hover:text-cyber-neon'
              }`}>◈ GITHUB</a>
              <a href={footer.whatsapp} target="_blank" rel="noopener noreferrer" className={`font-mono text-sm hover:scale-110 transform inline-block transition-all ${
                isLight ? 'text-slate-400 hover:text-green-500' : 'text-gray-500 hover:text-green-400'
              }`}>◈ WHATSAPP</a>
            </div>
            <p className={`text-xs font-mono mt-10 ${isLight ? 'text-slate-400' : 'text-gray-600'}`}>{footer.copyright}</p>
          </div>
        </footer>
      </div>

      <a href={footer.whatsapp} target="_blank" rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-400 transition-all duration-300 hover:scale-110 animate-pulse-soft"
        title="Chat on WhatsApp">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-7 h-7">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
        </svg>
      </a>
    </main>
  );
}

export default function App() {
  const path = window.location.pathname;

  if (path === '/admin' || path.startsWith('/admin')) {
    return (
      <AdminProvider>
        <AdminRouter />
      </AdminProvider>
    );
  }

  return (
    <AdminProvider>
      <PortfolioApp />
    </AdminProvider>
  );
}

function AdminRouter() {
  const { isAdmin } = useAdmin();
  return isAdmin ? <AdminDashboard /> : <AdminLogin />;
}