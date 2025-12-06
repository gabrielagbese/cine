import { useGLTF, Merged } from "@react-three/drei";
import { createContext, useContext, useMemo, ComponentProps } from "react";

interface PatchProps extends ComponentProps<'group'> {}

const PatchContext = createContext<any>(null);

export function PatchInstances({ children }: { children: React.ReactNode }) {
    const { nodes } = useGLTF("/models/patch.glb") as any;
    
    const meshes = useMemo(() => ({
        Plate: nodes.Plate2003_Plate2_0,
        Plane: nodes.Plane_Material_0
    }), [nodes]);

    return (
        <Merged meshes={meshes}>
            {(instances: any) => (
                <PatchContext.Provider value={instances}>
                    {children}
                </PatchContext.Provider>
            )}
        </Merged>
    );
}

export function Patch(props: PatchProps) {
    const instances = useContext(PatchContext);
    
    if (!instances) return null;

    const { Plate, Plane } = instances;

    return (
        <group {...props} dispose={null}>
            <Plate position={[-1.277, -0.014, -11.398]} rotation={[-Math.PI / 2, 0, 0]} scale={1.895} />
            <Plane position={[-0.954, 0.266, -0.211]} rotation={[-Math.PI / 2, 0, 0]} scale={6.96} />
        </group>
    );
}

useGLTF.preload("/models/patch.glb");
