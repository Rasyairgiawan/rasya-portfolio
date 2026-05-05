import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import LightParticles from './LightParticles';

export default function LightScene() {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10" style={{ background: 'transparent' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} gl={{ alpha: true }}>
        <ambientLight intensity={0.8} />
        <LightParticles count={5000} />
        <fog attach="fog" args={['#f8fafc', 5, 15]} />
        <Preload all />
      </Canvas>
    </div>
  );
}