import { useState, useEffect } from "react";

/**
 * Custom hook to read the current Theatre.js sequence position
 * Reads from a global variable updated by the Experience component
 * @returns Current sequence position in seconds
 */
export function useSequencePosition() {
    const [position, setPosition] = useState(0);

    useEffect(() => {
        // Poll the global variable updated by useFrame in Experience
        const interval = setInterval(() => {
            if (typeof window !== 'undefined' && (window as any).__sequencePosition !== undefined) {
                setPosition((window as any).__sequencePosition);
            }
        }, 16); // ~60fps

        return () => clearInterval(interval);
    }, []);

    return position;
}
