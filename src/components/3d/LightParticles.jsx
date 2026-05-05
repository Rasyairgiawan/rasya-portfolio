import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function LightParticles({ count = 5000 }) {
  const mesh = useRef();

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = (window.Math.random() - 0.5) * 20;
      const y = (window.Math.random() - 0.5) * 20;
      const z = (window.Math.random() - 0.5) * 20;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.y = time * 0.05;  // SAMA SEPERTI DARK MODE
      mesh.current.rotation.x = time * 0.02;  // SAMA SEPERTI DARK MODE
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}          // SAMA SEPERTI DARK MODE
        color="#64748b"      // Slate-500 (abu-abu medium, lebih terlihat)
        transparent
        opacity={0.6}        // SAMA SEPERTI DARK MODE
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}