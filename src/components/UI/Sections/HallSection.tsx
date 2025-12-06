import { useEffect, useRef, useState } from 'react';

export default function HallSection() {
  const [showTop, setShowTop] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowTop(entry.intersectionRatio >= 0.5);
      },
      { threshold: 0.5 }
    );

    if (bottomRef.current) {
      observer.observe(bottomRef.current);
    }

    return () => {
      if (bottomRef.current) {
        observer.unobserve(bottomRef.current);
      }
    };
  }, []);

  return (
    <section id="hall" className="section-wrapper">
      <div className={`section-top transition-opacity duration-250 ${showTop ? 'opacity-100' : 'opacity-0'}`}>
        <div className="backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl px-6 py-3">
          <h3 className="text-white text-lg font-semibold">Cinema Hall</h3>
        </div>
      </div>
      
      <div ref={bottomRef} className="section-bottom">
        <div className="w-full h-full backdrop-blur-md bg-gray-700/20 border border-white/20 rounded-lg shadow-xl p-6">
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Now Showing
            </h2>
            
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="w-48 h-72 bg-black/40 rounded-lg border border-white/10 flex items-center justify-center">
                <span className="text-white/50">Movie Poster</span>
              </div>
              
              <div className="flex flex-col gap-2 text-center md:text-left">
                <h3 className="text-xl font-bold text-white">The Grand Adventure</h3>
                <p className="text-gray-300">Action • 2h 15m</p>
                <div className="flex gap-2 mt-2 justify-center md:justify-start">
                  {['10:00 AM', '1:30 PM', '5:00 PM', '8:30 PM'].map((time) => (
                    <button key={time} className="px-3 py-1 bg-white/10 rounded hover:bg-white/20 text-sm text-white border border-white/10">
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
