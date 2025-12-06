import { useGLTF } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { Object3D, Mesh } from 'three';

interface BuildingModel2Props {
    position?: [number, number, number];
    scale?: number;
    rotation?: [number, number, number];
}

export function BuildingModel2({ position = [0, 0, 0], scale = 1, rotation = [0, 0, 0] }: BuildingModel2Props) {
    const modelRef = useRef<Object3D>(null);
    const { gl } = useThree();
    
    const { scene } = useGLTF('/models/building2.glb', true, true, async (loader) => {
        // @ts-ignore - KTX2Loader is available but not in the type definitions
        const { KTX2Loader } = await import('three/examples/jsm/loaders/KTX2Loader');
        const ktx2Loader = new KTX2Loader()
            .setTranscoderPath('https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/libs/basis/')
            .detectSupport(gl);
        
        loader.setKTX2Loader(ktx2Loader);
    });
    
    useEffect(() => {
        if (modelRef.current) {
            // Apply transformations
            modelRef.current.position.set(...position);
            modelRef.current.rotation.set(...rotation);
            modelRef.current.scale.setScalar(scale);
            
            // Enable shadows for all meshes in the model
            modelRef.current.traverse((child: Object3D) => {
                if ((child as Mesh).isMesh) {
                    (child as Mesh).castShadow = true;
                    (child as Mesh).receiveShadow = true;
                }
            });
        }
    }, [position, scale, rotation]);
    
    return <primitive ref={modelRef} object={scene} />;
}