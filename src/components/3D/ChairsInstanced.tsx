import { Geometry, Base, Subtraction } from '@react-three/csg';
import { useSeatsStore } from '../../store/seatsStore';
import DeckShape from './DeckShape';
import { ThreeEvent } from '@react-three/fiber';

interface ChairPosition {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  seatId: string;
}

interface ChairsInstancedProps {
  chairs: ChairPosition[];
}

export default function ChairsInstanced({ chairs }: ChairsInstancedProps) {
  const selectedSeats = useSeatsStore((state) => state.selectedSeats);
  const selectSeat = useSeatsStore((state) => state.selectSeat);

  const handleChairClick = (e: ThreeEvent<MouseEvent>, seatId: string) => {
    e.stopPropagation();
    selectSeat(seatId);
  };

  return (
    <>
      {chairs.map((chair) => {
        const isSelected = selectedSeats.includes(chair.seatId);
        const cushionColor = isSelected ? '#FFD700' : '#8B1A1A';
        const emissiveIntensity = isSelected ? 0.5 : 0;

        return (
          <group 
            key={chair.seatId}
            position={chair.position} 
            rotation={chair.rotation || [0, 0, 0]}
            scale={chair.scale || [1, 1, 1]}
            onClick={(e) => handleChairClick(e, chair.seatId)}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              document.body.style.cursor = 'auto';
            }}
          >
            {/* Base/Legs */}
            <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.1, 0.2, 0.85]} />
              <meshStandardMaterial color="#222222" />
            </mesh>
            
            {/* Seat cushion - using DeckShape with noise texture */}
            <DeckShape 
              position={[0, 0.35, -0]} 
              rotation={[Math.PI / 2, 0, 0]}
              width={1} 
              height={0.75} 
              depth={0.3} 
              radius={0.1}
              color={cushionColor}
            >
              <meshStandardMaterial 
                color={cushionColor}
                emissive={cushionColor}
                emissiveIntensity={emissiveIntensity}
                roughness={0.9}
                onBeforeCompile={(shader) => {
                  shader.fragmentShader = shader.fragmentShader.replace(
                    '#include <color_fragment>',
                    `
                    #include <color_fragment>
                    // Simple noise function
                    float noise = fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5453);
                    diffuseColor.rgb *= (0.95 + noise * 0.1);
                    `
                  );
                }}
              />
            </DeckShape>
            
            {/* Backrest cushion - using DeckShape with noise texture */}
            <DeckShape 
              position={[0, 0.9, 0.15]} 
              rotation={[0, 0, 0]}
              width={0.95} 
              height={1.5} 
              depth={0.2} 
              radius={0.15}
              color={cushionColor}
            >
              <meshStandardMaterial 
                color={cushionColor}
                emissive={cushionColor}
                emissiveIntensity={emissiveIntensity}
                roughness={0.9}
                onBeforeCompile={(shader) => {
                  shader.fragmentShader = shader.fragmentShader.replace(
                    '#include <color_fragment>',
                    `
                    #include <color_fragment>
                    // Simple noise function
                    float noise = fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5453);
                    diffuseColor.rgb *= (0.95 + noise * 0.1);
                    `
                  );
                }}
              />
            </DeckShape>
            
            {/* Left armrest */}
            <mesh position={[-0.55, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.12, 1.5, 0.8]} />
              <meshStandardMaterial color="#444444" />
            </mesh>
            
            {/* Left armrest top */}
            <mesh position={[-0.55, 0.8, -0.025]} castShadow receiveShadow>
              <boxGeometry args={[0.15, 0.1, 0.8]} />
              <meshStandardMaterial color="#222222" />
            </mesh>
            
            {/* Right armrest */}
            <mesh position={[0.55, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.12, 1.5, 0.8]} />
              <meshStandardMaterial color="#444444" />
            </mesh>
            
            {/* Right armrest top */}
            <mesh position={[0.55, 0.8, -0.025]} castShadow receiveShadow>
              <boxGeometry args={[0.15, 0.1, 0.8]} />
              <meshStandardMaterial color="#222222" />
            </mesh>
            
            {/* Cup holder - hollow */}
            <mesh position={[0.55, 0.8, -0.5]} castShadow receiveShadow>
              <Geometry>
                <Base>
                  <cylinderGeometry args={[0.12, 0.12, 0.2, 32]} />
                </Base>
                <Subtraction>
                  <cylinderGeometry args={[0.10, 0.10, 0.25, 32]} />
                </Subtraction>
              </Geometry>
              <meshStandardMaterial color="#222222" />
            </mesh>
          </group>
        );
      })}
    </>
  );
}
