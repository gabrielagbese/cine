import { useBox } from '@react-three/cannon';
import { Mesh } from 'three';

interface PhysicsProductProps {
  position: [number, number, number];
  size?: [number, number, number];
  children: React.ReactNode;
}

/**
 * Physics-enabled product component
 * Wraps product models with physics collision and gravity
 * 
 * Use this to make products fall when dispensed from the vending machine
 */
export default function PhysicsProduct({ 
  position, 
  size = [0.2, 0.4, 0.2],
  children 
}: PhysicsProductProps) {
  const [ref] = useBox<Mesh>(() => ({
    mass: 0.5, // kg
    position,
    args: size, // Collision box size
    linearDamping: 0.4, // Air resistance
    angularDamping: 0.4, // Rotation resistance
  }));

  return (
    <group ref={ref as any}>
      {children}
    </group>
  );
}
