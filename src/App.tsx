import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll } from '@react-three/drei';
import { Experience } from './components/3D/Experience';
import { getProject } from '@theatre/core';
import { SheetProvider } from '@theatre/r3f';
import { useState, useEffect } from 'react';
import studio from '@theatre/studio';

import Navigation from './components/UI/Navigation';
import EntranceSection from './components/UI/Sections/EntranceSection';
import EmptySection from './components/UI/Sections/EmptySection';
import ConcessionSection from './components/UI/Sections/ConcessionSection';
import SelectFilmSection from './components/UI/Sections/SelectFilmSection';
import SeatsSection from './components/UI/Sections/SeatsSection';
import CheckoutSection from './components/UI/Sections/CheckoutSection';
import LoadingScreen from './components/UI/LoadingScreen';
import CartModal from './components/UI/CartModal';
import InfoModal from './components/UI/InfoModal';
import { useMoviesStore } from './store/moviesStore';


import projectState from './state.json';

// Initialize Theatre.js Studio
if (import.meta.env.DEV) {
  studio.initialize();
}

// Create Theatre.js project and sheet
export const theatreProject = getProject('Cinema Project', { 
  state: projectState
});
export const cinemaSheet = theatreProject.sheet('Cinema Scene');

function App() {
  const [orbitMode, setOrbitMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [pages, setPages] = useState(7.5);
  const fetchMovies = useMoviesStore((state) => state.fetchMovies);

  // Fetch movies on mount
  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  // Responsive pages for ScrollControls
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setPages(width >= 1024 ? 7.175 : 7.25);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Keyboard toggle for orbit mode (press 'O')
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'o' || e.key === 'O') {
        setOrbitMode(prev => {
          const newValue = !prev;
          console.log(`[Mode] ${newValue ? 'ORBIT' : 'SCROLL'} mode enabled`);
          return newValue;
        });
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="w-full h-screen bg-black flex flex-col relative">
        {/* Vertical Lines - Spanning full height */}
        <div className="hidden lg:block absolute top-0 bottom-0 left-36 w-px bg-white/10 z-0 transition-all duration-500"></div>
        <div className="hidden lg:block absolute top-0 bottom-0 right-36 w-px bg-white/10 z-0 transition-all duration-500"></div>

        {/* Navigation */}
        <Navigation loading={loading} onCartClick={() => setCartOpen(true)} onInfoClick={() => setInfoOpen(true)} />

        {/* Scene + UI Layer Container */}
        <div className="flex-1 px-4 md:px-12 py-[10px] overflow-hidden flex items-center justify-center relative z-10">
          <div 
            className="relative w-full h-full rounded-2xl overflow-hidden"
            style={{
              maxWidth: 'min(calc((100vh - 100px) * 3 / 2), calc(100vw - 32px))',
              maxHeight: 'calc(100vh - 100px)',
              aspectRatio: 'auto',
              filter: 'brightness(1.15)',
            }}
          >
            {/* 3D Scene */}
            <Canvas
              shadows
              camera={{ position: [0, 5, 10], fov: 75 }}
              gl={{ 
                antialias: true,
                powerPreference: 'high-performance',
                preserveDrawingBuffer: true
              }}
              onCreated={() => setLoading(false)}
            >
              {/* Wrap scene with Theatre.js SheetProvider */}
              <SheetProvider sheet={cinemaSheet}>
                {/* ScrollControls for scroll-based animation - responsive pages */}
                <ScrollControls 
                  pages={pages}
                  damping={0.2} 
                  distance={1} 
                  horizontal={false} 
                  infinite={false}
                  enabled={!orbitMode}
                >
                  <Experience orbitMode={orbitMode} />
                  
                  {/* UI Layer - Scrollable Content */}
                  <Scroll html style={{ width: '100%', height: '100%' }}>
                     <div className={`w-full ${orbitMode ? 'pointer-events-none opacity-30' : ''}`}>
                        {/* 1. Entrance View (0s) */}
                        <EntranceSection />

                        {/* 2. Close Entrance - Empty Transition (2s) */}
                        <EmptySection />

                        {/* 3. Concession Stand (4s) */}
                        <ConcessionSection />

                        {/* 4. Hall Entrance - Empty Transition (6s) */}
                        <EmptySection />

                        {/* 5. Inside Theatre - Select Film (8s) */}
                        <SelectFilmSection />

                        {/* 6. Seats Overhead - Select Seats (10s) */}
                        <SeatsSection />

                        {/* 7. Exit Area - Checkout (12s) */}
                        <CheckoutSection onOpenCart={() => setCartOpen(true)} />

                        {/* Buffer space to allow full scroll to sequence end */}
                        <div className="h-[50vh] w-full"></div>
                     </div>
                  </Scroll>
              </ScrollControls>
              </SheetProvider>
            </Canvas>

            {/* Loader Overlay */}
            {/* Loader Overlay */}
            <LoadingScreen onFinished={() => setLoading(false)} />
          </div>
        </div>

        {/* Cart Modal */}
        <CartModal isOpen={cartOpen} onClose={() => setCartOpen(false)} />
        
        {/* Info Modal */}
        <InfoModal isOpen={infoOpen} onClose={() => setInfoOpen(false)} />
      </div>
  );
}

export default App;
