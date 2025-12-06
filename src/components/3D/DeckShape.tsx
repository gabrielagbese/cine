import { useMemo, ComponentProps } from "react";
import { Shape, ExtrudeGeometry } from "three";

interface DeckShapeProps extends ComponentProps<'mesh'> {
    width?: number;
    height?: number;
    depth?: number;
    radius?: number;
    color?: string;
}

export default function DeckShape({
    width = 16,
    height = 3.5,
    depth = 14,
    radius = 1.75,
    color = "white",
    ...props
}: DeckShapeProps) {
    const geometry = useMemo(() => {
        const w = width;
        const h = height;
        const r = Math.min(radius, h / 2);

        const shape = new Shape();

        // Rounded slim edges only
        shape.moveTo(-w / 2, -h / 2 + r);
        shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);

        shape.lineTo(w / 2 - r, -h / 2);
        shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);

        shape.lineTo(w / 2, h / 2 - r);
        shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);

        shape.lineTo(-w / 2 + r, h / 2);
        shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);

        return new ExtrudeGeometry(shape, {
            depth,
            bevelEnabled: false,
        });
    }, [width, height, depth, radius]);

    return (
        <mesh geometry={geometry} castShadow receiveShadow {...props}>
            <meshStandardMaterial color={color} />
        </mesh>
    );
}
