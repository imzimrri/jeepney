'use client';

import { useGLTF } from '@react-three/drei';
import { useStore } from '@/store/useStore';
import { useEffect } from 'react';
import { Mesh, MeshStandardMaterial } from 'three';

// ... imports

export function JeepneyModel() {
  const { scene } = useGLTF('/modern_philippine_jeepney.glb');
  const { colors, setSelectedPart, selectedPart } = useStore();

  useEffect(() => {
    console.log('--- Model Parts ---');
    scene.traverse((child) => {
      if ((child as Mesh).isMesh) {
        const mesh = child as Mesh;
        console.log('Part:', mesh.name); 
        // Enable shadows
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        // Apply color from store if it exists
        if (colors[mesh.name]) {
          if (mesh.material instanceof MeshStandardMaterial) {
            // Clone the material if it hasn't been cloned yet to avoid shared material issues
            if (mesh.userData.materialCloned !== true) {
                mesh.material = mesh.material.clone();
                mesh.userData.materialCloned = true;
            }
            (mesh.material as MeshStandardMaterial).color.set(colors[mesh.name]);
          }
        } else {
             // Ensure we are working with a distinct material even for default state if we plan to paint it later
             // However, for performance, we might wait until painting to clone. 
             // But the user issue suggests they are already linked.
             // Best practice for painting apps: Unique material per paintable mesh.
             if (mesh.material instanceof MeshStandardMaterial && mesh.userData.materialCloned !== true) {
                mesh.material = mesh.material.clone();
                mesh.userData.materialCloned = true;
             }
        }
      }
    });
  }, [scene, colors]);

  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    // Only select meshes
    if (e.object.isMesh) {
        setSelectedPart(e.object.name);
        console.log('Selected part:', e.object.name);
    } else {
        setSelectedPart(null);
    }
  };

  const handlePointerMissed = () => {
      setSelectedPart(null);
  }

  // Highlight selected part (optional visual feedback logic could go here or in traverse)
  // For now we just handle selection state.

  return (
    <primitive 
      object={scene} 
      dispose={null} 
      onPointerDown={handlePointerDown}
      onPointerMissed={handlePointerMissed}
    />
  );
}

useGLTF.preload('/modern_philippine_jeepney.glb');
