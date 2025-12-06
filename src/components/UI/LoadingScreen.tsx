import React, { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import { useMoviesStore } from '../../store/moviesStore';

interface LoadingScreenProps {
  onFinished?: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinished }) => {
  const { progress } = useProgress();
  const moviesLoading = useMoviesStore((state) => state.loading);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Wait for both 3D scene AND movies data to be loaded
    if (progress === 100 && !moviesLoading) {
      // Add a small delay to ensure the transition is smooth
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onFinished) onFinished();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [progress, moviesLoading, onFinished]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      
      <div className="relative z-10 flex flex-col items-center justify-center text-white">
        <h1 className="text-4xl md:text-6xl mb-4 tracking-wider cinema-title">
          LOADING
        </h1>
        
        <p className="mt-2 text-sm opacity-70 font-mono">
          {Math.round(progress)}%
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
