import { useGLTF } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

export function Payment(props: React.ComponentProps<'group'>) {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/models/payment.glb');

  return (
    <group ref={group} {...props} dispose={null}>
      <primitive object={scene.clone()} />
    </group>
  );
}
