interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InfoModal({ isOpen, onClose }: InfoModalProps) {
  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={handleOverlayClick}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative w-full max-w-lg max-h-[85vh] backdrop-blur-xl bg-gray-800/40 border border-white/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-3 md:p-4 border-b border-white/10 shrink-0">
          <h2 className="text-lg md:text-xl font-bold text-white">About Cinema 3D</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-all shrink-0"
            aria-label="Close info"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 min-h-0">
          <div className="space-y-4 md:space-y-6">
            {/* Project Description */}
            <div>
              <h3 className="text-base md:text-lg font-semibold text-white mb-2">Welcome to Cinema 3D Experience</h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                An immersive 3D cinema experience built with React Three Fiber. Navigate through a virtual cinema, 
                select movies, purchase concessions, choose your seats, and complete your booking—all in an 
                interactive 3D environment.
              </p>
            </div>

            {/* Developer */}
            <div>
              <h3 className="text-base md:text-lg font-semibold text-white mb-2">Developer</h3>
              <p className="text-sm text-gray-300">
                Designed and Developed by <span className="font-semibold text-white">Gabriel Agbese</span>
              </p>
            </div>

            {/* Technology Stack */}
            <div>
              <h3 className="text-base md:text-lg font-semibold text-white mb-2">Built With</h3>
              <div className="flex flex-wrap gap-2">
                {['React', 'Three.js', 'React Three Fiber', 'Theatre.js', 'TypeScript', 'Tailwind CSS', 'Zustand'].map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-white/10 border border-white/20 rounded text-xs md:text-sm text-gray-200">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Credits */}
            <div>
              <h3 className="text-base md:text-lg font-semibold text-white mb-2">Credits & Acknowledgments</h3>
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-semibold text-gray-200 mb-1">Movie Data</h4>
                  <p className="text-xs md:text-sm text-gray-400">
                    Movie information and posters provided by{' '}
                    <a 
                      href="https://www.themoviedb.org/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 underline"
                    >
                      The Movie Database (TMDB)
                    </a>
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-200 mb-1">3D Models</h4>
                  <p className="text-xs md:text-sm text-gray-400">
                    3D models created and optimized using glTF/GLB format. Special thanks to all 3D artists 
                    and modelers whose work contributed to this project.
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-200 mb-1">Tools</h4>
                  <p className="text-xs md:text-sm text-gray-400">
                    Models processed with <span className="font-mono text-gray-300">gltfjsx</span> for React Three Fiber integration
                  </p>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="pt-3 border-t border-white/10">
              <p className="text-xs text-gray-500">
                This is a demonstration project showcasing 3D web technologies. 
                No actual transactions or bookings are processed.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 p-3 md:p-4 shrink-0">
          <button
            onClick={onClose}
            className="w-full py-2 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-all text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
