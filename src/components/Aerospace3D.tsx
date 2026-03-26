'use client'

import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function AeroGeometry() {
    const meshRef = useRef<THREE.Group>(null)

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.2
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
        }
    })

    return (
        <group ref={meshRef}>
            <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                <mesh>
                    <torusGeometry args={[2, 0.5, 16, 100]} />
                    <meshStandardMaterial
                        color="#0E6B8C"
                        wireframe={true}
                        transparent
                        opacity={0.8}
                        side={THREE.DoubleSide}
                    />
                </mesh>

                {/* Abstract Jet Engine Core */}
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[1.5, 1.5, 0.5, 32]} />
                    <meshBasicMaterial
                        color="#C75B1A"
                        wireframe={true}
                        transparent
                        opacity={0.4}
                    />
                </mesh>
            </Float>

            <Sparkles count={300} scale={15} size={2} speed={0.4} opacity={0.6} color="#EDF2F8" />
        </group>
    )
}

export default function Aerospace3D() {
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
                    <ambientLight intensity={1.5} />
                    <directionalLight position={[10, 10, 5]} intensity={3} color="#EDF2F8" />
                    <AeroGeometry />
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={1} />
                    <Environment preset="night" />
                </Canvas>
            ) : (
                <div className="w-full h-full bg-[#06101A]/10" />
            )}
        </div>
    )
}
