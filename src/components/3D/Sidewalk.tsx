import React, { useMemo } from "react";
import * as THREE from "three";
import { createNoise2D } from "simplex-noise";

interface SidewalkProps {
    width?: number; // total sidewalk width
    depth?: number; // sidewalk depth (front to back)
    height?: number; // sidewalk thickness
    segmentWidth?: number; // width of each segment
    position?: [number, number, number]; // [x, y, z] position
    noiseStrength?: number; // 0-1, controls texture visibility
    textureRepeatX?: number; // horizontal texture repeat
    textureRepeatY?: number; // vertical texture repeat
    bumpStrength?: number; // 0-1, controls bump map intensity
}

const Sidewalk: React.FC<SidewalkProps> = ({
    width = 200,
    depth = 15,
    height = 1,
    segmentWidth = 10,
    position = [0, 0.5, 47.5],
    noiseStrength = 0.5,
    textureRepeatX = 20,
    textureRepeatY = 3,
    bumpStrength = 0.3,
}) => {
    const createNoiseTexture = (
        width: number,
        height: number,
        scale: number,
        type: "roughness" | "bump" | "color" = "roughness",
        strength: number = 0.5
    ): THREE.CanvasTexture => {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Could not get canvas context");

        const imageData = ctx.createImageData(width, height);

        // Create noise generator
        const noise2D = createNoise2D();

        for (let x = 0; x < width; x++) {
            for (let y = 0; y < height; y++) {
                const value = noise2D(x / scale, y / scale);
                const normalized = (value + 1) / 2; // Convert from [-1,1] to [0,1]

                let intensity: number;
                const baseIntensity = 240; // Base neutral value

                if (type === "roughness") {
                    const range = 15 * strength;
                    intensity = Math.floor(normalized * range + (255 - range));
                } else if (type === "bump") {
                    const range = 40 * strength;
                    intensity = Math.floor(
                        normalized * range + (128 - range / 2)
                    );
                } else if (type === "color") {
                    const range = 20 * strength;
                    intensity = Math.floor(
                        normalized * range + (baseIntensity - range / 2)
                    );
                } else {
                    intensity = Math.floor(normalized * 255);
                }

                const index = (y * width + x) * 4;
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
        () => createNoiseTexture(512, 512, 40, "roughness", noiseStrength),
        [noiseStrength, textureRepeatX, textureRepeatY]
    );
    const bumpMap = useMemo(
        () => createNoiseTexture(512, 512, 30, "bump", noiseStrength),
        [noiseStrength, textureRepeatX, textureRepeatY]
    );
    const colorMap = useMemo(
        () => createNoiseTexture(512, 512, 50, "color", noiseStrength),
        [noiseStrength, textureRepeatX, textureRepeatY]
    );

    return (
        <>
            {/* Sidewalk with realistic segments and procedural texture */}
            {Array.from({ length: Math.ceil(width / segmentWidth) }).map(
                (_, i) => {
                    const colorVariation = [
                        "#c2c2c2",
                        "#bcbcbc",
                        "#c8c8c8",
                        "#bfbfbf",
                    ][i % 4];
                    const segmentCount = Math.ceil(width / segmentWidth);
                    const startX = position[0] - width / 2;
                    const gapSize = 0.05;

                    return (
                        <group key={i}>
                            {/* Sidewalk segment */}
                            <mesh
                                position={[
                                    startX +
                                        i * segmentWidth +
                                        segmentWidth / 2,
                                    position[1],
                                    position[2],
                                ]}
                                castShadow
                                receiveShadow
                            >
                                <boxGeometry
                                    args={[
                                        segmentWidth - gapSize,
                                        height,
                                        depth,
                                    ]}
                                />
                                <meshStandardMaterial
                                    color={colorVariation}
                                    roughness={0.98}
                                    metalness={0.0}
                                    envMapIntensity={0.15}
                                    roughnessMap={roughnessMap}
                                    bumpMap={bumpMap}
                                    bumpScale={0.1 * bumpStrength}
                                    map={colorMap}
                                />
                            </mesh>
                            {/* Expansion joint (fainter/thinner) */}
                            {i < segmentCount - 1 && (
                                <mesh
                                    position={[
                                        startX + (i + 1) * segmentWidth,
                                        position[1] + 0.01,
                                        position[2],
                                    ]}
                                    receiveShadow
                                >
                                    <boxGeometry
                                        args={[gapSize, height, depth]}
                                    />
                                    <meshStandardMaterial
                                        color="#888888"
                                        roughness={1.0}
                                        opacity={0.8}
                                        transparent={true}
                                    />
                                </mesh>
                            )}
                        </group>
                    );
                }
            )}
        </>
    );
};

export default Sidewalk;
