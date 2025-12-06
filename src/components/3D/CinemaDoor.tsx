interface CinemaDoorProps {
  position?: [number, number, number];
  scale?: number | [number, number, number];
}

export default function CinemaDoor({ position = [0, 0, 60], scale = 1 }: CinemaDoorProps) {
  return (
    <group position={position} scale={scale}>
      {/* Left Door Panel */}
      <group position={[-2.5, 0, 0]}>
        {/* Door Panel Base */}
        <mesh position={[0, 5, 0]} castShadow receiveShadow>
          <boxGeometry args={[5, 10, 0.3]} />
          <meshStandardMaterial color="#1E6B6B" roughness={0.4} metalness={0.1} />
        </mesh>

        {/*Divider*/}
        <mesh position={[2.5, 5, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.05, 10, 0.36]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} metalness={1} />
        </mesh>

        

      

        {/* Horizontal Push Bar */}
        <group position={[0, 4, 0.3]}>
          <mesh castShadow>
            <boxGeometry args={[4, 0.6, 0.15]} />
            <meshStandardMaterial color="#e0e0e0" roughness={0.2} metalness={0.8} />
          </mesh>
          {/* Bar Handle */}
          <mesh position={[0, 0, 0.2]} castShadow>
            <boxGeometry args={[4, 0.4, 0.3]} />
            <meshStandardMaterial color="#d0d0d0" roughness={0.3} metalness={0.7} />
          </mesh>
        </group>

        {/* Door Handle */}
        <mesh position={[1.8, 4, 0.3]} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 0.8, 16]} />
          <meshStandardMaterial color="#c0c0c0" roughness={0.2} metalness={0.9} />
        </mesh>

        {/* Hinges (Left Side) */}
        <mesh position={[-2.2, 8, 0.2]} castShadow>
          <boxGeometry args={[0.15, 0.6, 0.4]} />
          <meshStandardMaterial color="#4a4a4a" roughness={0.5} metalness={0.7} />
        </mesh>
        <mesh position={[-2.2, 5, 0.2]} castShadow>
          <boxGeometry args={[0.15, 0.6, 0.4]} />
          <meshStandardMaterial color="#4a4a4a" roughness={0.5} metalness={0.7} />
        </mesh>
        <mesh position={[-2.2, 2, 0.2]} castShadow>
          <boxGeometry args={[0.15, 0.6, 0.4]} />
          <meshStandardMaterial color="#4a4a4a" roughness={0.5} metalness={0.7} />
        </mesh>
      </group>

      {/* Right Door Panel */}
      <group position={[2.5, 0, 0]}>
        {/* Door Panel Base */}
        <mesh position={[0, 5, 0]} castShadow receiveShadow>
          <boxGeometry args={[5, 10, 0.3]} />
          <meshStandardMaterial color="#1E6B6B" roughness={0.4} metalness={0.1} />
        </mesh>

        {/* Circular Window Frame */}
        <mesh position={[-2.5, 6.5, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[1.8, 1.8, 0.35, 32]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0} metalness={0.6} />
        </mesh>

      

        {/* Horizontal Push Bar */}
        <group position={[0, 4, 0.3]}>
          <mesh castShadow>
            <boxGeometry args={[4, 0.6, 0.15]} />
            <meshStandardMaterial color="#e0e0e0" roughness={0.2} metalness={0.8} />
          </mesh>
          {/* Bar Handle */}
          <mesh position={[0, 0, 0.2]} castShadow>
            <boxGeometry args={[4, 0.4, 0.3]} />
            <meshStandardMaterial color="#d0d0d0" roughness={0.3} metalness={0.7} />
          </mesh>
        </group>

        {/* Door Handle */}
        <mesh position={[-1.8, 4, 0.3]} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 0.8, 16]} />
          <meshStandardMaterial color="#c0c0c0" roughness={0.2} metalness={0.9} />
        </mesh>

        {/* Hinges (Right Side) */}
        <mesh position={[2.2, 8, 0.2]} castShadow>
          <boxGeometry args={[0.15, 0.6, 0.4]} />
          <meshStandardMaterial color="#4a4a4a" roughness={0.5} metalness={0.7} />
        </mesh>
        <mesh position={[2.2, 5, 0.2]} castShadow>
          <boxGeometry args={[0.15, 0.6, 0.4]} />
          <meshStandardMaterial color="#4a4a4a" roughness={0.5} metalness={0.7} />
        </mesh>
        <mesh position={[2.2, 2, 0.2]} castShadow>
          <boxGeometry args={[0.15, 0.6, 0.4]} />
          <meshStandardMaterial color="#4a4a4a" roughness={0.5} metalness={0.7} />
        </mesh>
      </group>

      {/* Door Frame */}
      <group>
        {/* Top Frame */}
        <mesh position={[0, 10.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[10.4, 0.4, 0.5]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.7} metalness={0.3} />
        </mesh>
        
        {/* Left Frame */}
        <mesh position={[-5, 5, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 10.4, 0.5]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.7} metalness={0.3} />
        </mesh>
        
        {/* Right Frame */}
        <mesh position={[5, 5, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 10.4, 0.5]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.7} metalness={0.3} />
        </mesh>
        
        {/* Bottom Frame */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[10, 0.4, 0.5]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.7} metalness={0.3} />
        </mesh>
      </group>
    </group>
  )
}
