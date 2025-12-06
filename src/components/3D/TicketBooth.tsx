import { Geometry, Base, Subtraction } from '@react-three/csg';

// Color constants matching Experience.tsx
const COLORS = {
    facadeMain: "#f5e6d3", // Warm neutral cream (main facade walls)
    facadeAccent: "#a8d5ba", // Soft mint green (pilasters, trim)
    facadeThird: "#f4a6b8", // Soft coral pink (door frame, grilles)
    signBackground: "#fff5e1", // Light cream
};

export const TicketBooth = ({ position }: { position: [number, number, number] }) => {
    return (
        <group position={position}>
            {/* Dark base/plinth */}
            <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
                <boxGeometry args={[8, 1, 10]} />
                <meshStandardMaterial color="#2a2a2a" />
            </mesh>
            
            {/* Main booth body - CARVED using CSG like the building */}
            <mesh position={[0, 5.5, 0]} castShadow receiveShadow>
                <Geometry>
                    <Base>
                        <boxGeometry args={[7, 9, 10]} />
                    </Base>
                    {/* Hollow out the inside - like the building interior */}
                    <Subtraction position={[0, 0.5, 0]}>
                        <boxGeometry args={[6.3, 8.5, 9.3]} />
                    </Subtraction>
                    {/* Window opening - FRONT */}
                    <Subtraction position={[0, 1.5, 5]}>
                        <boxGeometry args={[5.5, 4, 1]} />
                    </Subtraction>
                    {/* Window opening - LEFT SIDE */}
                    <Subtraction position={[-3.5, 1.5, 0]}>
                        <boxGeometry args={[1, 4, 8.5]} />
                    </Subtraction>
                    {/* Window opening - RIGHT SIDE */}
                    <Subtraction position={[3.5, 1.5, 0]}>
                        <boxGeometry args={[1, 4, 8.5]} />
                    </Subtraction>
                    {/* Window opening - BACK */}
                    <Subtraction position={[0, 1.5, -5]}>
                        <boxGeometry args={[5.5, 4, 1]} />
                    </Subtraction>
                </Geometry>
                <meshStandardMaterial color={COLORS.signBackground} />
            </mesh>
            
            {/* Lower decorative panel - FRONT - coral pink */}
            <mesh position={[0, 2, 5.01]} castShadow>
                <boxGeometry args={[7.1, 2.5, 0.05]} />
                <meshStandardMaterial color={COLORS.facadeThird} />
            </mesh>
            
            {/* Mint green accent stripes - FRONT lower panel */}
            <mesh position={[-2, 2, 5.02]} castShadow>
                <boxGeometry args={[0.4, 2.2, 0.06]} />
                <meshStandardMaterial color={COLORS.facadeAccent} />
            </mesh>
            <mesh position={[2, 2, 5.02]} castShadow>
                <boxGeometry args={[0.4, 2.2, 0.06]} />
                <meshStandardMaterial color={COLORS.facadeAccent} />
            </mesh>
            
            {/* Transaction counter ledge - wood tone - FRONT */}
            <mesh position={[0, 3.5, 5.15]} castShadow>
                <boxGeometry args={[7.5, 0.4, 1.2]} />
                <meshStandardMaterial color="#b8936f" metalness={0.2} roughness={0.8} />
            </mesh>
            
            {/* GLASS WINDOWS - FRONT - aligned with opening */}
            <mesh position={[0, 7, 5.01]} receiveShadow>
                <boxGeometry args={[5.5, 4, 0.08]} />
                <meshPhysicalMaterial 
                    color="#d0e8ff"
                    transparent={true}
                    opacity={1}
                    metalness={0.2}
                    roughness={0.05}
                    transmission={0.65}
                    thickness={0.3}
                    reflectivity={0.75}
                    clearcoat={1}
                    clearcoatRoughness={0.05}
                    ior={1.5}
                />
            </mesh>
            
            {/* Window frame - FRONT */}
            <mesh position={[0, 7, 5.03]} castShadow>
                <Geometry>
                    <Base>
                        <boxGeometry args={[5.8, 4.3, 0.1]} />
                    </Base>
                    <Subtraction>
                        <boxGeometry args={[5.4, 3.8, 0.2]} />
                    </Subtraction>
                </Geometry>
                <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
            </mesh>
            
            {/* GLASS WINDOWS - LEFT SIDE - aligned with opening */}
            <mesh position={[-3.5, 7, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
                <boxGeometry args={[8.5, 4, 0.08]} />
                <meshPhysicalMaterial 
                    color="#d0e8ff"
                    transparent={true}
                    opacity={1}
                    metalness={0.2}
                    roughness={0.05}
                    transmission={0.65}
                    thickness={0.3}
                    reflectivity={0.75}
                    clearcoat={1}
                    clearcoatRoughness={0.05}
                    ior={1.5}
                />
            </mesh>
            
            {/* Window frame - LEFT SIDE */}
            <mesh position={[-3.51, 7, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
                <Geometry>
                    <Base>
                        <boxGeometry args={[8.8, 4.3, 0.1]} />
                    </Base>
                    <Subtraction>
                        <boxGeometry args={[8.4, 3.8, 0.2]} />
                    </Subtraction>
                </Geometry>
                <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
            </mesh>
            
            {/* GLASS WINDOWS - RIGHT SIDE - aligned with opening */}
            <mesh position={[3.5, 7, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
                <boxGeometry args={[8.5, 4, 0.08]} />
                <meshPhysicalMaterial 
                    color="#d0e8ff"
                    transparent={true}
                    opacity={1}
                    metalness={0.2}
                    roughness={0.05}
                    transmission={0.65}
                    thickness={0.3}
                    reflectivity={0.75}
                    clearcoat={1}
                    clearcoatRoughness={0.05}
                    ior={1.5}
                />
            </mesh>
            
            {/* Window frame - RIGHT SIDE */}
            <mesh position={[3.51, 7, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
                <Geometry>
                    <Base>
                        <boxGeometry args={[8.8, 4.3, 0.1]} />
                    </Base>
                    <Subtraction>
                        <boxGeometry args={[8.4, 3.8, 0.2]} />
                    </Subtraction>
                </Geometry>
                <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
            </mesh>
            
            {/* GLASS WINDOWS - BACK - aligned with opening */}
            <mesh position={[0, 7, -5]} rotation={[0, Math.PI, 0]} receiveShadow>
                <boxGeometry args={[5.5, 4, 0.08]} />
                <meshPhysicalMaterial 
                    color="#d0e8ff"
                    transparent={true}
                    opacity={1}
                    metalness={0.2}
                    roughness={0.05}
                    transmission={0.65}
                    thickness={0.3}
                    reflectivity={0.75}
                    clearcoat={1}
                    clearcoatRoughness={0.05}
                    ior={1.5}
                />
            </mesh>
            
            {/* Window frame - BACK */}
            <mesh position={[0, 7, -5.01]} rotation={[0, Math.PI, 0]} castShadow>
                <Geometry>
                    <Base>
                        <boxGeometry args={[5.8, 4.3, 0.1]} />
                    </Base>
                    <Subtraction>
                        <boxGeometry args={[5.4, 3.8, 0.2]} />
                    </Subtraction>
                </Geometry>
                <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
            </mesh>
            
            {/* INTERIOR FURNISHINGS */}
            {/* Ticket desk/counter */}
            
            
            {/* Top decorative canopy - coral pink */}
            <mesh position={[0, 10.3, 0]} castShadow>
                <boxGeometry args={[8.5, 0.5, 10.5]} />
                <meshStandardMaterial color={COLORS.facadeThird} />
            </mesh>
            
            {/* Upper trim layer */}
            <mesh position={[0, 10.7, 0]} castShadow>
                <boxGeometry args={[9, 0.3, 11]} />
                <meshStandardMaterial color={COLORS.facadeThird} />
            </mesh>
        </group>
    );
};
