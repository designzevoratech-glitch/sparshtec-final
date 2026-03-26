'use client'

import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

function JetEngineModel() {
    const engineRef = useRef<THREE.Group>(null)

    const darkMetal = useMemo(() => new THREE.MeshStandardMaterial({
        color: '#06101A', metalness: 0.9, roughness: 0.1
    }), [])

    const lightMetal = useMemo(() => new THREE.MeshStandardMaterial({
        color: '#5A7A96', metalness: 0.8, roughness: 0.3
    }), [])

    const plasmaGlow = useMemo(() => new THREE.MeshBasicMaterial({
        color: '#C75B1A', wireframe: true, transparent: true, opacity: 0.8
    }), [])

    useFrame((state, delta) => {
        if (engineRef.current) {
            engineRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.05
            const turbine = engineRef.current.children[1] as THREE.Group
            if (turbine) turbine.rotation.z += delta * 5
        }
    })

    return (
        <group ref={engineRef} scale={1.2}>
            <mesh material={darkMetal} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[1.5, 1.2, 3, 32, 1, true]} />
                <mesh material={plasmaGlow}>
                    <cylinderGeometry args={[1.48, 1.18, 2.9, 32, 1, true]} />
                </mesh>
            </mesh>

            <group rotation={[Math.PI / 2, 0, 0]}>
                <mesh material={lightMetal} position={[0, 1.2, 0]}>
                    <coneGeometry args={[0.3, 0.8, 16]} />
                </mesh>

                {Array.from({ length: 16 }).map((_, i) => (
                    <mesh
                        key={i}
                        material={lightMetal}
                        rotation={[0, (i * Math.PI) / 8, 0]}
                        position={[0, 1.2, 0]}
                    >
                        <boxGeometry args={[2.5, 0.1, 0.2]} />
                    </mesh>
                ))}

                <mesh material={plasmaGlow} position={[0, -0.5, 0]}>
                    <cylinderGeometry args={[0.5, 0.5, 2, 16]} />
                </mesh>
            </group>

            {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle, i) => (
                <mesh key={`strut-${i}`} material={darkMetal} rotation={[Math.PI / 2, angle, 0]} position={[0, 0, 0]}>
                    <boxGeometry args={[3.2, 0.1, 0.8]} />
                </mesh>
            ))}
        </group>
    )
}

export default function InteractiveDrone() {
    const [isInView, setIsInView] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(([e]) => setIsInView(e.isIntersecting), { threshold: 0.01, rootMargin: '200px' })
        if (containerRef.current) observer.observe(containerRef.current)
        return () => observer.disconnect()
    }, [])

    return (
        <div ref={containerRef} className="absolute inset-0 z-0 h-full w-full bg-[#06101A]">
            {isInView ? (
                <Canvas 
                    camera={{ position: [2, 2, 5], fov: 45 }} 
                    gl={{ alpha: true, antialias: false, powerPreference: 'high-performance', stencil: false }}
                    dpr={[1, 1.5]}
                >
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={3} color="#EDF2F8" />
                    <spotLight position={[-5, 5, -5]} angle={0.5} penumbra={1} intensity={5} color="#0E6B8C" castShadow />
                    <spotLight position={[0, 0, 5]} angle={0.2} penumbra={1} intensity={10} color="#C75B1A" />

                    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.2}>
                        <JetEngineModel />
                    </Float>

                    <ContactShadows position={[0, -2, 0]} opacity={0.6} scale={10} blur={2.5} far={4} color="#000000" />
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.5} />
                    <Environment preset="night" />
                </Canvas>
            ) : (
                <div className="w-full h-full bg-[#06101A]/10" />
            )}
        </div>
    )
}
