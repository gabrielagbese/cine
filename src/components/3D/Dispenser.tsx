import { useRef, useEffect, useState } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { KTX2Loader } from "three-stdlib";
import { GLTFLoader } from 'three-stdlib';

export function Dispenser(props: React.ComponentProps<'group'>) {
  const group = useRef<THREE.Group>(null);
  const { gl } = useThree();
  const [model, setModel] = useState<THREE.Group | null>(null);

  useEffect(() => {
    const loader = new GLTFLoader();
    
    // Set up KTX2 loader
    const ktx2Loader = new KTX2Loader();
    ktx2Loader.setTranscoderPath('https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/libs/basis/');
    ktx2Loader.detectSupport(gl);
    
    loader.setKTX2Loader(ktx2Loader);
    
    // Load the model
    loader.load(
      '/models/dispenser.glb',
      (gltf: any) => {
        setModel(gltf.scene);
      },
      undefined,
      (error: any) => {
        console.error('Error loading dispenser model:', error);
      }
    );
    
    return () => {
      ktx2Loader.dispose();
    };
  }, [gl]);

  return (
    <group ref={group} {...props} dispose={null}>
      {model && <primitive object={model} />}
    </group>
  );
}
