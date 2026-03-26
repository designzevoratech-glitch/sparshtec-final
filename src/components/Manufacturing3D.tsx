'use client'

import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Grid } from '@react-three/drei'
import * as THREE from 'three'

function MfgGeometry() {
    const groupRef = useRef<THREE.Group>(null)

    useFrame((state, delta) => {
        if (groupRef.current) {
            // Rotate the entire array slowly
            groupRef.current.rotation.y += delta * 0.05
        }
    })

    return (
        <group ref={groupRef}>
            {/* Precision Metallic Array symbolizing Manufacturing Matrix */}
            {[-2, 0, 2].map((x, i) => (
                [-2, 0, 2].map((z, j) => (
                    <mesh key={`${i}-${j}`} position={[x, 0, z]}>
                        <cylinderGeometry args={[0.3, 0.3, 3, 32]} />
                        <meshStandardMaterial
                            color={i === 1 && j === 1 ? "#C75B1A" : "#0E6B8C"}
                            roughness={0.2}
                            metalness={0.8}
                        />
                    </mesh>
                ))
            ))}
            <Grid infiniteGrid fadeDistance={20} cellColor="#1A2F42" sectionColor="#0E6B8C" position={[0, -1.6, 0]} />
        </group>
    )
}

export default function Manufacturing3D() {
    const [isInView, setIsInView] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(([e]) => setIsInView(e.isIntersecting), { threshold: 0.01, rootMargin: '200px' })
        if (containerRef.current) observer.observe(containerRef.current)
        return () => observer.disconnect()
    }, [])

    return (
        <div ref={containerRef} className="absolute inset-0 z-0 h-full w-full">
            {isInView ? (
                <Canvas 
                    camera={{ position: [5, 5, 5], fov: 45 }} 
                    gl={{ alpha: true, antialias: false, powerPreference: 'high-performance', stencil: false }}
                    dpr={[1, 1.5]}
                >
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1.5} color="#EDF2F8" />
                    <MfgGeometry />
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.5} />
                    <Environment preset="city" />
                </Canvas>
            ) : (
                <div className="w-full h-full bg-[#06101A]/10" />
            )}
        </div>
    )
}
