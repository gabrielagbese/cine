import { useRef, useMemo } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'

interface InstancedCloudsProps {
  count?: number;
  position?: [number, number, number];
  scale?: number | [number, number, number];
}

interface CloudInstanceData {
  position: [number, number, number];
  size: number;
  textureIndex: number;
  driftSpeed: number;
  driftDirection: number;
  initialX: number;
}

export default function InstancedClouds({ count = 20, position = [0, 0, 0], scale = 1 }: InstancedCloudsProps) {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([])
  
  // Load all cloud textures
  const cloudTextures = useLoader(THREE.TextureLoader, [
    '/clouds/cloud1.png',
    '/clouds/cloud2.png',
    '/clouds/cloud3.png',
    '/clouds/cloud4.png',
  ])

  // Size parameters - doubled
  const MIN_SIZE = 30
  const MAX_SIZE = 60

  // Generate instance data
  const instanceData = useMemo(() => {
    const data: CloudInstanceData[] = []
    
    for (let i = 0; i < count; i++) {
      // Random position
      const x = (Math.random() - 0.5) * 120 // Spread across X (wider distribution)
      const y = 25 + Math.random() * 15 // Height between 25-40
      const z = -10 - Math.random() * 70 // Depth from -10 to -80 (more variation for layering)
      
      // Random size
      const size = MIN_SIZE + Math.random() * (MAX_SIZE - MIN_SIZE)
      
      // Random texture index
      const textureIndex = Math.floor(Math.random() * cloudTextures.length)
      
      // Random drift speed and direction
      const driftSpeed = 0.1 + Math.random() * 0.3 // 0.1 to 0.4
      const driftDirection = Math.random() * Math.PI * 2 // Random angle
      
      data.push({
        position: [x, y, z],
        size,
        textureIndex,
        driftSpeed,
        driftDirection,
        initialX: x,
      })
    }
    
    return data
  }, [count, cloudTextures.length])

  // Create materials for each texture with color blending
  const materials = useMemo(() => {
    return cloudTextures.map(texture => {
      texture.colorSpace = THREE.SRGBColorSpace
      return new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.2,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.NormalBlending,
        color: new THREE.Color(1.0, 1.0, 1.0), // Slight white tint
      })
    })
  }, [cloudTextures])

  // Billboard rotation and motion
  useFrame(({ camera, clock }) => {
    meshRefs.current.forEach((mesh, i) => {
      if (mesh) {
        // Billboard - always face camera
        mesh.lookAt(camera.position)
        
        // Gentle drift motion
        const data = instanceData[i]
        const drift = Math.sin(clock.elapsedTime * data.driftSpeed) * 3
        mesh.position.x = data.initialX + Math.cos(data.driftDirection) * drift
      }
    })
  })

  return (
    <group position={position} scale={scale}>
      {instanceData.map((data, i) => (
        <mesh
          key={i}
          ref={(el) => { meshRefs.current[i] = el }}
          position={data.position}
          scale={[data.size, data.size, 1]}
        >
          <planeGeometry args={[1, 0.6]} />
          <primitive 
            object={materials[data.textureIndex].clone()} 
            attach="material"
          />
        </mesh>
      ))}
    </group>
  )
}
