'use client'

import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function CoreGeometry() {
    const meshRef = useRef<THREE.Group>(null)

    // Rotate the abstract core continuously
    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.15
            meshRef.current.rotation.z += delta * 0.05

            // Add subtle breathing/pulsing tied to time
            const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05
            meshRef.current.scale.set(scale, scale, scale)
        }
    })

    return (
        <group ref={meshRef}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                {/* Inner solid glowing core */}
                <mesh>
                    <icosahedronGeometry args={[1.5, 2]} />
                    <meshStandardMaterial
                        color="#0E6B8C"
                        emissive="#000"
                        wireframe={true}
                        transparent
                        opacity={0.8}
                        side={THREE.DoubleSide}
                    />
                </mesh>

                {/* Outer complex wireframe structure */}
                <mesh scale={1.2}>
                    <octahedronGeometry args={[1.8, 3]} />
                    <meshBasicMaterial
                        color="#C75B1A"
                        wireframe={true}
                        transparent
                        opacity={0.3}
                    />
                </mesh>
            </Float>

            {/* Futuristic floating dust particles */}
            <Sparkles count={500} scale={10} size={2} speed={0.4} opacity={0.5} color="#EDF2F8" />
            <Sparkles count={100} scale={12} size={4} speed={0.2} opacity={0.8} color="#C75B1A" />
            <Sparkles count={100} scale={8} size={3} speed={0.8} opacity={1} color="#0E6B8C" />
        </group>
    )
}

export default function CyberCore3D() {
    const [isInView, setIsInView] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setIsInView(entry.isIntersecting),
            { threshold: 0.01, rootMargin: '200px' }
        )
        if (containerRef.current) observer.observe(containerRef.current)
        return () => observer.disconnect()
    }, [])

    return (
        <div ref={containerRef} className="absolute inset-0 z-0 h-full w-full">
            {isInView ? (
                <Canvas
                    camera={{ position: [0, 0, 8], fov: 45 }}
                    gl={{ alpha: true, antialias: false, powerPreference: 'high-performance', stencil: false }}
                    dpr={[1, 1.5]}
                >
                    {/* Setup dark cinematic lighting */}
                    <ambientLight intensity={0.2} />
                    <directionalLight position={[10, 10, 5]} intensity={2} color="#EDF2F8" />
                    <pointLight position={[-10, -10, -10]} intensity={1.5} color="#0E6B8C" />
                    <pointLight position={[0, -5, 5]} intensity={2} color="#C75B1A" />

                    {/* Core abstract geometry */}
                    <CoreGeometry />

                    {/* Mouse/Touch Interaction */}
                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        autoRotate={true}
                        autoRotateSpeed={0.5}
                        maxPolarAngle={Math.PI / 1.5}
                        minPolarAngle={Math.PI / 3}
                    />
                    <Environment preset="night" />
                </Canvas>
            ) : (
                <div className="w-full h-full bg-[#06101A]/10" />
            )}
        </div>
    )
}
