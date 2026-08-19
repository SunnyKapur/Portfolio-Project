import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import type { Mesh } from 'three'

function readCssColor(variable: string, fallback: string) {
  if (typeof window === 'undefined') return fallback
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim()
  return value || fallback
}

function DistortedBlob() {
  const meshRef = useRef<Mesh>(null)
  const pointer = useRef({ x: 0, y: 0 })

  const colors = useMemo(
    () => ({
      accent: readCssColor('--color-accent', '#8b5cf6'),
      accent2: readCssColor('--color-accent-2', '#06b6d4'),
      accent3: readCssColor('--color-accent-3', '#ec4899'),
    }),
    [],
  )

  useFrame((state) => {
    const mesh = meshRef.current
    if (!mesh) return

    pointer.current.x = state.pointer.x
    pointer.current.y = state.pointer.y

    mesh.rotation.x += 0.0015
    mesh.rotation.y += 0.002
    mesh.rotation.x += (pointer.current.y * 0.3 - mesh.rotation.x) * 0.02
    mesh.rotation.y += (pointer.current.x * 0.3 - mesh.rotation.y) * 0.02
  })

  return (
    <>
      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.9}>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.6, 6]} />
          <MeshDistortMaterial
            color={colors.accent}
            attach="material"
            distort={0.5}
            speed={1.6}
            roughness={0.05}
            metalness={0.85}
            envMapIntensity={1.4}
            emissive={colors.accent2}
            emissiveIntensity={0.12}
          />
        </mesh>
      </Float>
      {/* Warm rim light from behind for a glowing edge against the dark background */}
      <pointLight position={[-3, 1, -3]} intensity={12} color={colors.accent3} />
      <pointLight position={[3, -1, 2]} intensity={6} color={colors.accent2} />

      {/* Procedural (fully local, no network) environment for glossy reflections */}
      <Environment resolution={256}>
        <Lightformer intensity={4} color="white" position={[0, 4, -4]} scale={[8, 8, 1]} />
        <Lightformer intensity={2} color={colors.accent} position={[-4, -2, 3]} scale={[6, 6, 1]} rotation={[0, Math.PI / 2, 0]} />
        <Lightformer intensity={2} color={colors.accent2} position={[4, 2, 3]} scale={[6, 6, 1]} rotation={[0, -Math.PI / 2, 0]} />
      </Environment>
    </>
  )
}

export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 3, 4]} intensity={1} />
      <DistortedBlob />
      <Sparkles count={60} scale={5} size={2} speed={0.3} opacity={0.5} color="#ffffff" />
    </Canvas>
  )
}
