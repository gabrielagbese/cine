/**
 * CinemaScreen - Screen mesh with YouTube thumbnail texture and play button overlay
 * Uses Vite proxy to load YouTube thumbnail as texture
 * Play button uses actual YouTube logo PNG
 * Shows the currently selected movie from the store
 */

import { useTexture } from "@react-three/drei";
import { useMoviesStore } from "../../store/moviesStore";
import { Suspense } from "react";
import * as THREE from "three";

interface ScreenWithTextureProps {
  videoId: string;
  position: [number, number, number];
  showPlayButton: boolean;
}

// Screen with YouTube thumbnail texture and play button
function ScreenWithTexture({ videoId, position, showPlayButton }: ScreenWithTextureProps) {
  // Use Vite proxy to load YouTube thumbnail (bypasses CORS)
  const thumbnailUrl = `/yt-thumb/${videoId}/maxresdefault.jpg`;
  const thumbnail = useTexture(thumbnailUrl);
  
  // Load YouTube play button logo
  const playButton = useTexture('/youtube-play-button.png');

  return (
    <group>
      {/* Screen mesh with thumbnail texture */}
      <mesh position={position} castShadow receiveShadow>
        <boxGeometry args={[37, 20.75, 0.1]} />
        <meshStandardMaterial map={thumbnail} />
      </mesh>

      {/* Play Button - Only show when iframe is NOT visible */}
      {showPlayButton && (
        <mesh position={[position[0], position[1], position[2] + 0.15]}>
          <planeGeometry args={[2.5, 1.75]} />
          <meshBasicMaterial 
            map={playButton} 
            transparent 
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}

// Fallback screen (dark) while loading
function ScreenFallback({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={[36, 20, 0.1]} />
      <meshStandardMaterial color="#1a1a1a" />
    </mesh>
  );
}

interface CinemaScreenProps {
  position?: [number, number, number];
  showPlayButton?: boolean;
}

export function CinemaScreen({ 
  position = [0, 7.5, -48], 
  showPlayButton = true 
}: CinemaScreenProps) {
  const movies = useMoviesStore((state) => state.movies);
  const currentMovieIndex = useMoviesStore((state) => state.currentMovieIndex);
  
  // Use the current movie from the carousel
  const currentMovie = movies[currentMovieIndex];
  const trailerId = currentMovie?.trailer;

  // If no trailer, show fallback
  if (!trailerId) {
    return <ScreenFallback position={position} />;
  }

  return (
    <Suspense fallback={<ScreenFallback position={position} />}>
      <ScreenWithTexture 
        videoId={trailerId} 
        position={position} 
        showPlayButton={showPlayButton}
      />
    </Suspense>
  );
}

export default CinemaScreen;
