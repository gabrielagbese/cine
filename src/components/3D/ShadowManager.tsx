import { createContext, useContext, ReactNode, ComponentProps, ComponentType } from "react";

interface ShadowContextType {
    castShadow: boolean;
    receiveShadow: boolean;
}

const ShadowContext = createContext<ShadowContextType>({
    castShadow: true,
    receiveShadow: true,
});

interface ShadowProviderProps {
    children: ReactNode;
    castShadow?: boolean;
    receiveShadow?: boolean;
}

export function ShadowProvider({
    children,
    castShadow = true,
    receiveShadow = true,
}: ShadowProviderProps) {
    return (
        <ShadowContext.Provider value={{ castShadow, receiveShadow }}>
            {children}
        </ShadowContext.Provider>
    );
}

export function useShadow() {
    const context = useContext(ShadowContext);
    if (!context) {
        throw new Error("useShadow must be used within a ShadowProvider");
    }
    return context;
}

// HOC to automatically apply shadow properties to any mesh
export function withShadow<T extends object>(
    Component: ComponentType<T>
) {
    return function ShadowComponent(props: T) {
        const { castShadow, receiveShadow } = useShadow();

        return (
            <Component
                {...props}
                castShadow={castShadow}
                receiveShadow={receiveShadow}
            />
        );
    };
}

// A mesh component that automatically has shadow properties
export function ShadowMesh(props: ComponentProps<"mesh">) {
    const { castShadow, receiveShadow } = useShadow();

    return (
        <mesh
            {...props}
            castShadow={castShadow}
            receiveShadow={receiveShadow}
        />
    );
}

// Legacy ShadowManager component for backward compatibility
export function ShadowManager({
    castShadow = true,
    receiveShadow = true,
    children,
}: {
    castShadow?: boolean;
    receiveShadow?: boolean;
    children?: ReactNode;
}) {
    return (
        <ShadowProvider castShadow={castShadow} receiveShadow={receiveShadow}>
            {children}
        </ShadowProvider>
    );
}
