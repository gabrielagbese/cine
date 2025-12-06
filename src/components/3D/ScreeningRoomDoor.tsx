/**
 * ScreeningRoomDoor - Art Deco cinema door with porthole window
 * Uses CSG for actual porthole subtraction
 * Based on reference image with mustard/gold color, circular window with grilles,
 * illuminated "CINEMA" sign, door closer, and lever handle
 */

import { Base, Geometry, Subtraction } from "@react-three/csg";
import { Text } from "@react-three/drei";

// Door colors matching the reference image
const DOOR_COLORS = {
  door: "#c4a035",        // Mustard/gold color
  doorDark: "#8b7025",    // Darker shade for depth
  frame: "#3d3d3d",       // Dark frame
  handle: "#2a2a2a",      // Dark metal handle
  grille: "#1a1a1a",      // Black grille lines
  signBox: "#f5f5f0",     // Off-white sign background
  signText: "#2d2d2d",    // Dark text
};

interface ScreeningRoomDoorProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

export function ScreeningRoomDoor({ 
  position = [0, 0, 0], 
  rotation = [0, 0, 0],
  scale = 1 
}: ScreeningRoomDoorProps) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Door Frame */}
      {/* <mesh position={[0, 4.5, -0.15]} castShadow>
        <boxGeometry args={[7.5, 10, 0.3]} />
        <meshStandardMaterial color={DOOR_COLORS.frame} />
      </mesh> */}

      {/* Main Door Panel with Porthole Subtraction */}
      <mesh position={[0, 4.5, 0]} castShadow receiveShadow>
        <Geometry>
          {/* Base door panel */}
          <Base>
            <boxGeometry args={[6.5, 9.5, 0.4]} />
          </Base>
          {/* Subtract circular porthole */}
          <Subtraction position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.4, 1.4, 0.6, 32]} />
          </Subtraction>
        </Geometry>
        <meshStandardMaterial color={DOOR_COLORS.door} />
      </mesh>

      {/* Porthole outer ring (decorative) */}
      {/* <mesh position={[0, 5, 0.15]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[1.5, 0.15, 16, 32]} />
        <meshStandardMaterial color={DOOR_COLORS.doorDark} />
      </mesh> */}

      {/* Dark backing behind porthole (simulates depth) */}
      {/* <mesh position={[0, 5, -0.25]} castShadow>
        <cylinderGeometry args={[1.35, 1.35, 0.1, 32]} />
        <meshStandardMaterial color="#050505" />
      </mesh> */}

      {/* Vertical grille lines inside porthole */}
      {/* {[-0.9, -0.45, 0, 0.45, 0.9].map((x, idx) => (
        <mesh key={`grille-${idx}`} position={[x, 5, 0]} castShadow>
          <boxGeometry args={[0.08, 2.6, 0.08]} />
          <meshStandardMaterial color={DOOR_COLORS.grille} />
        </mesh>
      ))} */}

      {/* Door Edge Bevel (left) */}
      <mesh position={[-3.15, 4.5, 0]} castShadow>
        <boxGeometry args={[0.2, 9.5, 0.45]} />
        <meshStandardMaterial color={DOOR_COLORS.doorDark} />
      </mesh>

      {/* Door Edge Bevel (right) */}
      <mesh position={[3.15, 4.5, 0]} castShadow>
        <boxGeometry args={[0.2, 9.5, 0.45]} />
        <meshStandardMaterial color={DOOR_COLORS.doorDark} />
      </mesh>

      {/* ===== DOOR HANDLE (FRONT) ===== */}
      <group position={[2.2, 4, 0.25]}>
        {/* Handle base plate */}
        <mesh castShadow>
          <boxGeometry args={[0.4, 0.8, 0.1]} />
          <meshStandardMaterial color={DOOR_COLORS.handle} metalness={0.8} roughness={0.3} />
        </mesh>
        
        {/* Lever handle */}
        <mesh position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 1, 16]} />
          <meshStandardMaterial color={DOOR_COLORS.handle} metalness={0.8} roughness={0.3} />
        </mesh>
        
        {/* Handle end cap */}
        <mesh position={[0, 0, 0.7]} castShadow>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color={DOOR_COLORS.handle} metalness={0.8} roughness={0.3} />
        </mesh>
      </group>

      {/* ===== DOOR HANDLE (BACK) ===== */}
      <group position={[2.2, 4, -0.25]}>
        {/* Handle base plate */}
        <mesh castShadow>
          <boxGeometry args={[0.4, 0.8, 0.1]} />
          <meshStandardMaterial color={DOOR_COLORS.handle} metalness={0.8} roughness={0.3} />
        </mesh>
        
        {/* Lever handle - pointing backwards */}
        <mesh position={[0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 1, 16]} />
          <meshStandardMaterial color={DOOR_COLORS.handle} metalness={0.8} roughness={0.3} />
        </mesh>
        
        {/* Handle end cap */}
        <mesh position={[0, 0, -0.7]} castShadow>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color={DOOR_COLORS.handle} metalness={0.8} roughness={0.3} />
        </mesh>
      </group>

      {/* ===== DOOR CLOSER MECHANISM ===== */}
      <group position={[1.5, 9, 0.3]}>
        {/* Main body */}
        <mesh castShadow>
          <boxGeometry args={[1.8, 0.5, 0.4]} />
          <meshStandardMaterial color={DOOR_COLORS.handle} metalness={0.6} roughness={0.4} />
        </mesh>
        
        {/* Arm section */}
        <mesh position={[1.3, 0, 0]} rotation={[0, 0, -0.3]} castShadow>
          <boxGeometry args={[1, 0.15, 0.15]} />
          <meshStandardMaterial color={DOOR_COLORS.handle} metalness={0.6} roughness={0.4} />
        </mesh>
        
        {/* Mounting bracket */}
        <mesh position={[2, -0.3, -0.1]} castShadow>
          <boxGeometry args={[0.3, 0.6, 0.2]} />
          <meshStandardMaterial color={DOOR_COLORS.handle} metalness={0.6} roughness={0.4} />
        </mesh>
      </group>

      {/* ===== ILLUMINATED "CINEMA" SIGN ===== */}
      <group position={[0, 10.5, 0.3]}>
        {/* Sign box - capsule shape approximated with rounded box */}
        <mesh castShadow>
          <boxGeometry args={[5, 1, 0.5]} />
          <meshStandardMaterial 
            color={DOOR_COLORS.signBox}
            emissive={DOOR_COLORS.signBox}
            emissiveIntensity={0.8}
          />
        </mesh>
        
        {/* Rounded end caps */}
        <mesh position={[-2.5, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.5, 0.5, 0.5, 16]} />
          <meshStandardMaterial 
            color={DOOR_COLORS.signBox}
            emissive={DOOR_COLORS.signBox}
            emissiveIntensity={0.8}
          />
        </mesh>
        <mesh position={[2.5, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.5, 0.5, 0.5, 16]} />
          <meshStandardMaterial 
            color={DOOR_COLORS.signBox}
            emissive={DOOR_COLORS.signBox}
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Sign mounting bracket (arm) */}
        <mesh position={[1.5, -0.7, -0.2]} rotation={[0, 0, -0.4]} castShadow>
          <boxGeometry args={[1.5, 0.15, 0.15]} />
          <meshStandardMaterial color={DOOR_COLORS.handle} metalness={0.6} roughness={0.4} />
        </mesh>
        
        {/* Wall mount */}
        <mesh position={[2.3, -1.3, -0.3]} castShadow>
          <boxGeometry args={[0.6, 0.3, 0.3]} />
          <meshStandardMaterial color={DOOR_COLORS.handle} metalness={0.6} roughness={0.4} />
        </mesh>

        {/* CINEMA text */}
        <Text
          position={[0, 0, 0.3]}
          font="/fonts/Limelight-Regular.ttf"
          fontSize={0.55}
          color={DOOR_COLORS.signText}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.3}
          userData={{ skipSnapshot: true }}
        >
          CINEMA
        </Text>
      </group>

      {/* Point light from the sign to illuminate the door */}
      <pointLight
        position={[0, 10, 1]}
        intensity={15}
        distance={8}
        decay={2}
        color="#fff5e1"
        castShadow
      />
    </group>
  );
}

export default ScreeningRoomDoor;
