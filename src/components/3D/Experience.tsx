import { Addition, Base, Geometry, Subtraction } from "@react-three/csg";
import {
    Environment,
    OrbitControls,
    Text,
    useScroll,
    Sky,
    useTexture,
    Html,
} from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera, useCurrentSheet } from "@theatre/r3f";
import { val } from "@theatre/core";
import { ShadowProvider } from "./ShadowManager";
import { editable as e } from "@theatre/r3f";
import DeckShape from "./DeckShape";
import * as THREE from "three";
import Sidewalk from "./Sidewalk";
import Road from "./Road";
import { BuildingModel } from "./BuildingModel";
import { BuildingModel2 } from "./BuildingModel2";
import { BuildingModel3 } from "./BuildingModel3";
import { Streetlight } from "./Streetlight";
import { TicketBooth } from "./TicketBooth";
import { CinemaMarquee } from "./CinemaMarquee";
import Grass from "../grass-component/grass";
import { useEffect, useRef, useState } from "react";
import { useTheatreTextPatch } from "../../hooks/useTheatreTextPatch";
import InstancedClouds from "./InstancedClouds";
import { BuildingModel4 } from "./BuildingModel4";
import CinemaDoor from "./CinemaDoor";
import PopcornMachineSimple from "./PopcornMachineSimple";
import Fridge from "./Fridge";
import ChairsInstanced from "./ChairsInstanced";
import { chairPositions } from "./chairPositions";
import { useMoviesStore } from '../../store/moviesStore';
import { Payment } from "./Payment";
import { Dispenser } from "./Dispenser";
import { ConcessionCounter } from "./ConcessionCounter";
import { MoviePosters } from "./MoviePosters";
import { ScreeningRoomDoor } from "./ScreeningRoomDoor";
import { CinemaScreen } from "./CinemaScreen";

// Helper function to split movie title across 3 lines
function splitMovieTitle(title: string, maxCharsPerLine = 12): string[] {
  const words = title.split(' ');
  const lines: string[] = ['', '', ''];
  let currentLine = 0;

  for (const word of words) {
    if (currentLine >= 3) break; // Max 3 lines

    const testLine = lines[currentLine] ? `${lines[currentLine]} ${word}` : word;
    
    if (testLine.length <= maxCharsPerLine) {
      lines[currentLine] = testLine;
    } else if (currentLine < 2) {
      // Move to next line if available
      currentLine++;
      lines[currentLine] = word;
    } else {
      // Truncate with ellipsis on last line
      const availableSpace = maxCharsPerLine - lines[currentLine].length - 4; // -4 for " ..."
      if (availableSpace > 0) {
        lines[currentLine] += ' ' + word.substring(0, availableSpace) + '...';
      } else {
        lines[currentLine] = lines[currentLine].substring(0, maxCharsPerLine - 3) + '...';
      }
      break;
    }
  }

  return lines;
}

// 🎨 Wes Anderson Pastel Facade Colors ------------------
const COLORS = {
    facadeMain: "#e1d6c6", // Warm neutral cream (main facade walls)
    facadeAccent: "#a8d5ba", // Soft mint green (pilasters, trim) 
    facadeThird: "#f4a6b8", // Soft coral pink (door frame, grilles)
    facadeSecondary: "#b8d8e8", // Powder blue (back facade)
    pillars: "#e7b7c8", // Pink lavender
    roof: "#d4a373", // Soft muted brown
    signBackground: "#fff5e1", // Light cream
    cylinderTop: "#f4c2a6", // Peachy pastel
};

/**
 * ConcessionFloor - Textured floor for the concession hall
 * Uses interior tiles PBR textures for a classic cinema floor
 */
function ConcessionFloor() {
    // Load PBR textures for the tiled floor
    const textures = useTexture({
        map: '/textures/interior_tiles_diff_1k.jpg',
        aoMap: '/textures/interior_tiles_ao_1k.jpg',
        roughnessMap: '/textures/interior_tiles_arm_1k.jpg',
    });
    
    // Configure texture repeat for tiling effect (50x40 floor = 1.25 aspect ratio)
    Object.values(textures).forEach((texture) => {
        if (texture) {
            texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
            texture.repeat.set(10, 8); // Tile pattern repeat
        }
    });
    
    return (
        <mesh 
            position={[0, 0.2, 20]} 
            rotation={[-Math.PI / 2, 0, 0]} 
            receiveShadow
        >
            <planeGeometry args={[50, 40]} />
            <meshStandardMaterial 
                {...textures}
                roughness={0.6}
                metalness={0.05}
            />
        </mesh>
    );
}

/**
 * ScreeningRoomFloor - Carpet floor for the cinema screening room
 * Uses dirty_carpet PBR textures for realistic cinema carpet appearance
 */
function ScreeningRoomFloor() {
    // Load PBR textures for the carpet floor
    const textures = useTexture({
        map: '/textures/dirty_carpet_diff_1k.jpg',
        aoMap: '/textures/dirty_carpet_ao_1k.jpg',
        roughnessMap: '/textures/dirty_carpet_arm_1k.jpg',
    });
    
    // Configure texture repeat for tiling effect
    Object.values(textures).forEach((texture) => {
        if (texture) {
            texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
            texture.repeat.set(12, 12); // Carpet texture repeat
        }
    });
    
    return (
        <mesh 
            position={[0, -9.8, -25]} 
            rotation={[-Math.PI / 2, 0, 0]} 
            receiveShadow
        >
            <planeGeometry args={[48, 50]} />
            <meshStandardMaterial 
                {...textures}
                roughness={0.95}
                metalness={0.0}
            />
        </mesh>
    );
}

interface ExperienceProps {
  orbitMode: boolean;
}

export function Experience({ orbitMode }: ExperienceProps) {
    const sheet = useCurrentSheet();
    const scroll = useScroll();
    const cameraTargetRef = useRef<THREE.Mesh>(null!);
    const [enableScrollBinding, setEnableScrollBinding] = useState(true);
    const movies = useMoviesStore((state) => state.movies);
    const currentMovieIndex = useMoviesStore((state) => state.currentMovieIndex);
    const playingTrailer = useMoviesStore((state) => state.playingTrailer);
    const { gl } = useThree();
    
    // Track when camera is near the screen to show iframe
    const [isNearScreen, setIsNearScreen] = useState(false);
    
    // Show iframe if near screen OR if user clicked play trailer
    const showIframe = isNearScreen || playingTrailer;
    
    // Get current movie based on carousel index
    const currentMovie = movies[currentMovieIndex];

    // Apply Theatre.js Text patch to prevent snapshot errors
    useTheatreTextPatch();

    // Keyboard toggle for timeline edit mode (press 'E')
    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (e.key === 'e' || e.key === 'E') {
                setEnableScrollBinding(prev => {
                    const newValue = !prev;
                    console.log(`[Theatre.js] Scroll binding ${newValue ? 'ENABLED' : 'DISABLED'} - ${newValue ? 'Scroll controls camera' : 'Timeline is editable'}`);
                    return newValue;
                });
            }
        };
        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, []);

    // Bind scroll position to Theatre.js sequence playback
    useFrame(() => {
        if (!sheet || !enableScrollBinding || !scroll || orbitMode) return;
        
        const sequenceLength = val(sheet.sequence.pointer.length);
        sheet.sequence.position = scroll.offset * sequenceLength;
        
        // Check if camera is near the screen (past 70% scroll = near seats section)
        const nearThreshold = 0.6;
        setIsNearScreen(scroll.offset > nearThreshold);
        
        // Store position for UI components (outside Canvas)
        if (typeof window !== 'undefined') {
            (window as any).__sequencePosition = sheet.sequence.position;
        }
    });

    // Responsive FOV logic - Wider FOV for smaller screens
    const [fov, setFov] = useState(90);

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            if (width < 768) {
                setFov(110); // Mobile: wider FOV to see more
            } else if (width < 1024) {
                setFov(100); // Tablet: medium FOV
            } else {
                setFov(90); // Desktop: standard wide FOV
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <ShadowProvider>
            
            {/* Simple bright ambient lighting */}
            <ambientLight intensity={0.5} />
            <directionalLight
                position={[50, 100, 20]}
                intensity={0.5}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-camera-far={200}
                shadow-camera-left={-100}
                shadow-camera-right={100}
                shadow-camera-top={50}
                shadow-camera-bottom={-50}
            />

            <Environment
                background={false} // false = don't replace scene background
                preset="sunset" // built-in sunset HDRI
                blur={0.7} // optional blur for softer lighting
            />
            
            <Sky sunPosition={[0, 100, 0]} />
            <InstancedClouds position={[0, 45, 0]} scale={1} />

            {/* YouTube Trailer - render when near screen OR when play trailer button clicked */}
            {currentMovie?.trailer && showIframe && (
                <group position={[0, 7.5, -47.9]} rotation={[0, 0, 0]}>
                    <Html 
                        transform
                        occlude="blending"
                        portal={{ current: gl.domElement.parentNode as HTMLElement }}
                        zIndexRange={[0, -10]}
                        distanceFactor={15}
                        sprite={false}
                        style={{ pointerEvents: 'auto' }}
                        wrapperClass="cinema-screen-iframe"
                    >
                        <div style={{ 
                            background: 'transparent', 
                            padding: '0',
                            borderRadius: '0',
                            pointerEvents: 'auto'
                        }}>
                            <iframe
                                width="960"
                                height="540"
                                src={`https://www.youtube.com/embed/${currentMovie.trailer}?autoplay=${playingTrailer ? 1 : 0}`}
                                title="Movie Trailer"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                style={{ 
                                    display: 'block', 
                                    pointerEvents: 'auto'
                                }}
                            />
                        </div>
                    </Html>
                </group>
            )}

            {/* Gray ground planes */}
            <group position={[0, 1, 0]}>
                <mesh
                    rotation={[-Math.PI / 2, 0, 0]}
                    position={[40, 0, -10]}
                    receiveShadow
                >
                    <planeGeometry args={[30, 100]} />
                    <meshStandardMaterial color="#808080" />
                </mesh>
                <mesh
                    rotation={[-Math.PI / 2, 0, 0]}
                    position={[-40, 0, -10]}
                    receiveShadow
                >
                    <planeGeometry args={[30, 100]} />
                    <meshStandardMaterial color="#808080" />
                </mesh>
                <mesh
                    rotation={[-Math.PI / 2, 0, 0]}
                    position={[0, 0, -60]}
                    receiveShadow
                >
                    <planeGeometry args={[110, 20]} />
                    <meshStandardMaterial color="#808080" />
                </mesh>
            </group>

            {/* Payment Model */}
            <Payment position={[-15, 2.75, 19]} scale={8}  rotation={[0, 0, 0]} />

            {/* Dispenser Model (KTX2 compressed textures) */}
            <Dispenser position={[-22, 3.5, 15]} scale={[5,4,4]} rotation={[0, Math.PI / 2, 0]} />
            {/*Box under dispener*/}
            <mesh
                position={[-22, 2, 15]}
                scale={3}
                rotation={[0, Math.PI / 2, 0]}
            >
                <boxGeometry args={[4, 1, 1]} />
                <meshStandardMaterial color="#444444" />
            </mesh>
            

            {/* Road */}
            <Road
                width={200}
                length={20}
                position={[0, 0, 58]}
                laneWidth={10}
                noiseStrength={0.85}
                bumpStrength={0.7}
                curveAmount={0.15}
                textureRepeatX={40}
                textureRepeatY={8}
                showLines={true}
            />

            {/* Sidewalk */}
            <Sidewalk
                width={180}
                depth={7.5}
                height={1.2}
                segmentWidth={12}
                position={[0, 0.5, 44]}
                noiseStrength={3}
                bumpStrength={10}
                textureRepeatX={25}
                textureRepeatY={4}
            />
            <Sidewalk
                width={180}
                depth={7.5}
                height={1.2}
                segmentWidth={12}
                position={[0, 0.5, 71.75]}
                noiseStrength={3}
                bumpStrength={10}
                textureRepeatX={25}
                textureRepeatY={4}
            />

            {/* Streetlights */}
            {(() => {
                const frontPositions = [
                    { x: -100, z: 41 },  // Outer left (wider spacing)
                    { x: -60, z: 41 },   // Mid left
                    { x: -20, z: 41 },   // Inner left
                    { x: 20, z: 41 },    // Inner right
                    { x: 60, z: 41 },    // Mid right
                    { x: 100, z: 41 },   // Outer right (wider spacing)
                ];
                
                const backPositions = [
                    { x: -100, z: 75.5 },  // Outer left (wider spacing)
                    { x: -60, z: 75.5 },   // Mid left
                    { x: -20, z: 75.5 },   // Inner left
                    { x: 20, z: 75.5 },    // Inner right
                    { x: 60, z: 75.5 },    // Mid right
                    { x: 100, z: 75.5 },   // Outer right (wider spacing)
                ];
                
                return (
                    <>
                        {/* Front sidewalk streetlights - facing toward the road */}
                        {frontPositions.map((pos, idx) => (
                            <Streetlight key={`front-${idx}`} position={[pos.x, 1, pos.z]} rotation={[0, 0, 0]} />
                        ))}
                        
                        {/* Back sidewalk streetlights - facing toward the road (rotated 180°) */}
                        {backPositions.map((pos, idx) => (
                            <Streetlight key={`back-${idx}`} position={[pos.x, 1, pos.z]} rotation={[0, Math.PI, 0]} />
                        ))}
                    </>
                );
            })()}

            {/* Cinema Deck + Text */}
            <group position={[0, 2, 0]}>
                {/* Border decks (black) */}
                <DeckShape
                    width={29.5}
                    height={10}
                    depth={0.5}
                    radius={1.75}
                    position={[0, 8.5, 42.75]}
                    rotation={[-Math.PI / 2, 0, 0]}
                    color="#000000"
                />
                <DeckShape
                    width={29.5}
                    height={10}
                    depth={0.5}
                    radius={1.75}
                    position={[0, 12.6, 42.75]}
                    rotation={[-Math.PI / 2, 0, 0]}
                    color="#000000"
                />

                {/* Main deck (white) */}
                <DeckShape
                    width={29}
                    height={10}
                    depth={4}
                    radius={1.75}
                    position={[0, 9, 42.5]}
                    rotation={[-Math.PI / 2, 0, 0]}
                    color="#ffffff"
                />

                {/* thin middle borders */}
                <DeckShape
                    width={29}
                    height={10}
                    depth={0.1}
                    radius={1.75}
                    position={[0, 10.1333, 42.75]}
                    rotation={[-Math.PI / 2, 0, 0]}
                    color="#000000"
                />
                <DeckShape
                    width={29}
                    height={10}
                    depth={0.1}
                    radius={1.75}
                    position={[0, 11.3666, 42.75]}
                    rotation={[-Math.PI / 2, 0, 0]}
                    color="#000000"
                />

                {/* Bottom deck — pastel accent */}
                <DeckShape
                    width={30}
                    height={10}
                    depth={0.5}
                    radius={1.75}
                    position={[0, 8, 42.75]}
                    rotation={[-Math.PI / 2, 0, 0]}
                    color={COLORS.facadeThird}
                />

                {/* VERTICAL ART DECO CINEMA MARQUEE */}
                <CinemaMarquee position={[0, 22, 43]} />
            

                {/*Text Columns*/}

                {/* Column 1 - Movie 0 */}
                <group position={[-11,0,0]}>
                    {movies[0] && (() => {
                        const lines = splitMovieTitle(movies[0].title);
                        const numLines = lines.filter(l => l).length;
                        const startY = numLines === 1 ? 10.75 : 12; // Start from middle if only 1 line
                        return lines.map((line, idx) => (
                            line && (
                                <Text
                                    key={idx}
                                    position={[0, startY - (idx * 1.25), 47.75]}
                                    font="/fonts/Limelight-Regular.ttf"
                                    fontSize={0.9}
                                    color="black"
                                    anchorX="center"
                                    anchorY="middle"
                                    userData={{ skipSnapshot: true }}
                                >
                                    {line}
                                </Text>
                            )
                        ));
                    })()}
                </group>
            

                {/* Column 2 - Movie 1 */}
                <group position={[-3.75,0,0]}>
                    {movies[1] && (() => {
                        const lines = splitMovieTitle(movies[1].title);
                        const numLines = lines.filter(l => l).length;
                        const startY = numLines === 1 ? 10.75 : 12;
                        return lines.map((line, idx) => (
                            line && (
                                <Text
                                    key={idx}
                                    position={[0, startY - (idx * 1.25), 47.75]}
                                    font="/fonts/Limelight-Regular.ttf"
                                    fontSize={0.9}
                                    color="black"
                                    anchorX="center"
                                    anchorY="middle"
                                    userData={{ skipSnapshot: true }}
                                >
                                    {line}
                                </Text>
                            )
                        ));
                    })()}
                </group>

                {/* Column 3 - Movie 2 */}
                <group position={[3.75,0,0]}>
                    {movies[2] && (() => {
                        const lines = splitMovieTitle(movies[2].title);
                        const numLines = lines.filter(l => l).length;
                        const startY = numLines === 1 ? 10.75 : 12;
                        return lines.map((line, idx) => (
                            line && (
                                <Text
                                    key={idx}
                                    position={[0, startY - (idx * 1.25), 47.75]}
                                    font="/fonts/Limelight-Regular.ttf"
                                    fontSize={0.9}
                                    color="black"
                                    anchorX="center"
                                    anchorY="middle"
                                    userData={{ skipSnapshot: true }}
                                >
                                    {line}
                                </Text>
                            )
                        ));
                    })()}
                </group>

                {/* Column 4 - Movie 3 */}
                <group position={[11,0,0]}>
                    {movies[3] && (() => {
                        const lines = splitMovieTitle(movies[3].title);
                        const numLines = lines.filter(l => l).length;
                        const startY = numLines === 1 ? 10.75 : 12;
                        return lines.map((line, idx) => (
                            line && (
                                <Text
                                    key={idx}
                                    position={[0, startY - (idx * 1.25), 47.75]}
                                    font="/fonts/Limelight-Regular.ttf"
                                    fontSize={0.9}
                                    color="black"
                                    anchorX="center"
                                    anchorY="middle"
                                    userData={{ skipSnapshot: true }}
                                >
                                    {line}
                                </Text>
                            )
                        ));
                    })()}
                </group>
            
            </group>

            {/* Top Cylinder */}
            <mesh position={[0, 29, 41]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[4, 4, 2, 32]} />
                <meshStandardMaterial color={COLORS.facadeMain} />
            </mesh>

            {/*Pillars*/}
            <mesh position={[-13.5, 5, 40]}>
                <cylinderGeometry args={[1, 1, 11, 32]} />
                <meshStandardMaterial color={COLORS.pillars} />
            </mesh>
            <mesh position={[13.5, 5, 40]}>
                <cylinderGeometry args={[1, 1, 11, 32]} />
                <meshStandardMaterial color={COLORS.pillars} />
            </mesh>

            {/* Plinth Course */}
            <mesh position={[19, 0.5, 39.775]} castShadow receiveShadow>
                <boxGeometry args={[12, 5, 1.5]} />
                <meshStandardMaterial color={COLORS.facadeSecondary} />
            </mesh>
            <mesh position={[-19, 0.5, 39.775]} castShadow receiveShadow>
                <boxGeometry args={[12, 5, 1.5]} />
                <meshStandardMaterial color={COLORS.facadeSecondary} />
            </mesh>
            <mesh position={[-13.5, 0.5, 39.775]} castShadow receiveShadow>
                <boxGeometry args={[3, 5, 3]} />
                <meshStandardMaterial color={COLORS.facadeSecondary} />
            </mesh>
            <mesh position={[13.5, 0.5, 39.775]} castShadow receiveShadow>
                <boxGeometry args={[3, 5, 3]} />
                <meshStandardMaterial color={COLORS.facadeSecondary} />
            </mesh>

            {/*Inner enterance walls*/}
            <mesh position={[18.5, 12.5, 35]} castShadow receiveShadow>
                <boxGeometry args={[12, 25, 10]} />
                <meshStandardMaterial color={"#ffffff"} />
            </mesh>
            <mesh position={[-18.5, 12.5, 35]} castShadow receiveShadow>
                <boxGeometry args={[12, 25, 10]} />
                <meshStandardMaterial color={"#ffffff"} />
            </mesh>
            <mesh position={[0, 17.5, 35]} castShadow receiveShadow>
                <boxGeometry args={[25, 15, 10]} />
                <meshStandardMaterial color={"#ffffff"} />
            </mesh>

            {/* FRONT FACADE BOX (pink pastel) */}
            <mesh position={[0, 12.5, 20]} castShadow receiveShadow>
                <Geometry>
                    <Base>
                        <boxGeometry args={[50, 25, 40]} />
                    </Base>
                    <Subtraction position-y={0.1} position-z={-2}>
                        <boxGeometry args={[48, 25, 38]} />
                    </Subtraction>
                    {/*Front door subtraction - RESTORED with exact original dimensions*/}
                    <Subtraction position={[0, -8, 20]}>
                        <boxGeometry args={[25, 10, 12]} />
                    </Subtraction>
                    <Addition position={[0, 7, 21]}>
                        <boxGeometry args={[12, 20, 2]} />
                    </Addition>
                    
                </Geometry>
                <meshStandardMaterial color={"#ffffff"} />
            </mesh>

            <mesh position={[0, 12.5, 40]} castShadow receiveShadow>
                <Geometry>
                    <Base>
                        <boxGeometry args={[50, 25, 0.2]} />
                    </Base>
                    <Subtraction position={[0, -5, 0]}>
                        <boxGeometry args={[15, 15, 15]} />
                    </Subtraction>
                <meshStandardMaterial color={COLORS.facadeMain} />
                </Geometry>
            </mesh>

            {/* Concession Hall Floor - Interior Tiles */}
            <ConcessionFloor />

            {/* Screening Room Floor - Cinema Carpet */}
            <ScreeningRoomFloor />

            {/* TICKET BOOTH - Center of entrance */}
            <TicketBooth position={[0, 0, 37.5]} />


            {/* 1. VERTICAL PILASTERS - Left and Right sides */}
            <group position={[0, 0, 40]}>
                {/* Left pilasters */}
                <mesh position={[-24, 12.5, 0]} castShadow>
                    <boxGeometry args={[1.5, 25, 1]} />
                    <meshStandardMaterial color={COLORS.facadeAccent} />
                </mesh>
                <mesh position={[-22, 12.5, 0]} castShadow>
                    <boxGeometry args={[1, 25, 0.8]} />
                    <meshStandardMaterial color={COLORS.facadeAccent} />
                </mesh>

                {/* Right pilasters */}
                <mesh position={[24, 12.5, 0]} castShadow>
                    <boxGeometry args={[1.5, 25, 1]} />
                    <meshStandardMaterial color={COLORS.facadeAccent} />
                </mesh>
                <mesh position={[22, 12.5, 0]} castShadow>
                    <boxGeometry args={[1, 25, 0.8]} />
                    <meshStandardMaterial color={COLORS.facadeAccent} />
                </mesh>
            </group>

            {/* 9. DECORATIVE VENTILATION GRILLES near top */}
            <group position={[0, 0, 39.5]}>
                {/* Left grille */}
                <group position={[-12, 22, 0.5]}>
                    <mesh castShadow>
                        <boxGeometry args={[6, 3, 0.3]} />
                        <meshStandardMaterial color={COLORS.facadeAccent} />
                    </mesh>
                    {/* Horizontal slats */}
                    {[-1, -0.3, 0.4, 1.1].map((y, i) => (
                        <mesh key={`grille-left-${i}`} position={[0, y, 0.2]}>
                            <boxGeometry args={[5.5, 0.15, 0.2]} />
                            <meshStandardMaterial color="#333333" />
                        </mesh>
                    ))}
                </group>

                {/* Right grille */}
                <group position={[12, 22, 0.5]}>
                    <mesh castShadow>
                        <boxGeometry args={[6, 3, 0.3]} />
                        <meshStandardMaterial color={COLORS.facadeAccent} />
                    </mesh>
                    {/* Horizontal slats */}
                    {[-1, -0.3, 0.4, 1.1].map((y, i) => (
                        <mesh key={`grille-right-${i}`} position={[0, y, 0.2]}>
                            <boxGeometry args={[5.5, 0.15, 0.2]} />
                            <meshStandardMaterial color="#333333" />
                        </mesh>
                    ))}
                </group>
            </group>

            {/* BACK FACADE BOX (mint pastel) */}
            <mesh position={[0, 7.5, -25]} castShadow receiveShadow>
                <Geometry>
                    <Base>
                        <boxGeometry args={[50, 35, 50]} />
                    </Base>
                    <Subtraction position-y={1}>
                        <boxGeometry args={[48, 35, 48]} />
                    </Subtraction>
                    <Subtraction position={[0, -2, 20]}>
                        <boxGeometry args={[7, 10, 10]} />
                    </Subtraction>
                    
                </Geometry>
                <meshStandardMaterial color="#444444" />
            </mesh>

            {/*Step Levels*/}
            <mesh position={[0, -8, -20]} castShadow receiveShadow>
                <boxGeometry args={[50, 2, 5]} />
                <meshStandardMaterial color="#444444" />
            </mesh>
            <mesh position={[0, -6, -15]} castShadow receiveShadow>
                <boxGeometry args={[50, 2, 5]} />
                <meshStandardMaterial color="#444444" />
            </mesh>
            <mesh position={[0, -4, -10]} castShadow receiveShadow>
                <boxGeometry args={[50, 2, 5]} />
                <meshStandardMaterial color="#444444" />
            </mesh>
            <mesh position={[0, -2, -5]} castShadow receiveShadow>
                <boxGeometry args={[50, 2, 5]} />
                <meshStandardMaterial color="#444444" />
            </mesh>

            {/* Movie Posters on wall facing concession stand */}
            <MoviePosters position={[0, 0, 0]} />

            {/* Screening Room Door */}
            <ScreeningRoomDoor position={[0, 1, 0]} rotation={[0, 0, 0]} scale={1.15} />

            {/* Building Model */}
            <BuildingModel
                position={[32.2, 0, 40]}
                scale={4}
                rotation={[0, Math.PI, 0]}
            />

            {/* Building Model 2 */}
            <BuildingModel2
                position={[-551, 15, -205.5]}
                scale={365}
                rotation={[0, 0, 0]}
            />

            <BuildingModel3
                position={[57.5, 0, 40]}
                scale={4}
                rotation={[0, Math.PI, 0]}
            />

            <BuildingModel4
                position={[82.5, 0, 40]}
                scale={4}
                rotation={[0, Math.PI, 0]}
            />

            <CinemaDoor position={[8, -0.4, 40]} scale={[0.9,1,1]} />
            <CinemaDoor position={[-8, -0.4, 40]} scale={[0.9,1,1]} />
            {/*roof*/}

            <mesh position={[0, 24, -5]}  castShadow receiveShadow>
                <boxGeometry args={[50, 2, 87.5]} />
                <meshStandardMaterial color="#444444" />
            </mesh>

            {/* 3D Models - Popcorn Machine (loaded directly) and Fridge */}
            <PopcornMachineSimple scale={[6,5,5]} position={[-14.75, 3, 23]} rotation={[0, Math.PI/2, 0]} />
            {/* Note: Gray boxes removed - ConcessionCounter now provides the base for these items */}
            <Fridge position={[-15.1, 1.5, 7.6]} scale={[4,5,7]} rotation={[0, 0, 0]}/>


            {/* Instanced Chairs */}
            


            <ChairsInstanced chairs={chairPositions} />

            {/* ============================================
                CINEMA HALL FLOURISHES
                All decorative elements for the screening room
                ============================================ */}
            <group name="CinemaHallFlourishesGroup" position={[0, 0, 0]}>
                
                {/* === WALL SCONCES GROUP === */}
                <group name="WallSconcesGroup" position={[0, 0, 0]}>
                    {/* Left wall sconces */}
                    <group name="LeftWallSconces">
                        {[-15, -25, -35, -45].map((zPos, idx) => (
                            <group key={`left-sconce-${idx}`} position={[-24, 8, zPos]}>
                                {/* Sconce bracket */}
                                <mesh castShadow>
                                    <boxGeometry args={[0.5, 1.5, 0.8]} />
                                    <meshStandardMaterial color="#8B7355" metalness={0.6} roughness={0.3} />
                                </mesh>
                                {/* Sconce shade */}
                                <mesh position={[0.3, 0.5, 0]} rotation={[0, 0, Math.PI / 6]}>
                                    <coneGeometry args={[0.4, 0.8, 6, 1, true]} />
                                    <meshStandardMaterial 
                                        color="#FFF5E1" 
                                        emissive="#FFE4B5"
                                        emissiveIntensity={0.5}
                                        side={THREE.DoubleSide}
                                        transparent
                                        opacity={0.9}
                                    />
                                </mesh>
                                {/* Warm point light */}
                                <pointLight
                                    position={[0.5, 0.5, 0]}
                                    intensity={15}
                                    distance={12}
                                    decay={2}
                                    color="#FFD700"
                                />
                            </group>
                        ))}
                    </group>
                    
                    {/* Right wall sconces */}
                    <group name="RightWallSconces">
                        {[-15, -25, -35, -45].map((zPos, idx) => (
                            <group key={`right-sconce-${idx}`} position={[24, 8, zPos]} rotation={[0, Math.PI, 0]}>
                                {/* Sconce bracket */}
                                <mesh castShadow>
                                    <boxGeometry args={[0.5, 1.5, 0.8]} />
                                    <meshStandardMaterial color="#8B7355" metalness={0.6} roughness={0.3} />
                                </mesh>
                                {/* Sconce shade */}
                                <mesh position={[0.3, 0.5, 0]} rotation={[0, 0, Math.PI / 6]}>
                                    <coneGeometry args={[0.4, 0.8, 6, 1, true]} />
                                    <meshStandardMaterial 
                                        color="#FFF5E1" 
                                        emissive="#FFE4B5"
                                        emissiveIntensity={0.5}
                                        side={THREE.DoubleSide}
                                        transparent
                                        opacity={0.9}
                                    />
                                </mesh>
                                {/* Warm point light */}
                                <pointLight
                                    position={[0.5, 0.5, 0]}
                                    intensity={15}
                                    distance={12}
                                    decay={2}
                                    color="#FFD700"
                                />
                            </group>
                        ))}
                    </group>
                </group>

                {/* === ART DECO WALL PANELS GROUP === */}
                <group name="ArtDecoWallPanelsGroup" position={[0, 0, 0]}>
                    {/* Left wall decorative panels */}
                    <group name="LeftWallPanels">
                        {[-20, -30, -40].map((zPos, idx) => (
                            <group key={`left-panel-${idx}`} position={[-24.5, 5, zPos]}>
                                {/* Main panel frame */}
                                <mesh>
                                    <boxGeometry args={[0.3, 8, 4]} />
                                    <meshStandardMaterial color="#2C2C2C" metalness={0.2} roughness={0.8} />
                                </mesh>
                                {/* Inner decorative inset */}
                                <mesh position={[0.1, 0, 0]}>
                                    <boxGeometry args={[0.15, 7, 3.5]} />
                                    <meshStandardMaterial color="#8B0000" metalness={0.1} roughness={0.9} />
                                </mesh>
                                {/* Gold vertical accent lines */}
                                <mesh position={[0.2, 0, -1.5]}>
                                    <boxGeometry args={[0.08, 7.5, 0.1]} />
                                    <meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.2} />
                                </mesh>
                                <mesh position={[0.2, 0, 1.5]}>
                                    <boxGeometry args={[0.08, 7.5, 0.1]} />
                                    <meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.2} />
                                </mesh>
                            </group>
                        ))}
                    </group>
                    
                    {/* Right wall decorative panels */}
                    <group name="RightWallPanels">
                        {[-20, -30, -40].map((zPos, idx) => (
                            <group key={`right-panel-${idx}`} position={[24.5, 5, zPos]} rotation={[0, Math.PI, 0]}>
                                {/* Main panel frame */}
                                <mesh>
                                    <boxGeometry args={[0.3, 8, 4]} />
                                    <meshStandardMaterial color="#2C2C2C" metalness={0.2} roughness={0.8} />
                                </mesh>
                                {/* Inner decorative inset */}
                                <mesh position={[0.1, 0, 0]}>
                                    <boxGeometry args={[0.15, 7, 3.5]} />
                                    <meshStandardMaterial color="#8B0000" metalness={0.1} roughness={0.9} />
                                </mesh>
                                {/* Gold vertical accent lines */}
                                <mesh position={[0.2, 0, -1.5]}>
                                    <boxGeometry args={[0.08, 7.5, 0.1]} />
                                    <meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.2} />
                                </mesh>
                                <mesh position={[0.2, 0, 1.5]}>
                                    <boxGeometry args={[0.08, 7.5, 0.1]} />
                                    <meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.2} />
                                </mesh>
                            </group>
                        ))}
                    </group>
                </group>

                {/* === CROWN MOLDING / CEILING TRIM GROUP === */}
                <group name="CrownMoldingGroup" position={[0, 22, -25]}>
                    {/* Left wall crown molding */}
                    <mesh position={[-24, 0, 0]}>
                        <boxGeometry args={[1.5, 1, 50]} />
                        <meshStandardMaterial color="#C9A227" metalness={0.7} roughness={0.3} />
                    </mesh>
                    {/* Right wall crown molding */}
                    <mesh position={[24, 0, 0]}>
                        <boxGeometry args={[1.5, 1, 50]} />
                        <meshStandardMaterial color="#C9A227" metalness={0.7} roughness={0.3} />
                    </mesh>
                    {/* Back wall crown molding */}
                    <mesh position={[0, 0, -24]}>
                        <boxGeometry args={[50, 1, 1.5]} />
                        <meshStandardMaterial color="#C9A227" metalness={0.7} roughness={0.3} />
                    </mesh>
                </group>


                {/* === CEILING DETAILS GROUP === */}
                <group name="CeilingDetailsGroup" position={[0, 23, -25]}>
                    {/* Decorative ceiling beams */}
                    <group name="CeilingBeams">
                        {[-15, -25, -35, -45].map((zPos, idx) => (
                            <mesh key={`ceiling-beam-${idx}`} position={[0, 0, zPos + 25]}>
                                <boxGeometry args={[48, 0.5, 1]} />
                                <meshStandardMaterial color="#1A1A1A" metalness={0.1} roughness={0.9} />
                            </mesh>
                        ))}
                    </group>
                    
                    {/* Recessed ceiling lights */}
                    <group name="CeilingLights">
                        {[-10, -20, -30, -40].map((zPos, idx) => (
                            <group key={`ceiling-light-${idx}`}>
                                {/* Left light */}
                                <group position={[-15, -0.5, zPos + 25]}>
                                    <mesh>
                                        <cylinderGeometry args={[1, 1, 0.3, 16]} />
                                        <meshStandardMaterial color="#1A1A1A" />
                                    </mesh>
                                    <mesh position={[0, -0.2, 0]}>
                                        <cylinderGeometry args={[0.8, 0.8, 0.1, 16]} />
                                        <meshStandardMaterial 
                                            color="#FFF8DC"
                                            emissive="#FFF8DC"
                                            emissiveIntensity={0.3}
                                        />
                                    </mesh>
                                </group>
                                {/* Right light */}
                                <group position={[15, -0.5, zPos + 25]}>
                                    <mesh>
                                        <cylinderGeometry args={[1, 1, 0.3, 16]} />
                                        <meshStandardMaterial color="#1A1A1A" />
                                    </mesh>
                                    <mesh position={[0, -0.2, 0]}>
                                        <cylinderGeometry args={[0.8, 0.8, 0.1, 16]} />
                                        <meshStandardMaterial 
                                            color="#FFF8DC"
                                            emissive="#FFF8DC"
                                            emissiveIntensity={0.3}
                                        />
                                    </mesh>
                                </group>
                            </group>
                        ))}
                    </group>
                </group>

                {/* === SCREEN FRAME / PROSCENIUM GROUP === */}
                <group name="ScreenFrameGroup" position={[0, 7.5, -48.5]}>
                    {/* Main frame - Art Deco style */}
                    <group name="ProsceniumArch">
                        {/* Left column */}
                        <mesh position={[-18, 0, 0]} castShadow>
                            <boxGeometry args={[2.5, 18, 1.5]} />
                            <meshStandardMaterial color="#1A1A1A" metalness={0.3} roughness={0.7} />
                        </mesh>
                        {/* Left column gold trim */}
                        <mesh position={[-16.5, 0, 0.5]}>
                            <boxGeometry args={[0.3, 17, 0.5]} />
                            <meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.2} />
                        </mesh>
                        
                        {/* Right column */}
                        <mesh position={[18, 0, 0]} castShadow>
                            <boxGeometry args={[2.5, 18, 1.5]} />
                            <meshStandardMaterial color="#1A1A1A" metalness={0.3} roughness={0.7} />
                        </mesh>
                        {/* Right column gold trim */}
                        <mesh position={[16.5, 0, 0.5]}>
                            <boxGeometry args={[0.3, 17, 0.5]} />
                            <meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.2} />
                        </mesh>
                        
                        {/* Top header */}
                        <mesh position={[0, 10, 0]} castShadow>
                            <boxGeometry args={[39, 2.5, 1.5]} />
                            <meshStandardMaterial color="#1A1A1A" metalness={0.3} roughness={0.7} />
                        </mesh>
                        {/* Top header gold trim */}
                        <mesh position={[0, 8.5, 0.5]}>
                            <boxGeometry args={[34, 0.3, 0.5]} />
                            <meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.2} />
                        </mesh>
                    </group>
                    
                    {/* Decorative corner pieces */}
                    <group name="CornerDecor">
                        {/* Top left corner deco */}
                        <mesh position={[-16, 8, 0.8]}>
                            <boxGeometry args={[2, 2, 0.3]} />
                            <meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.2} />
                        </mesh>
                        {/* Top right corner deco */}
                        <mesh position={[16, 8, 0.8]}>
                            <boxGeometry args={[2, 2, 0.3]} />
                            <meshStandardMaterial color="#C9A227" metalness={0.8} roughness={0.2} />
                        </mesh>
                    </group>
                    
                    {/* Stage/screen floor trim */}
                    <mesh position={[0, -8.5, 1]}>
                        <boxGeometry args={[36, 1, 3]} />
                        <meshStandardMaterial color="#2C2C2C" metalness={0.2} roughness={0.8} />
                    </mesh>
                </group>

                {/* === DECORATIVE CURTAINS GROUP === */}
                <group name="CurtainsGroup" position={[0, 7.5, -47]}>
                    {/* Left curtain swag */}
                    <mesh position={[-20, 5, 0]}>
                        <boxGeometry args={[3, 12, 0.5]} />
                        <meshStandardMaterial color="#8B0000" roughness={0.9} />
                    </mesh>
                    {/* Right curtain swag */}
                    <mesh position={[20, 5, 0]}>
                        <boxGeometry args={[3, 12, 0.5]} />
                        <meshStandardMaterial color="#8B0000" roughness={0.9} />
                    </mesh>
                    {/* Curtain valance */}
                    <mesh position={[0, 12, 0]}>
                        <boxGeometry args={[44, 2, 0.8]} />
                        <meshStandardMaterial color="#8B0000" roughness={0.9} />
                    </mesh>
                    {/* Valance gold fringe */}
                    <mesh position={[0, 10.8, 0.3]}>
                        <boxGeometry args={[44, 0.5, 0.3]} />
                        <meshStandardMaterial color="#C9A227" metalness={0.7} roughness={0.3} />
                    </mesh>
                </group>

                {/* === EXIT SIGNS GROUP === */}
                <group name="ExitSignsGroup" position={[0, 0, 0]}>
                    {/* Left exit sign */}
                    <group position={[-23, 15, -5]}>
                        <mesh>
                            <boxGeometry args={[2.5, 1, 0.3]} />
                            <meshStandardMaterial 
                                color="#00FF00" 
                                emissive="#00FF00"
                                emissiveIntensity={1}
                            />
                        </mesh>
                    </group>
                    {/* Right exit sign */}
                    <group position={[23, 15, -5]} rotation={[0, Math.PI, 0]}>
                        <mesh>
                            <boxGeometry args={[2.5, 1, 0.3]} />
                            <meshStandardMaterial 
                                color="#00FF00" 
                                emissive="#00FF00"
                                emissiveIntensity={1}
                            />
                        </mesh>
                    </group>
                </group>

                {/* === BASEBOARD TRIM GROUP === */}
                <group name="BaseboardGroup" position={[0, -9.5, -25]}>
                    {/* Left wall baseboard */}
                    <mesh position={[-24.5, 0, 0]}>
                        <boxGeometry args={[0.5, 1, 50]} />
                        <meshStandardMaterial color="#1A1A1A" />
                    </mesh>
                    {/* Right wall baseboard */}
                    <mesh position={[24.5, 0, 0]}>
                        <boxGeometry args={[0.5, 1, 50]} />
                        <meshStandardMaterial color="#1A1A1A" />
                    </mesh>
                    {/* Back wall baseboard */}
                    <mesh position={[0, 0, -24]}>
                        <boxGeometry args={[50, 1, 0.5]} />
                        <meshStandardMaterial color="#1A1A1A" />
                    </mesh>
                </group>

            </group>
            {/* END CINEMA HALL FLOURISHES */}
            

            {/*Confection Hall*/}

            {/* Top black trim deck */}
            <DeckShape
                width={17.7}
                height={25.2}
                depth={0.15}
                radius={2}
                position={[-21, 17.15, 15]}
                rotation={[-Math.PI / 2, 0, 0]}
                color="#555555"
            />
            
            {/* Main deck */}
            <DeckShape
                width={17.5}
                height={25}
                depth={2}
                radius={2}
                position={[-21, 15, 15]}
                rotation={[-Math.PI / 2, 0, 0]}
                color="#aaaaaa"
            />
            
            {/* Bottom black trim deck */}
            <DeckShape
                width={17.7}
                height={25.2}
                depth={0.15}
                radius={2}
                position={[-21, 14.85, 15]}
                rotation={[-Math.PI / 2, 0, 0]}
                color="#555555"
            />
            
            {/* Concession Hall Point Light - shines down from ceiling */}
            <pointLight
                position={[-15, 12, 15]}
                intensity={50}
                distance={30}
                decay={2}
                color="#fff5e1"
                castShadow
                shadow-mapSize-width={512}
                shadow-mapSize-height={512}
            />
            
            {/* Light fixture - emissive half sphere */}
            <mesh position={[-15, 16, 15]} rotation={[Math.PI, 0, 0]}>
                <sphereGeometry args={[2, 32, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshStandardMaterial 
                    color="#fff5e1"
                    emissive="#fff5e1"
                    emissiveIntensity={2}
                    side={THREE.DoubleSide}
                />
            </mesh>

            {/* Art Deco Concession Counter */}
            <ConcessionCounter position={[0, 0, 0]} />
            {/* Grass in front of the sidewalk */}

        {/* Cinema Screen with YouTube Thumbnail - hide play button when iframe is visible */}
        <CinemaScreen position={[0, 7.5, -49]} showPlayButton={!showIframe} />
            <Grass
                size={[100, 25]}
                bladeCount={200000}
                position={[0, 0.5, 88]}
                bladeWidth={0.15}
                terrainColor="#2a3d21"
                baseColor="#6B9B37"
                tipColor="#9bd432"
                bladeHeight={[0.5, 0.75]}
                wind={{
                    strength: 0.1,
                    speed: 1,
                    direction: 0,
                    turbulence: 0.3,
                    gustFrequency: 1,
                    gustStrength: 0.5,
                }}
                shadows={{
                    castShadow: false,
                    receiveShadow: true,
                    terrainReceiveShadow: true,
                }}
            />

            {/* Theatre.js Editable Camera */}
            <PerspectiveCamera
                theatreKey="Camera"
                makeDefault
                position={[0, 2, 10]}
                fov={fov}
                lookAt={!orbitMode ? cameraTargetRef : undefined}
            />

            <e.mesh 
                theatreKey="Camera Target" 
                ref={cameraTargetRef}
                additionalProps={{ visible: false }}
            >
                <octahedronGeometry args={[0.1, 0]} />
                <meshPhongMaterial color="red" />    
            </e.mesh>

            {/* Development Controls */}
            {orbitMode && (
                <OrbitControls
                    enablePan={true}
                    enableZoom={true}
                    enableRotate={true}
                />
            )}
        </ShadowProvider>
    );
}
