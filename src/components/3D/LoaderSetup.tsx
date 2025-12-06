import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { KTX2Loader, DRACOLoader } from 'three-stdlib'

export default function LoaderSetup() {
  const { gl } = useThree()
  
  useEffect(() => {
    // Configure KTX2 loader for compressed textures
    const ktx2Loader = new KTX2Loader()
    ktx2Loader.setTranscoderPath('https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/libs/basis/')
    ktx2Loader.detectSupport(gl)
    
    // Configure Draco loader for compressed geometry
    const dracoLoader = new DRACOLoader()
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/')
    
    // Set loaders globally on useGLTF
    ;(useGLTF as any).setDRACOLoader(dracoLoader)
    ;(useGLTF as any).setKTX2Loader(ktx2Loader)
    
    console.log('✅ Loaders configured globally')
  }, [gl])
  
  return null
}
