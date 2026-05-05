import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import Particles from './Particles';

export default function Scene() {
  return (
    /* -z-10 dan fixed sudah benar untuk posisi di paling belakang */
    <div className="fixed top-0 left-0 w-full h-full -z-10 bg-cyber-bg">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <Particles />
        <fog attach="fog" args={['#030712', 5, 15]} />
        <Preload all />
      </Canvas>
    </div>
  );
}