/**
 * ConcessionCounter - Art Deco styled counter for the cinema concession area
 * 
 * REPLACES the gray boxes that items sit on:
 * - Box 1: [-15, 0, 15] - 4×6.5×20 (main back counter)
 * - Box 2: [-20, 0, 23.5] - 10×6.5×4 (front L extension)
 * - Box 3: [-15, 1.05, 7.65] - 3.5×4×4.75 (fridge pedestal)
 * 
 * Items that sit ON this counter (unchanged positions):
 * - Payment Terminal at [-15, 2.75, 19]
 * - Dispenser at [-22, 3.5, 15] with box at [-22, 2, 15]
 * - Popcorn Machine at [-14.75, 3, 23]
 * - Fridge at [-15.1, 1.5, 7.6]
 */

import { Text } from "@react-three/drei";

// Wes Anderson Pastel Facade Colors (matching cinema theme)
const COLORS = {
  facadeMain: "#e1d6c6",      // Warm neutral cream (main facade walls)
  facadeAccent: "#a8d5ba",    // Soft mint green (pilasters, trim) 
  facadeThird: "#f4a6b8",     // Soft coral pink (door frame, grilles)
  facadeSecondary: "#b8d8e8", // Powder blue (back facade)
  pillars: "#e7b7c8",         // Pink lavender
  roof: "#d4a373",            // Soft muted brown
  signBackground: "#fff5e1",  // Light cream
  cylinderTop: "#f4c2a6",     // Peachy pastel
  // Keep gold for accents
  gold: "#d4af37",            // Metallic gold trim
  darkAccent: "#2d2d2d",      // Dark charcoal for contrast
};

interface ConcessionCounterProps {
  position?: [number, number, number];
}

export function ConcessionCounter({ position = [0, 0, 0] }: ConcessionCounterProps) {
  return (
    <group position={position}>
      {/* ===== MAIN BACK COUNTER (replaces box at [-15, 0, 15] - 4×6.5×20) ===== */}
      <group>
        {/* Counter base - matches original box dimensions */}
        <mesh position={[-15, 0, 15]} castShadow receiveShadow>
          <boxGeometry args={[4, 6.5, 20]} />
          <meshStandardMaterial color={COLORS.facadeMain} />
        </mesh>
        
        {/* Gold countertop strip */}
        <mesh position={[-15, 3.35, 15]} castShadow>
          <boxGeometry args={[4.2, 0.2, 20.2]} />
          <meshStandardMaterial 
            color={"#ffffff"} 
            metalness={0.8} 
            roughness={0.2}
          />
        </mesh>
        
        {/* Art Deco front panel - customer facing */}
        <mesh position={[-12.9, 0, 15]} castShadow>
          <boxGeometry args={[0.15, 6.3, 19.8]} />
          <meshStandardMaterial color={COLORS.facadeSecondary} />
        </mesh>
        
        {/* Vertical gold trim strips (Art Deco geometric pattern) */}
        {[-6, -2, 2, 6].map((zOffset, idx) => (
          <mesh key={`back-trim-${idx}`} position={[-12.82, 0, 15 + zOffset]} castShadow>
            <boxGeometry args={[0.08, 6, 0.4]} />
            <meshStandardMaterial 
              color={COLORS.gold} 
              metalness={0.9} 
              roughness={0.1}
            />
          </mesh>
        ))}
        
        {/* Horizontal gold trim at top */}
        <mesh position={[-12.82, 3.1, 15]} castShadow>
          <boxGeometry args={[0.1, 0.2, 20]} />
          <meshStandardMaterial 
            color={COLORS.gold} 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>
        
        {/* Horizontal gold trim at bottom */}
        <mesh position={[-12.82, -3.1, 15]} castShadow>
          <boxGeometry args={[0.1, 0.2, 20]} />
          <meshStandardMaterial 
            color={COLORS.gold} 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>
        
        {/* Mint green accent panels (Art Deco step pattern) */}
        {[-5, 0, 5].map((zOffset, idx) => (
          <mesh key={`accent-panel-${idx}`} position={[-12.85, -1, 15 + zOffset]} castShadow>
            <boxGeometry args={[0.12, 2, 3]} />
            <meshStandardMaterial color={COLORS.facadeAccent} />
          </mesh>
        ))}
      </group>

      {/* ===== FRONT L-EXTENSION (replaces box at [-20, 0, 23.5] - 10×6.5×4) ===== */}
      <group>
        {/* Counter base - matches original box dimensions */}
        <mesh position={[-20, 0, 23.5]} castShadow receiveShadow>
          <boxGeometry args={[10, 6.5, 4]} />
          <meshStandardMaterial color={COLORS.facadeMain} />
        </mesh>
        
        {/* Gold countertop strip */}
        <mesh position={[-20, 3.35, 23.5]} castShadow>
          <boxGeometry args={[10.2, 0.2, 4.2]} />
          <meshStandardMaterial 
            color={"#ffffff"} 
            metalness={0.8} 
            roughness={0.2}
          />
        </mesh>
        
        {/* Art Deco front panel - customer facing */}
        <mesh position={[-20, 0, 25.6]} castShadow>
          <boxGeometry args={[9.8, 6.3, 0.15]} />
          <meshStandardMaterial color={COLORS.facadeSecondary} />
        </mesh>
        
        {/* Vertical gold trim strips */}
        {[-3.5, 0, 3.5].map((xOffset, idx) => (
          <mesh key={`front-trim-${idx}`} position={[-20 + xOffset, 0, 25.68]} castShadow>
            <boxGeometry args={[0.4, 6, 0.08]} />
            <meshStandardMaterial 
              color={COLORS.gold} 
              metalness={0.9} 
              roughness={0.1}
            />
          </mesh>
        ))}
        
        {/* Horizontal gold trim at top */}
        <mesh position={[-20, 3.1, 25.68]} castShadow>
          <boxGeometry args={[10, 0.2, 0.1]} />
          <meshStandardMaterial 
            color={"#ffffff"} 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>
        
        {/* Horizontal gold trim at bottom */}
        <mesh position={[-20, -3.1, 25.68]} castShadow>
          <boxGeometry args={[10, 0.2, 0.1]} />
          <meshStandardMaterial 
            color={COLORS.gold} 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>
        
        {/* Coral pink accent panel (center) */}
        <mesh position={[-20, -1, 25.65]} castShadow>
          <boxGeometry args={[5, 2, 0.12]} />
          <meshStandardMaterial color={COLORS.facadeThird} />
        </mesh>
      </group>

      {/* ===== FRIDGE PEDESTAL (replaces box at [-15, 1.05, 7.65] - 3.5×4×4.75) ===== */}
      <group>
        {/* Pedestal base - matches original box dimensions */}
        <mesh position={[-15, 1.05, 7.65]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 4, 4.75]} />
          <meshStandardMaterial color={COLORS.facadeMain} />
        </mesh>
        
        {/* Gold top trim */}
        <mesh position={[-15, 3.15, 7.65]} castShadow>
          <boxGeometry args={[3.7, 0.15, 4.95]} />
          <meshStandardMaterial 
            color={"#ffffff"} 
            metalness={0.8} 
            roughness={0.2}
          />
        </mesh>
        
        {/* Powder blue front panel */}
        <mesh position={[-13.2, 1.05, 7.65]} castShadow>
          <boxGeometry args={[0.12, 3.8, 4.55]} />
          <meshStandardMaterial color={COLORS.facadeSecondary} />
        </mesh>
        
        {/* Gold vertical trim */}
        <mesh position={[-13.15, 1.05, 7.65]} castShadow>
          <boxGeometry args={[0.08, 3.6, 0.3]} />
          <meshStandardMaterial 
            color={COLORS.gold} 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* ===== CORNER CONNECTION PIECE (L-junction) ===== */}
      <group>
        {/* Fill the corner gap nicely */}
        <mesh position={[-13.95, 0, 24.25]} castShadow receiveShadow>
          <boxGeometry args={[2.5, 6.5, 2.5]} />
          <meshStandardMaterial color={COLORS.facadeMain} />
        </mesh>
        
        {/* Corner countertop */}
        <mesh position={[-14, 3.35, 24.5]} castShadow>
          <boxGeometry args={[2.7, 0.2, 2.7]} />
          <meshStandardMaterial 
            color={"#ffffff"} 
            metalness={0.8} 
            roughness={0.2}
          />
        </mesh>
        
        {/* Diagonal Art Deco corner accent */}
        {/* <mesh position={[-12.9, 0, 25.1]} rotation={[0, -Math.PI / 4, 0]} castShadow>
          <boxGeometry args={[2.2, 6.3, 0.12]} />
          <meshStandardMaterial color={COLORS.facadeAccent} />
        </mesh> */}
      </group>

     
      {/* ===== NEON "SNACKS" SIGN ===== */}
      <group position={[-10, 14.5, 15]} rotation={[0, Math.PI / 2, 0]}>
        {/* Sign backing - cream color */}
        <mesh castShadow>
          <boxGeometry args={[7, 1.5, 0.3]} />
          <meshStandardMaterial color={COLORS.signBackground} />
        </mesh>
        {/* Gold frame */}
        <mesh position={[0, 0, 0.16]}>
          <boxGeometry args={[7.3, 1.5, 0.05]} />
          <meshStandardMaterial 
            color={COLORS.gold} 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>
        {/* Inner frame - coral pink */}
        <mesh position={[0, 0, 0.12]}>
          <boxGeometry args={[6.8, 1.8, 0.05]} />
          <meshStandardMaterial color={COLORS.facadeThird} />
        </mesh>
        {/* Neon text */}
        <Text
          position={[0, 0, 0.25]}
          font="/fonts/Limelight-Regular.ttf"
          fontSize={1}
          color="#ff6b9d"
          anchorX="center"
          anchorY="middle"
          userData={{ skipSnapshot: true }}
        >
          SNACKS
          <meshStandardMaterial 
            color="#ff6b9d"
            emissive="#ff6b9d"
            emissiveIntensity={1.5}
          />
        </Text>
      </group>

      {/* ===== MENU BOARD (on wall behind counter) ===== */}
      <group position={[-23.5, 12, 15]} rotation={[0, Math.PI / 2, 0]}>
        {/* Main board - cream background */}
        <mesh castShadow>
          <boxGeometry args={[10, 10, 0.3]} />
          <meshStandardMaterial color={COLORS.signBackground} />
        </mesh>
        
        {/* Art Deco geometric frame - gold outer */}
        <mesh position={[0, 0, 0.16]}>
          <boxGeometry args={[10.4, 10.4, 0.05]} />
          <meshStandardMaterial 
            color={"#ffffff"} 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>
        
        {/* Inner decorative border - mint green */}
        <mesh position={[0, 0, 0.14]}>
          <boxGeometry args={[9.6, 9.6, 0.05]} />
          <meshStandardMaterial color={COLORS.facadeAccent} />
        </mesh>
        
        {/* Inner cream panel */}
        <mesh position={[0, 0, 0.15]}>
          <boxGeometry args={[9, 9, 0.05]} />
          <meshStandardMaterial color={COLORS.signBackground} />
        </mesh>

        {/* Title with decorative elements */}
        <Text
          position={[0, 3.8, 0.2]}
          font="/fonts/Limelight-Regular.ttf"
          fontSize={0.9}
          color={COLORS.darkAccent}
          anchorX="center"
          anchorY="middle"
          userData={{ skipSnapshot: true }}
        >
          ★ OUR MENU ★
        </Text>
        
        {/* Decorative line under title */}
        <mesh position={[0, 3.2, 0.18]}>
          <boxGeometry args={[6, 0.08, 0.02]} />
          <meshStandardMaterial 
            color={COLORS.gold} 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>

        {/* Menu items */}
        <Text
          position={[0, 2.2, 0.2]}
          font="/fonts/Limelight-Regular.ttf"
          fontSize={0.55}
          color={COLORS.darkAccent}
          anchorX="center"
          anchorY="middle"
          userData={{ skipSnapshot: true }}
        >
          Popcorn .............. $5
        </Text>
        <Text
          position={[0, 1.2, 0.2]}
          font="/fonts/Limelight-Regular.ttf"
          fontSize={0.55}
          color={COLORS.darkAccent}
          anchorX="center"
          anchorY="middle"
          userData={{ skipSnapshot: true }}
        >
          Large Drink .......... $4
        </Text>
        <Text
          position={[0, 0.2, 0.2]}
          font="/fonts/Limelight-Regular.ttf"
          fontSize={0.55}
          color={COLORS.darkAccent}
          anchorX="center"
          anchorY="middle"
          userData={{ skipSnapshot: true }}
        >
          Candy ................ $3
        </Text>
        <Text
          position={[0, -0.8, 0.2]}
          font="/fonts/Limelight-Regular.ttf"
          fontSize={0.55}
          color={COLORS.darkAccent}
          anchorX="center"
          anchorY="middle"
          userData={{ skipSnapshot: true }}
        >
          Nachos ............... $6
        </Text>
        
        {/* Decorative separator */}
        <mesh position={[0, -1.6, 0.18]}>
          <boxGeometry args={[5, 0.06, 0.02]} />
          <meshStandardMaterial 
            color={COLORS.gold} 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>
        
        <Text
          position={[0, -2.3, 0.2]}
          font="/fonts/Limelight-Regular.ttf"
          fontSize={0.6}
          color={COLORS.facadeThird}
          anchorX="center"
          anchorY="middle"
          userData={{ skipSnapshot: true }}
        >
          COMBO DEAL - $10
        </Text>
        <Text
          position={[0, -3.2, 0.2]}
          font="/fonts/Limelight-Regular.ttf"
          fontSize={0.4}
          color={COLORS.roof}
          anchorX="center"
          anchorY="middle"
          userData={{ skipSnapshot: true }}
        >
          Popcorn + Drink + Candy
        </Text>
      </group>

      {/* ===== SUBTLE UNDER-COUNTER LIGHTING ===== */}
      
      {/* Gold accent light strip - back counter */}
      <mesh position={[-12.85, -3.2, 15]}>
        <boxGeometry args={[0.05, 0.05, 19]} />
        <meshStandardMaterial 
          color={COLORS.gold}
          emissive={COLORS.gold}
          emissiveIntensity={0.5}
        />
      </mesh>
      
      {/* Gold accent light strip - front counter */}
      <mesh position={[-20, -3.2, 25.7]}>
        <boxGeometry args={[9, 0.05, 0.05]} />
        <meshStandardMaterial 
          color={COLORS.gold}
          emissive={COLORS.gold}
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}

export default ConcessionCounter;
