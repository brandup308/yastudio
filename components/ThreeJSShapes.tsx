import React, { useRef } from 'react';
// FIX: Manually extend the JSX namespace to include react-three-fiber elements.
// The automatic type augmentation seems to be failing in this setup, which caused
// errors for R3F primitive elements. This declaration correctly extends the
// intrinsic elements without overwriting existing HTML element types.
import { Canvas, useFrame, ThreeElements } from '@react-three/fiber';
import { Float, Icosahedron, Torus } from '@react-three/drei';
import * as THREE from 'three';

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

const Scene: React.FC = () => {
  const meshRef1 = useRef<THREE.Mesh>(null);
  const meshRef2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef1.current) {
      meshRef1.current.rotation.x = Math.sin(time * 0.5) * 0.2;
      meshRef1.current.rotation.y = Math.cos(time * 0.3) * 0.2;
    }
    if (meshRef2.current) {
      meshRef2.current.rotation.x = Math.cos(time * 0.4) * 0.1;
      meshRef2.current.rotation.y = Math.sin(time * 0.2) * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[-10, -10, -5]} color="#2dd4bf" intensity={3} />
      <pointLight position={[10, 5, 10]} color="#f43f5e" intensity={4} />

      <Float speed={1} rotationIntensity={1} floatIntensity={1}>
        <Icosahedron ref={meshRef1} args={[1.5, 0]} position={[-3, 1, -2]}>
          <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.9} />
        </Icosahedron>
      </Float>

      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
        <Torus ref={meshRef2} args={[1, 0.3, 16, 100]} position={[3, -1, -5]}>
           <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.9} />
        </Torus>
      </Float>
    </>
  );
};

const ThreeJSShapes: React.FC = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      gl={{ antialias: true }}
      dpr={Math.max(window.devicePixelRatio, 2)}
    >
      <Scene />
    </Canvas>
  );
};

export default ThreeJSShapes;