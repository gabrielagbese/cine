import { ReactNode } from 'react';
import { Physics } from '@react-three/cannon';

interface PhysicsWrapperProps {
  children: ReactNode;
  gravity?: [number, number, number];
}

/**
 * Physics wrapper component using @react-three/cannon
 * Provides physics simulation context for child components
 * 
 * @param gravity - Gravity vector [x, y, z], default is [0, -9.8, 0]
 */
export default function PhysicsWrapper({ 
  children, 
  gravity = [0, -9.8, 0] 
}: PhysicsWrapperProps) {
  return (
    <Physics
      gravity={gravity}
      defaultContactMaterial={{
        friction: 0.3,
        restitution: 0.4, // Bounciness
      }}
      allowSleep={true} // Performance optimization
    >
      {children}
    </Physics>
  );
}
