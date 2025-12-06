import { Text } from '@react-three/drei';

// Color constants matching Experience.tsx
const COLORS = {
    facadeThird: "#f4a6b8", // Soft coral pink
    facadeSecondary: "#b8d8e8", // Powder blue
    signBackground: "#fff5e1", // Light cream
    cylinderTop: "#f4c2a6", // Peachy pastel
};

interface CinemaMarqueeProps {
    position: [number, number, number];
}

export const CinemaMarquee = ({ position }: CinemaMarqueeProps) => {
    return (
        <group position={position}>
            {/* RECTANGULAR BORDER LAYERS */}
            {/* OUTER BORDER LAYER - Coral pink */}
            <mesh position={[0, -1, -0.1]}>
                <boxGeometry args={[8.6, 16.6, 0.25]} />
                <meshStandardMaterial 
                    color={COLORS.facadeThird}
                    emissive={COLORS.facadeThird}
                    emissiveIntensity={1.5}
                    metalness={0.3}
                    roughness={0.2}
                />
            </mesh>

            {/* MIDDLE BORDER LAYER - Cream/gold */}
            <mesh position={[0, -1, 0]}>
                <boxGeometry args={[8.2, 16.2, 0.25]} />
                <meshStandardMaterial 
                    color={COLORS.signBackground}
                    emissive={COLORS.cylinderTop}
                    emissiveIntensity={0.8}
                    metalness={0.5}
                    roughness={0.2}
                />
            </mesh>

            {/* INNER BORDER LAYER - Powder blue accent */}
            <mesh position={[0, -1, 0.1]}>
                <boxGeometry args={[8, 16, 0.25]} />
                <meshStandardMaterial 
                    color={COLORS.facadeSecondary}
                    emissive={COLORS.facadeSecondary}
                    emissiveIntensity={1.2}
                    metalness={0.3}
                    roughness={0.2}
                />
            </mesh>
            
            {/* Dark inner background - main rectangle */}
            <mesh position={[0, -0.5, 0.25]}>
                <boxGeometry args={[6.8, 14, 0.15]} />
                <meshStandardMaterial 
                    color="#2a2a2a"
                    emissive="#1a1a1a"
                    emissiveIntensity={0.3}
                />
            </mesh>

            {/* SEMICIRCULAR TOP LAYERS - grouped together */}
            <group rotation={[0, Math.PI / 2, 0]}>
                {/* OUTER BORDER LAYER - Coral pink semicircle */}
            <mesh position={[0, 7, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[4.3, 4.3, 0.25, 32, 1, false, 0, Math.PI]} />
                <meshStandardMaterial 
                    color={COLORS.facadeThird}
                    emissive={COLORS.facadeThird}
                    emissiveIntensity={1.5}
                    metalness={0.3}
                    roughness={0.2}
                />
            </mesh>

            {/* MIDDLE BORDER LAYER - Cream/gold semicircle */}
            <mesh position={[-0.05, 7, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[4.1, 4.1, 0.25, 32, 1, false, 0, Math.PI]} />
                <meshStandardMaterial 
                    color={COLORS.signBackground}
                    emissive={COLORS.cylinderTop}
                    emissiveIntensity={0.8}
                    metalness={0.5}
                    roughness={0.2}
                />
            </mesh>

            {/* INNER BORDER LAYER - Powder blue semicircle */}
            <mesh position={[-0.1, 7, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[4, 4, 0.25, 32, 1, false, 0, Math.PI]} />
                <meshStandardMaterial 
                    color={COLORS.facadeSecondary}
                    emissive={COLORS.facadeSecondary}
                    emissiveIntensity={1.2}
                    metalness={0.3}
                    roughness={0.2}
                />
            </mesh>

            {/* Dark inner background - rounded top semicircle */}
            <mesh position={[-0.2, 6.5, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[3.4, 3.4, 0.15, 32, 1, false, 0, Math.PI]} />
                <meshStandardMaterial 
                    color="#2a2a2a"
                    emissive="#1a1a1a"
                    emissiveIntensity={0.3}
                />
            </mesh>
            </group>

            {/* DECORATIVE SIDE COLUMNS - Left (brass/gold finish) */}
            <group position={[-5, -1, 0]}>
                {/* Main column tube */}
                <mesh position={[0, 0, 0.15]}>
                    <cylinderGeometry args={[0.25, 0.25, 16, 16]} />
                    <meshStandardMaterial 
                        color="#d4a373"
                        emissive="#d4a373"
                        emissiveIntensity={0.8}
                        metalness={0.7}
                        roughness={0.2}
                    />
                </mesh>
                {/* Decorative bands on column */}
                {[-6, -2, 2, 6].map((y, i) => (
                    <mesh key={i} position={[0, y, 0.15]}>
                        <cylinderGeometry args={[0.35, 0.35, 0.4, 16]} />
                        <meshStandardMaterial 
                            color={COLORS.cylinderTop}
                            emissive={COLORS.cylinderTop}
                            emissiveIntensity={1}
                            metalness={0.8}
                            roughness={0.15}
                        />
                    </mesh>
                ))}
            </group>

            {/* DECORATIVE SIDE COLUMNS - Right (brass/gold finish) */}
            <group position={[5, -1, 0]}>
                {/* Main column tube */}
                <mesh position={[0, 0, 0.15]}>
                    <cylinderGeometry args={[0.25, 0.25, 16, 16]} />
                    <meshStandardMaterial 
                        color="#d4a373"
                        emissive="#d4a373"
                        emissiveIntensity={0.8}
                        metalness={0.7}
                        roughness={0.2}
                    />
                </mesh>
                {/* Decorative bands on column */}
                {[-6, -2, 2, 6].map((y, i) => (
                    <mesh key={i} position={[0, y, 0.15]}>
                        <cylinderGeometry args={[0.35, 0.35, 0.4, 16]} />
                        <meshStandardMaterial 
                            color={COLORS.cylinderTop}
                            emissive={COLORS.cylinderTop}
                            emissiveIntensity={1}
                            metalness={0.8}
                            roughness={0.15}
                        />
                    </mesh>
                ))}
            </group>

            {/* DECORATIVE MARQUEE BULBS - positioned inward on dark background */}
            {/* Left side vertical bulbs - along inner edge */}
            {[-7.3, -6.4, -5.5, -4.6, -3.7, -2.8, -1.9, -1.0, -0.1, 0.8, 1.7, 2.6, 3.5, 4.4, 5.3].map((y, i) => (
                <mesh key={`left-${i}`} position={[-3.0, y+0.3, 0.35]}>
                    <sphereGeometry args={[0.16, 12, 12]} />
                    <meshStandardMaterial 
                        color={COLORS.cylinderTop}
                        emissive={COLORS.cylinderTop}
                        emissiveIntensity={2.5}
                        metalness={0.5}
                        roughness={0.15}
                    />
                </mesh>
            ))}

            {/* Right side vertical bulbs - along inner edge */}
            {[-7.3, -6.4, -5.5, -4.6, -3.7, -2.8, -1.9, -1.0, -0.1, 0.8, 1.7, 2.6, 3.5, 4.4, 5.3].map((y, i) => (
                <mesh key={`right-${i}`} position={[3.0, y+0.3, 0.35]}>
                    <sphereGeometry args={[0.16, 12, 12]} />
                    <meshStandardMaterial 
                        color={COLORS.cylinderTop}
                        emissive={COLORS.cylinderTop}
                        emissiveIntensity={2.5}
                        metalness={0.5}
                        roughness={0.15}
                    />
                </mesh>
            ))}

            {/* Bottom horizontal bulbs - along inner edge */}
            {[-3, -2, -1, 0, 1, 2, 3].map((x, i) => (
                <mesh key={`bottom-${i}`} position={[x, -7.1, 0.35]}>
                    <sphereGeometry args={[0.16, 12, 12]} />
                    <meshStandardMaterial 
                        color={COLORS.cylinderTop}
                        emissive={COLORS.cylinderTop}
                        emissiveIntensity={2.5}
                        metalness={0.5}
                        roughness={0.15}
                    />
                </mesh>
            ))}

            {/* Curved top arch bulbs - along inner dark background curve */}
            {Array.from({ length: 14 }, (_, i) => {
                const angle = (i / 13) * Math.PI; // 0 to π for half circle
                const radius = 3.0; // Inward from edget
                const x = Math.cos(angle) * radius;
                const y = 6.5 + Math.sin(angle) * radius;
                return (
                    <mesh key={`arch-${i}`} position={[x, y, 0.4]}>
                        <sphereGeometry args={[0.16, 12, 12]} />
                        <meshStandardMaterial 
                            color={COLORS.cylinderTop}
                            emissive={COLORS.cylinderTop}
                            emissiveIntensity={2.5}
                            metalness={0.5}
                            roughness={0.15}
                        />
                    </mesh>
                );
            })}

            {/* Vertical "CINEMA" text - stacked letters - EXTRA BOLD */}
            {['C', 'I', 'N', 'E', 'M', 'A'].map((letter, index) => (
                <group key={letter} position={[0, 7 - index * 2.5, 0.4]}>
                    <Text
                        fontSize={2.2}
                        color={COLORS.signBackground}
                        anchorX="center"
                        anchorY="middle"
                        fontWeight="bold"
                        strokeWidth="2%"
                        strokeColor="#ffffff"
                        outlineWidth="3%"
                        outlineColor={COLORS.facadeThird}
                        userData={{ skipSnapshot: true }}
                    >
                        {letter}
                        <meshStandardMaterial 
                            color={COLORS.signBackground}
                            emissive={COLORS.signBackground}
                            emissiveIntensity={2.5}
                            toneMapped={false}
                        />
                    </Text>
                </group>
            ))}
        </group>
    );
};
