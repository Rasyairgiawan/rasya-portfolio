import { motion, useMotionValue, useTransform } from "framer-motion";
import { useAdmin } from '../../contexts/AdminContext';
import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

function Model3D() {
  const meshRef = useRef();
  const { scene } = useGLTF('/rasya.glb');
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (meshRef.current) meshRef.current.rotation.y = time * 0.3;
  });
  return <primitive ref={meshRef} object={scene} scale={1.5} position={[0, -0.3, 0]} />;
}

export default function Hero() {
  const { hero, setHero, theme } = useAdmin();
  const isLight = theme === 'light';
  const [is3D, setIs3D] = useState(() => hero.heroMode === "3d" || !hero.heroMode);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [20, -20]);
  const rotateY = useTransform(x, [-100, 100], [-20, 20]);

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  const toggleMode = () => {
    const newMode = is3D ? "2d" : "3d";
    setIs3D(!is3D);
    setHero(prev => ({ ...prev, heroMode: newMode }));
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16 w-full z-10">
        
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}
          className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          
          <p className={`font-mono mb-4 tracking-widest uppercase text-sm border px-4 py-2 rounded-full inline-block ${
            isLight ? 'text-sky-500 border-sky-200 bg-sky-50/50' : 'text-cyber-neon border-cyber-neon/30'
          }`}>{hero.greeting}</p>

          <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight ${isLight ? 'text-slate-800' : 'text-white'}`}>
            {hero.name}<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon to-blue-500 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)] glitch-text" data-text={hero.lastName}>{hero.lastName}</span>
          </h1>

          <h2 className={`text-xl md:text-2xl mb-6 font-light tracking-wide ${isLight ? 'text-slate-500' : 'text-gray-300'}`}>{hero.title}</h2>
          <p className={`mb-10 max-w-lg leading-relaxed text-lg ${isLight ? 'text-slate-600' : 'text-gray-400'}`}>{hero.description}</p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-5">
            <a href="#projects" className={`px-8 py-3.5 border rounded-lg hover:text-white transition-all duration-300 font-bold tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] ${
              isLight ? 'border-sky-500 text-sky-500 hover:bg-sky-500' : 'border-cyber-neon text-cyber-neon hover:bg-cyber-neon hover:text-cyber-bg'
            }`}>{hero.button1}</a>
            <a href={hero.cvLink} download className={`px-8 py-3.5 backdrop-blur-md border rounded-lg transition-all duration-300 font-bold tracking-wider inline-block text-center ${
              isLight ? 'bg-white/60 border-slate-200 text-slate-700 hover:bg-white/80' : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
            }`}>{hero.button2}</a>
          </div>
        </motion.div>

        <motion.div className="flex-1 flex flex-col items-center justify-center w-full gap-4"
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}>
          <motion.div onMouseMove={handleMouse} onMouseLeave={() => { x.set(0); y.set(0); }}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative w-80 h-[400px] md:w-96 md:h-[450px] flex flex-col items-center justify-center group">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyber-neon/10 rounded-full blur-[80px] group-hover:bg-cyber-neon/20 group-hover:w-72 group-hover:h-72 transition-all duration-700 z-0"></div>

            {is3D && (
              <div className="relative z-10 w-full h-full" style={{ transform: "translateZ(80px)" }}>
                <Canvas camera={{ position: [0, 0, 3], fov: 45 }} gl={{ alpha: true }} style={{ background: 'transparent' }}>
                  <ambientLight intensity={1.5} />
                  <directionalLight position={[5, 5, 5]} intensity={2} />
                  <directionalLight position={[-5, -5, -5]} intensity={1} color="#06b6d4" />
                  <pointLight position={[0, 2, 3]} intensity={2} color="#06b6d4" />
                  <Suspense fallback={null}><Model3D /></Suspense>
                </Canvas>
              </div>
            )}

            {!is3D && (
              <div className="relative z-10 flex items-end justify-center w-full h-full" style={{ transform: "translateZ(80px)" }}>
                <img src="/profile.png" alt={hero.name} className="w-full h-[90%] object-contain drop-shadow-[0_0_30px_rgba(6,182,212,0.5)] group-hover:scale-105 group-hover:drop-shadow-[0_0_50px_rgba(6,182,212,0.7)] transition-all duration-700" />
              </div>
            )}
            
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none" style={{ transform: "translateZ(110px)" }}>
              <div className={`inline-block px-6 py-2 backdrop-blur-md border rounded-full shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] transition-all duration-500 ${
                isLight ? 'bg-white/60 border-sky-200' : 'bg-cyber-bg/60 border-cyber-neon/50'
              }`}>
                <span className={`text-sm font-bold tracking-widest uppercase ${isLight ? 'text-sky-500' : 'text-cyber-neon'}`}>@rasyairgiawan</span>
              </div>
            </div>
          </motion.div>

          <motion.button onClick={toggleMode} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className={`relative z-30 px-5 py-2 backdrop-blur-md border rounded-full text-xs font-mono transition-all duration-300 flex items-center gap-2 ${
              isLight ? 'bg-white/60 border-slate-200 text-slate-400 hover:text-sky-500 hover:border-sky-300' : 'bg-white/5 border-white/10 text-gray-400 hover:text-cyber-neon hover:border-cyber-neon/50'
            }`} style={{ transform: "translateZ(120px)" }}>
            <span className={`transition-all duration-300 ${is3D ? (isLight ? 'text-sky-500' : 'text-cyber-neon') : (isLight ? 'text-slate-300' : 'text-gray-600')}`}>3D</span>
            <span className={isLight ? 'text-slate-300' : 'text-gray-600'}>/</span>
            <span className={`transition-all duration-300 ${!is3D ? (isLight ? 'text-sky-500' : 'text-cyber-neon') : (isLight ? 'text-slate-300' : 'text-gray-600')}`}>2D</span>
          </motion.button>
        </motion.div>

      </div>

      <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 text-2xl font-bold opacity-50 flex flex-col items-center gap-2 ${isLight ? 'text-slate-400' : 'text-gray-400'}`}>
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <span>↓</span>
      </motion.div>
    </section>
  );
}