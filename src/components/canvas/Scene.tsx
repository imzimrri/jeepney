'use client';

import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
import { JeepneyModel } from './JeepneyModel';

export function Scene() {
  return (
    <Canvas
      shadows
      camera={{ position: [6, 4, 6], fov: 50 }}
      gl={{ preserveDrawingBuffer: true }}
      className="w-full h-full bg-light-gray"
    >
      <ambientLight intensity={0.7} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1.5} 
        castShadow 
      />
      
      <Suspense fallback={null}>
        <group position={[0, -0.5, 0]}>
          <JeepneyModel />
          <ContactShadows 
            resolution={1024} 
            scale={10} 
            blur={1} 
            opacity={0.5} 
            far={10} 
            color="#000000" 
          />
        </group>
        <Environment preset="city" />
      </Suspense>

      <OrbitControls 
        makeDefault 
        minPolarAngle={0} 
        maxPolarAngle={Math.PI / 2.1} 
        minDistance={2}
        maxDistance={20}
      />
    </Canvas>
  );
}
