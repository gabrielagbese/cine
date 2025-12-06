import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { KTX2Loader } from "three-stdlib";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export function BuildingModel3({
    position = [0, 0, 0],
    scale = 1,
    rotation = [0, 0, 0],
}: { position?: [number, number, number], scale?: number, rotation?: [number, number, number] }) {
    const modelRef = useRef<THREE.Group>(null!);
    const { gl } = useThree();

    const { scene } = useGLTF(
        "/models/building3.glb",
        true,
        true,
        (loader) => {
            const ktx2Loader = new KTX2Loader()
                .setTranscoderPath(
                    "https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/libs/basis/"
                )
                .detectSupport(gl);

            loader.setKTX2Loader(ktx2Loader);
        }
    );

    useEffect(() => {
        if (modelRef.current) {
            // Apply transformations
            modelRef.current.position.set(...position);
            modelRef.current.rotation.set(...rotation);
            modelRef.current.scale.setScalar(scale);

            // Enable shadows for all meshes in the model
            modelRef.current.traverse((child: THREE.Object3D) => {
                if ((child as THREE.Mesh).isMesh) {
                    child.castShadow = true;
                    child.receiveShadow = true;
                }
            });
        }
    }, [position, scale, rotation]);

    return <primitive ref={modelRef} object={scene} />;
}
