import { useAdmin } from '../../contexts/AdminContext';

export default function CyberGrid() {
  const { theme } = useAdmin();
  const isLight = theme === 'light';

  return (
    <>
      {/* Grid Perspective */}
      <div className="fixed inset-0 z-[-5] pointer-events-none opacity-[0.04]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(${isLight ? 'rgba(14, 165, 233, 0.3)' : 'rgba(6, 182, 212, 0.5)'} 1px, transparent 1px), linear-gradient(90deg, ${isLight ? 'rgba(14, 165, 233, 0.3)' : 'rgba(6, 182, 212, 0.5)'} 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          backgroundPosition: 'center center',
          transform: 'perspective(600px) rotateX(60deg) scale(2)',
          transformOrigin: 'center top',
        }} />
      </div>

      {/* Nebula Awan - Light Mode */}
      {isLight && (
        <>
          <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-r from-teal-200/10 via-sky-200/10 to-purple-200/10 blur-[120px] pointer-events-none z-[-6]"></div>
          <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-r from-blue-200/10 via-indigo-200/10 to-pink-200/10 blur-[100px] pointer-events-none z-[-6]"></div>
          <div className="fixed top-[30%] right-[20%] w-[30%] h-[30%] rounded-full bg-gradient-to-r from-cyan-200/5 via-sky-200/5 to-transparent blur-[80px] pointer-events-none z-[-6]"></div>
        </>
      )}

      {/* Horizontal scan line */}
      <div className="fixed inset-0 z-[-4] pointer-events-none overflow-hidden">
        <div className={`absolute inset-0 h-1/3 animate-scan ${
          isLight ? 'bg-gradient-to-b from-transparent via-sky-400/[0.03] to-transparent' : 'bg-gradient-to-b from-transparent via-cyber-neon/[0.02] to-transparent'
        }`}></div>
      </div>

      {/* Vignette */}
      <div className="fixed inset-0 z-[-3] pointer-events-none" style={{
        background: isLight ? 'radial-gradient(ellipse at center, transparent 60%, rgba(248, 250, 252, 0.3) 100%)' : 'radial-gradient(ellipse at center, transparent 60%, rgba(3, 7, 18, 0.8) 100%)',
      }} />

      {/* Partikel Bintang - Light Mode */}
      {isLight && (
        <div className="fixed inset-0 z-[-2] pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div key={i} className="absolute rounded-full bg-slate-300/40" style={{
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }} />
          ))}
        </div>
      )}
    </>
  );
}