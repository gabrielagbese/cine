import * as THREE from "three";

// Create text sprites using canvas with Google Fonts
export function createTextSprite(
    text: string,
    fontSize: number = 72,
    fontFamily: string = "Limelight",
    color: string = "#000000",
    backgroundColor: string = "transparent"
): THREE.Sprite {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    if (!context) {
        throw new Error("Could not get canvas context");
    }

    // Set canvas size with higher resolution for better quality
    const scale = 2; // For retina displays
    canvas.width = 1024 * scale;
    canvas.height = 256 * scale;

    // Scale context to match actual resolution
    context.scale(scale, scale);

    // Configure text style
    context.font = `${fontSize}px ${fontFamily}`;
    context.fillStyle = color;
    context.textAlign = "center";
    context.textBaseline = "middle";

    // Add background if specified
    if (backgroundColor !== "transparent") {
        context.fillStyle = backgroundColor;
        context.fillRect(0, 0, 1024, 256);
        context.fillStyle = color;
    }

    // Draw text
    context.fillText(text, 512, 128);

    // Create texture
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;

    // Create sprite material
    const spriteMaterial = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
    });

    // Create sprite
    const sprite = new THREE.Sprite(spriteMaterial);

    // Scale sprite (adjust based on your scene scale)
    const spriteScale = 0.008;
    sprite.scale.set(1024 * spriteScale, 256 * spriteScale, 1);

    return sprite;
}

// Create a text mesh for better integration with 3D scene
export function createTextMesh(
    text: string,
    fontSize: number = 72,
    fontFamily: string = "Limelight",
    color: string = "#000000"
): THREE.Mesh {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    if (!context) {
        throw new Error("Could not get canvas context");
    }

    // Set canvas size
    const scale = 2;
    canvas.width = 1024 * scale;
    canvas.height = 256 * scale;

    // Scale context
    context.scale(scale, scale);

    // Configure text style
    context.font = `${fontSize}px ${fontFamily}`;
    context.fillStyle = color;
    context.textAlign = "center";
    context.textBaseline = "middle";

    // Draw text
    context.fillText(text, 512, 128);

    // Create texture
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;

    // Create material
    const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        side: THREE.DoubleSide,
    });

    // Create geometry
    const geometry = new THREE.PlaneGeometry(16, 4);

    // Create mesh
    const mesh = new THREE.Mesh(geometry, material);

    return mesh;
}
