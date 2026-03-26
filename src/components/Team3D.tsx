'use client'

import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Icosahedron, Html } from '@react-three/drei'
import * as THREE from 'three'

function TeamBrain() {
    const meshRef = useRef<THREE.Group>(null)

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.1
            meshRef.current.rotation.y += delta * 0.2
            const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05
            meshRef.current.scale.set(scale, scale, scale)
        }
    })

    return (
        <group ref={meshRef}>
            <Icosahedron args={[2.5, 2]}> 
                <meshStandardMaterial
                    color="#EDF2F8"
                    wireframe={true}
                    transparent
                    opacity={0.3}
                />
            </Icosahedron>

            <Icosahedron args={[1.5, 1]} position={[0, 0, 0]}>
                <meshBasicMaterial color="#0E6B8C" wireframe={true} transparent opacity={0.6} />
            </Icosahedron>

            <group position={[2.5, 1, 0]}>
                <mesh>
                    <sphereGeometry args={[0.1, 8, 8]} />
                    <meshBasicMaterial color="#C75B1A" />
                </mesh>
                <Html position={[0.2, 0, 0]} className="pointer-events-none">
                    <div className="bg-[#06101A]/80 border border-accent text-accent font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap shadow-[0_0_15px_rgba(199,91,26,0.3)]">
                        &lt;IISc_PhD / Algorithmic Core&gt;
                    </div>
                </Html>
            </group>

            <group position={[-2, 2, 1]}>
                <mesh>
                    <sphereGeometry args={[0.08, 8, 8]} />
                    <meshBasicMaterial color="#EDF2F8" />
                </mesh>
                <Html position={[-0.2, 0, 0]} className="pointer-events-none" style={{ transform: 'translateX(-100%)' }}>
                    <div className="bg-[#06101A]/80 border border-white text-white font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                        [SEMICONDUCTOR_ARCHITECTURE]
                    </div>
                </Html>
            </group>

            <group position={[-1.5, -1.5, 2]}>
                <mesh>
                    <sphereGeometry args={[0.08, 8, 8]} />
                    <meshBasicMaterial color="#0E6B8C" />
                </mesh>
                <Html position={[0, -0.2, 0]} className="pointer-events-none">
                    <div className="bg-[#06101A]/80 border border-[#5A7A96] text-[#5A7A96] font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                        MARINE & MECHANICAL DYNAMICS
                    </div>
                </Html>
            </group>

            <group position={[1.5, -2, -1]}>
                <mesh>
                    <sphereGeometry args={[0.08, 8, 8]} />
                    <meshBasicMaterial color="#C75B1A" />
                </mesh>
                <Html position={[0, -0.2, 0]} className="pointer-events-none">
                    <div className="bg-[#06101A]/80 border border-accent text-accent font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap opacity-80">
                        AUTONOMOUS_ROBOTICS_LOBE
                    </div>
                </Html>
            </group>
        </group>
    )
}

export default function Team3D() {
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
                    camera={{ position: [0, 0, 8], fov: 45 }} 
                    gl={{ alpha: true, antialias: false, powerPreference: 'high-performance', stencil: false }}
                    dpr={[1, 1.5]}
                >
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1.5} color="#C75B1A" />
                    <TeamBrain />
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.5} />
                    <Environment preset="city" />
                </Canvas>
            ) : (
                <div className="w-full h-full bg-[#06101A]/10" />
            )}
        </div>
    )
}
