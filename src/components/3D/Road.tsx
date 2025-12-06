import React, { useMemo } from "react";
import * as THREE from "three";
import { createNoise2D } from "simplex-noise";

interface RoadProps {
    width?: number; // total road width (perpendicular to camera, long direction)
    length?: number; // road depth (side to side, short direction for lanes)
    height?: number; // road thickness
    position?: [number, number, number]; // [x, y, z] position
    noiseStrength?: number; // 0-1, controls texture visibility
    textureRepeatX?: number; // horizontal texture repeat
    textureRepeatY?: number; // vertical texture repeat
    bumpStrength?: number; // 0-1, controls bump map intensity
    curveAmount?: number; // road curve/camber amount
    laneWidth?: number; // width of each lane
    showLines?: boolean; // show road markings
}

const Road: React.FC<RoadProps> = ({
    width = 200,
    length = 40,
    height = 0.1,
    position = [0, 0, 50],
    noiseStrength = 0.85,
    textureRepeatX = 40,
    textureRepeatY = 8,
    bumpStrength = 0.7,
    curveAmount = 0.15,
    laneWidth = 20,
    showLines = true,
}) => {
    const createNoiseTexture = (
        texWidth: number,
        texHeight: number,
        scale: number,
        type: "roughness" | "bump" | "color" = "roughness",
        strength: number = 0.85
    ): THREE.CanvasTexture => {
        const canvas = document.createElement("canvas");
        canvas.width = texWidth;
        canvas.height = texHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Could not get canvas context");

        const imageData = ctx.createImageData(texWidth, texHeight);

        // Create noise generator
        const noise2D = createNoise2D();

        for (let x = 0; x < texWidth; x++) {
            for (let y = 0; y < texHeight; y++) {
                const value = noise2D(x / scale, y / scale);
                const normalized = (value + 1) / 2; // Convert from [-1,1] to [0,1]

                let intensity: number;

                if (type === "roughness") {
                    const range = 60 * strength;
                    intensity = Math.floor(normalized * range + (255 - range));
                } else if (type === "bump") {
                    const range = 80 * strength;
                    intensity = Math.floor(
                        normalized * range + (128 - range / 2)
                    );
                } else if (type === "color") {
                    const range = 50 * strength;
                    intensity = Math.floor(
                        normalized * range + (100 - range / 2)
                    );
                } else {
                    intensity = Math.floor(normalized * 255);
                }

                const index = (y * texWidth + x) * 4;
                imageData.data[index] = intensity;
                imageData.data[index + 1] = intensity;
                imageData.data[index + 2] = intensity;
                imageData.data[index + 3] = 255;
            }
        }

        ctx.putImageData(imageData, 0, 0);
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(textureRepeatX, textureRepeatY);

        return texture;
    };

    // Generate textures once and memoize them
    const roughnessMap = useMemo(
        () => createNoiseTexture(512, 512, 25, "roughness", noiseStrength),
        [noiseStrength, textureRepeatX, textureRepeatY]
    );
    const bumpMap = useMemo(
        () => createNoiseTexture(512, 512, 20, "bump", noiseStrength),
        [noiseStrength, textureRepeatX, textureRepeatY]
    );
    const colorMap = useMemo(
        () => createNoiseTexture(512, 512, 30, "color", noiseStrength),
        [noiseStrength, textureRepeatX, textureRepeatY]
    );

    // Create curved road geometry
    const curvedGeometry = useMemo(() => {
        const geometry = new THREE.BoxGeometry(width, height, length, 1, 1, 50);
        const positionAttribute = geometry.getAttribute("position");

        // Apply curve (camber) - roads are slightly higher in the middle
        // Curve goes across the Z axis (depth/lanes direction)
        for (let i = 0; i < positionAttribute.count; i++) {
            const z = positionAttribute.getZ(i);
            const y = positionAttribute.getY(i);

            // Parabolic curve - higher in center, lower at edges (across depth)
            const normalizedZ = z / (length / 2);
            const curve = curveAmount * (1 - normalizedZ * normalizedZ);

            positionAttribute.setY(i, y + curve);
        }

        positionAttribute.needsUpdate = true;
        geometry.computeVertexNormals();

        return geometry;
    }, [width, height, length, curveAmount]);

    // Calculate number of lanes and line positions (across depth/Z)
    const numLanes = Math.floor(length / laneWidth);
    const linePositions: number[] = [];

    // Only add lane dividers if more than 1 lane
    for (let i = 1; i < numLanes; i++) {
        const zPos = -length / 2 + i * laneWidth;
        linePositions.push(zPos);
    }

    return (
        <group>
            {/* Road surface with curved geometry */}
            <mesh
                position={position}
                castShadow
                receiveShadow
                geometry={curvedGeometry}
            >
                <meshStandardMaterial
                    color="#3a3a3a"
                    roughness={0.95}
                    metalness={0.05}
                    envMapIntensity={0.3}
                    roughnessMap={roughnessMap}
                    bumpMap={bumpMap}
                    bumpScale={0.15 * bumpStrength}
                    map={colorMap}
                />
            </mesh>

            {/* Road lines */}
            {showLines && (
                <>
                    {/* Center line (dashed yellow) - runs along width (X axis) */}
                    {Array.from({ length: 25 }).map((_, i) => (
                        <mesh
                            key={`center-${i}`}
                            position={[
                                position[0] - width / 2 + i * (width / 25) + 3,
                                position[1] + curveAmount + 0.1,
                                position[2],
                            ]}
                        >
                            <boxGeometry args={[3, 0.02, 0.3]} />
                            <meshStandardMaterial
                                color="#ffdd00"
                                emissive="#ffdd00"
                                emissiveIntensity={0.5}
                                roughness={0.8}
                            />
                        </mesh>
                    ))}

                    {/* Lane divider lines (dashed white) - parallel to center line */}
                    {linePositions.map((zPos, laneIdx) => (
                        <React.Fragment key={`lane-${laneIdx}`}>
                            {Array.from({ length: 25 }).map((_, i) => (
                                <mesh
                                    key={`line-${i}`}
                                    position={[
                                        position[0] -
                                            width / 2 +
                                            i * (width / 25) +
                                            3,
                                        position[1] +
                                            curveAmount *
                                                (1 -
                                                    Math.pow(
                                                        zPos / (length / 2),
                                                        2
                                                    )) +
                                            0.1,
                                        position[2] + zPos,
                                    ]}
                                >
                                    <boxGeometry args={[3, 0.02, 0.25]} />
                                    <meshStandardMaterial
                                        color="#ffffff"
                                        emissive="#ffffff"
                                        emissiveIntensity={0.4}
                                        roughness={0.8}
                                    />
                                </mesh>
                            ))}
                        </React.Fragment>
                    ))}

                    {/* Edge lines (solid white) - run along width at edges */}
                    {[-length / 2 + 0.5, length / 2 - 0.5].map((zPos, idx) => (
                        <mesh
                            key={`edge-${idx}`}
                            position={[
                                position[0],
                                position[1] + 0.1,
                                position[2] + zPos,
                            ]}
                        >
                            <boxGeometry args={[width, 0.02, 0.25]} />
                            <meshStandardMaterial
                                color="#ffffff"
                                emissive="#ffffff"
                                emissiveIntensity={0.4}
                                roughness={0.8}
                            />
                        </mesh>
                    ))}
                </>
            )}
        </group>
    );
};

export default Road;
