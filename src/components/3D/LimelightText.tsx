import { useEffect, useRef } from "react";
import * as THREE from "three";
import { createTextMesh } from "../../utils/fontLoader";

interface LimelightTextProps {
    text: string;
    position: [number, number, number];
    fontSize?: number;
    color?: string;
}

export function LimelightText({
    text,
    position,
    fontSize = 72,
    color = "black",
}: LimelightTextProps) {
    const groupRef = useRef<THREE.Group>(null);
    const textMeshRef = useRef<THREE.Mesh | null>(null);

    useEffect(() => {
        if (groupRef.current && !textMeshRef.current) {
            // Create the text mesh with Limelight font
            textMeshRef.current = createTextMesh(
                text,
                fontSize,
                "Limelight",
                color
            );
            groupRef.current.add(textMeshRef.current);
        }

        // Update text if it changes
        if (textMeshRef.current && groupRef.current) {
            // Remove old mesh
            groupRef.current.remove(textMeshRef.current);

            // Create new mesh with updated text
            textMeshRef.current = createTextMesh(
                text,
                fontSize,
                "Limelight",
                color
            );
            groupRef.current.add(textMeshRef.current);
        }
    }, [text, fontSize, color]);

    return <group ref={groupRef} position={position} />;
}
