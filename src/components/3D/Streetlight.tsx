interface StreetlightProps {
    position: [number, number, number];
    rotation?: [number, number, number];
}

export function Streetlight({ position, rotation }: StreetlightProps) {
    return (
        <group position={position} rotation={rotation} scale={2.8}>
            {/* POLE SECTION */}
            <group name="pole">
                {/* Pole base */}
                <mesh position={[0, 0.3, 0]} castShadow>
                    <cylinderGeometry args={[0.15, 0.2, 0.6, 8]} />
                    <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
                </mesh>
                
                {/* Main pole */}
                <mesh position={[0, 3, 0]} castShadow>
                    <cylinderGeometry args={[0.08, 0.1, 5, 8]} />
                    <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.3} />
                </mesh>
                
                {/* Ornamental band - lower */}
                <mesh position={[0, 5.2, 0]} castShadow>
                    <torusGeometry args={[0.12, 0.03, 8, 12]} />
                    <meshStandardMaterial color="#3a3a3a" metalness={0.9} roughness={0.1} />
                </mesh>
                
                {/* Top part of pole */}
                <mesh position={[0, 5.6, 0]} castShadow>
                    <cylinderGeometry args={[0.1, 0.08, 0.4, 8]} />
                    <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
                </mesh>
                
                {/* Ornamental band - upper */}
                <mesh position={[0, 5.85, 0]} castShadow>
                    <torusGeometry args={[0.13, 0.025, 8, 12]} />
                    <meshStandardMaterial color="#3a3a3a" metalness={0.9} roughness={0.1} />
                </mesh>
            </group>

            {/* DECORATIVE FINIAL TOP */}
            <group name="finial">
                {/* Decorative finial sphere */}
                <mesh position={[0, 6.1, 0]} castShadow>
                    <sphereGeometry args={[0.12, 12, 12]} />
                    <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.1} />
                </mesh>
                
                {/* Decorative finial cone */}
                <mesh position={[0, 6.3, 0]} castShadow>
                    <coneGeometry args={[0.08, 0.25, 8]} />
                    <meshStandardMaterial color="#3a3a3a" metalness={0.9} roughness={0.1} />
                </mesh>
            </group>
            
            {/* CONNECTING ARM */}
            <group name="arm">
                {/* Main horizontal arm - properly oriented */}
                <mesh position={[0, 5.75, 0.8]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                    <cylinderGeometry args={[0.06, 0.08, 1.6, 8]} />
                    <meshStandardMaterial color="#1a1a1a" metalness={0.7} roughness={0.3} />
                </mesh>
            </group>
            
            {/* LANTERN HOUSING */}
            <group name="lantern" position={[0, 1, 1.6]} scale={0.75}>
                {/* Canopy top - multi-layered */}
                <group name="canopy">
                    <mesh position={[0, 6.0, 0]} castShadow>
                        <cylinderGeometry args={[0.5, 0.4, 0.15, 8]} />
                        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
                    </mesh>
                    <mesh position={[0, 6.1, 0]} castShadow>
                        <coneGeometry args={[0.5, 0.3, 8]} />
                        <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.1} />
                    </mesh>
                    
                    {/* Decorative finial on lantern top */}
                    <mesh position={[0, 6.3, 0]} castShadow>
                        <sphereGeometry args={[0.08, 8, 8]} />
                        <meshStandardMaterial color="#3a3a3a" metalness={0.9} roughness={0.1} />
                    </mesh>
                </group>
                
                {/* Glass housing and frame */}
                <group name="glass-housing">
                    {/* Main lantern housing - glass panels */}
                    <mesh position={[0, 5.4, 0]} castShadow receiveShadow>
                        <cylinderGeometry args={[0.35, 0.35, 1.2, 6]} />
                        <meshPhysicalMaterial 
                            color="#ffffff"
                            transparent={true}
                            opacity={0.3}
                            metalness={0.1}
                            roughness={0.1}
                            transmission={0.9}
                            thickness={0.5}
                        />
                    </mesh>
                    
                    {/* Lantern metal frame - vertical bars */}
                    {[0, 1, 2, 3, 4, 5].map((i) => {
                        const angle = (i / 6) * Math.PI * 2;
                        const x = Math.cos(angle) * 0.35;
                        const z = Math.sin(angle) * 0.35;
                        return (
                            <mesh key={`frame-${i}`} position={[x, 5.4, z]} castShadow>
                                <cylinderGeometry args={[0.02, 0.02, 1.2, 6]} />
                                <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
                            </mesh>
                        );
                    })}
                    
                    {/* Horizontal decorative bands on lantern */}
                    <mesh position={[0, 5.95, 0]} castShadow>
                        <torusGeometry args={[0.37, 0.02, 8, 16]} />
                        <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.1} />
                    </mesh>
                    <mesh position={[0, 4.85, 0]} castShadow>
                        <torusGeometry args={[0.37, 0.02, 8, 16]} />
                        <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.1} />
                    </mesh>
                </group>
                
                {/* Light bulb */}
                <group name="bulb">
                    {/* Light bulb inside lantern - single elegant bulb */}
                    <mesh position={[0, 5.4, 0]} castShadow>
                        <sphereGeometry args={[0.22, 16, 16]} />
                        <meshStandardMaterial 
                            color="#fff9e6" 
                            emissive="#ffebb3" 
                            emissiveIntensity={1.2}
                            metalness={0.1}
                            roughness={0.2}
                        />
                    </mesh>
                    
                    {/* Bulb filament effect - small inner glow */}
                    <mesh position={[0, 5.4, 0]}>
                        <sphereGeometry args={[0.08, 8, 8]} />
                        <meshStandardMaterial 
                            color="#ffdd88" 
                            emissive="#ffdd88" 
                            emissiveIntensity={2}
                        />
                    </mesh>
                </group>
                
                {/* Base/bottom */}
                <group name="base">
                    {/* Lantern base/bottom */}
                    <mesh position={[0, 4.75, 0]} castShadow>
                        <cylinderGeometry args={[0.4, 0.35, 0.15, 8]} />
                        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
                    </mesh>
                    
                    {/* Decorative bottom finial */}
                    <mesh position={[0, 4.6, 0]} castShadow>
                        <sphereGeometry args={[0.12, 12, 12]} />
                        <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.1} />
                    </mesh>
                    <mesh position={[0, 4.45, 0]} castShadow>
                        <coneGeometry args={[0.08, 0.2, 8]} />
                        <meshStandardMaterial color="#3a3a3a" metalness={0.9} roughness={0.1} />
                    </mesh>
                </group>
            </group>
        </group>
    );
}
