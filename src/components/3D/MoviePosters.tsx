/**
 * MoviePosters - 3D movie poster frames for the cinema walls
 * Displays current trending movies from TMDB with Art Deco styled frames
 * 
 * Uses Vite proxy (/tmdb-images) to bypass CORS issues for Three.js textures
 */

import { Text, useTexture } from "@react-three/drei";
import { useMoviesStore } from "../../store/moviesStore";
import { Suspense } from "react";
import * as THREE from "three";

// Art Deco frame colors
const FRAME_COLORS = {
  outer: "#c0c0c0",     // Silver
  inner: "#1a1a1a",     // Rich black
  mat: "#2d2d2d",       // Dark charcoal
  accent: "#d4af37",    // Gold (for rivets)
};

interface PosterWithTextureProps {
  posterPath: string;
  title: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

// Poster with loaded texture using proxy URL
function PosterWithTexture({ 
  posterPath, 
  title, 
  position, 
  rotation = [0, 0, 0], 
  scale = 1 
}: PosterWithTextureProps) {
  // Use Vite proxy to load TMDB images (bypasses CORS)
  // /tmdb-images/w500/xxx.jpg -> proxied to https://image.tmdb.org/t/p/w500/xxx.jpg
  const proxyUrl = `/tmdb-images/w500${posterPath}`;
  const texture = useTexture(proxyUrl);
  
  const posterWidth = 3 * scale;
  const posterHeight = 4.5 * scale;
  const frameThickness = 0.3 * scale;
  const frameDepth = 0.15 * scale;

  return (
    <group position={position} rotation={rotation}>
      {/* Outer gold frame */}
      <mesh position={[0, 0, -frameDepth / 2]} castShadow>
        <boxGeometry args={[posterWidth + frameThickness * 2, posterHeight + frameThickness * 2, frameDepth]} />
        <meshStandardMaterial 
          color={FRAME_COLORS.outer} 
          metalness={0.8} 
          roughness={0.2}
        />
      </mesh>
      
      {/* Inner black frame */}
      <mesh position={[0, 0, -frameDepth / 4]} castShadow>
        <boxGeometry args={[posterWidth + frameThickness * 0.5, posterHeight + frameThickness * 0.5, frameDepth / 2]} />
        <meshStandardMaterial color={FRAME_COLORS.inner} />
      </mesh>
      
      {/* Poster image */}
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[posterWidth, posterHeight]} />
        <meshStandardMaterial 
          map={texture} 
          side={THREE.FrontSide}
        />
      </mesh>
      
      {/* Corner accents - Art Deco chevrons */}
      {[
        [-posterWidth/2 - frameThickness/2, posterHeight/2 + frameThickness/2, 0],
        [posterWidth/2 + frameThickness/2, posterHeight/2 + frameThickness/2, 0],
        [-posterWidth/2 - frameThickness/2, -posterHeight/2 - frameThickness/2, 0],
        [posterWidth/2 + frameThickness/2, -posterHeight/2 - frameThickness/2, 0],
      ].map((cornerPos, idx) => (
        <mesh key={`corner-${idx}`} position={cornerPos as [number, number, number]} castShadow>
          <boxGeometry args={[0.15 * scale, 0.15 * scale, frameDepth + 0.02]} />
          <meshStandardMaterial 
            color={FRAME_COLORS.accent}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
      ))}
      
      {/* Title plaque below poster */}
      <group position={[0, -posterHeight/2 - frameThickness - 0.4 * scale, 0]}>
        {/* Plaque background */}
        <mesh castShadow>
          <boxGeometry args={[posterWidth * 0.8, 0.5 * scale, 0.08]} />
          <meshStandardMaterial 
            color={FRAME_COLORS.outer}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        {/* Title text */}
        <Text
          position={[0, 0, 0.05]}
          font="/fonts/Limelight-Regular.ttf"
          fontSize={0.2 * scale}
          color="#1a1a1a"
          anchorX="center"
          anchorY="middle"
          maxWidth={posterWidth * 0.7}
          textAlign="center"
          userData={{ skipSnapshot: true }}
        >
          {title.toUpperCase()}
        </Text>
      </group>
    </group>
  );
}

// Fallback frame shown while loading
function PosterFallback({ 
  position, 
  rotation = [0, 0, 0], 
  scale = 1,
  title = "LOADING..."
}: { 
  position: [number, number, number]; 
  rotation?: [number, number, number]; 
  scale?: number;
  title?: string;
}) {
  const posterWidth = 3 * scale;
  const posterHeight = 4.5 * scale;
  const frameThickness = 0.3 * scale;
  const frameDepth = 0.15 * scale;

  return (
    <group position={position} rotation={rotation}>
      {/* Outer gold frame */}
      <mesh position={[0, 0, -frameDepth / 2]} castShadow>
        <boxGeometry args={[posterWidth + frameThickness * 2, posterHeight + frameThickness * 2, frameDepth]} />
        <meshStandardMaterial color={FRAME_COLORS.outer} metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Inner black frame */}
      <mesh position={[0, 0, -frameDepth / 4]} castShadow>
        <boxGeometry args={[posterWidth + frameThickness * 0.5, posterHeight + frameThickness * 0.5, frameDepth / 2]} />
        <meshStandardMaterial color={FRAME_COLORS.inner} />
      </mesh>
      {/* Placeholder */}
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[posterWidth, posterHeight]} />
        <meshStandardMaterial color="#222222" />
      </mesh>
      {/* Corner accents */}
      {[
        [-posterWidth/2 - frameThickness/2, posterHeight/2 + frameThickness/2, 0],
        [posterWidth/2 + frameThickness/2, posterHeight/2 + frameThickness/2, 0],
        [-posterWidth/2 - frameThickness/2, -posterHeight/2 - frameThickness/2, 0],
        [posterWidth/2 + frameThickness/2, -posterHeight/2 - frameThickness/2, 0],
      ].map((cornerPos, idx) => (
        <mesh key={`corner-${idx}`} position={cornerPos as [number, number, number]} castShadow>
          <boxGeometry args={[0.15 * scale, 0.15 * scale, frameDepth + 0.02]} />
          <meshStandardMaterial color={FRAME_COLORS.accent} metalness={0.5} roughness={0.3} />
        </mesh>
      ))}
      {/* Title plaque */}
      <group position={[0, -posterHeight/2 - frameThickness - 0.4 * scale, 0]}>
        <mesh castShadow>
          <boxGeometry args={[posterWidth * 0.8, 0.5 * scale, 0.08]} />
          <meshStandardMaterial color={FRAME_COLORS.outer} metalness={0.8} roughness={0.2} />
        </mesh>
        <Text
          position={[0, 0, 0.05]}
          font="/fonts/Limelight-Regular.ttf"
          fontSize={0.2 * scale}
          color="#1a1a1a"
          anchorX="center"
          anchorY="middle"
          maxWidth={posterWidth * 0.7}
          textAlign="center"
          userData={{ skipSnapshot: true }}
        >
          {title.toUpperCase()}
        </Text>
      </group>
    </group>
  );
}

interface MoviePostersProps {
  position?: [number, number, number];
}

export function MoviePosters({ position = [0, 0, 0] }: MoviePostersProps) {
  const movies = useMoviesStore((state) => state.movies);
  
  // Poster positions along the wall (facing positive Z toward concession)
  const posterPositions: [number, number, number][] = [
    [-18, 8, 0.2],   // Left side
    [-9, 8, 0.2],    // Left-center
    [9, 8, 0.2],     // Right-center
    [18, 8, 0.2],    // Right side
  ];

  return (
    <group position={position}>
      {movies.slice(0, 4).map((movie, idx) => {
        if (!movie.poster_path) {
          return (
            <PosterFallback 
              key={`fallback-${movie.id}`}
              position={posterPositions[idx]}
              rotation={[0, 0, 0]}
              scale={1.2}
              title={movie.title}
            />
          );
        }
        
        return (
          <Suspense 
            key={movie.id}
            fallback={
              <PosterFallback 
                position={posterPositions[idx]}
                rotation={[0, 0, 0]}
                scale={1.2}
                title={movie.title}
              />
            }
          >
            <PosterWithTexture
              posterPath={movie.poster_path}
              title={movie.title}
              position={posterPositions[idx]}
              rotation={[0, 0, 0]}
              scale={1.2}
            />
          </Suspense>
        );
      })}
      
      {/* Decorative wall sconces between posters */}
      {[-13.5, 13.5].map((x, idx) => (
        <group key={`sconce-${idx}`} position={[x, 12, 0.3]}>
          {/* Sconce backing */}
          <mesh castShadow>
            <boxGeometry args={[0.8, 1.5, 0.2]} />
            <meshStandardMaterial color={FRAME_COLORS.outer} metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Light bulb area */}
          <mesh position={[0, -0.3, 0.15]}>
            <sphereGeometry args={[0.2, 16, 8]} />
            <meshStandardMaterial 
              color="#fff5e1"
              emissive="#fff5e1"
              emissiveIntensity={1}
            />
          </mesh>
          {/* Point light */}
          <pointLight
            position={[0, -0.3, 0.3]}
            intensity={5}
            distance={8}
            decay={2}
            color="#fff5e1"
          />
        </group>
      ))}
    </group>
  );
}

export default MoviePosters;
