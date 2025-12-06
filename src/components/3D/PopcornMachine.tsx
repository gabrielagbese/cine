import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { KTX2Loader, DRACOLoader, GLTFLoader } from 'three-stdlib'

interface PopcornMachineProps {
  position?: [number, number, number];
  scale?: number | [number, number, number];
  rotation?: [number, number, number];
}

export default function PopcornMachine({ position = [0, 0, 70], scale = 1, rotation = [0, 0, 0] }: PopcornMachineProps) {
  const { gl, scene } = useThree()
  
  useEffect(() => {
    // Configure loaders
    const ktx2Loader = new KTX2Loader()
    ktx2Loader.setTranscoderPath('https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/libs/basis/')
    ktx2Loader.detectSupport(gl)
    
    const dracoLoader = new DRACOLoader()
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/')
    
    // Load the model with configured loaders
    const loader = new GLTFLoader()
    loader.setKTX2Loader(ktx2Loader)
    loader.setDRACOLoader(dracoLoader)
    
    loader.load(
      '/popcornmachine-transformed.glb',
      (gltf: any) => {
        const model = gltf.scene
        model.position.set(position[0], position[1], position[2])
        model.scale.set(
          typeof scale === 'number' ? scale : scale[0],
          typeof scale === 'number' ? scale : scale[1],
          typeof scale === 'number' ? scale : scale[2]
        )
        model.rotation.set(rotation[0], rotation[1], rotation[2])
        
        // Enable shadows
        model.traverse((child: any) => {
          if (child.isMesh) {
            child.castShadow = true
            child.receiveShadow = true
          }
        })
        
        scene.add(model)
        
        console.log('✅ PopcornMachine loaded successfully')
      },
      undefined,
      (error: any) => {
        console.error('❌ Error loading PopcornMachine:', error)
      }
    )
  }, [gl, scene, position, scale, rotation])
  
  return null
}
