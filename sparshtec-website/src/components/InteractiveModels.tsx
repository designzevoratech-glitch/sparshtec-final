'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, ContactShadows, Html, Trail } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'

// --- THREE.JS PROCEDURAL MODELS --- //

function WingBoxStructure({ isWireframe, isCarbon }: { isWireframe: boolean, isCarbon: boolean }) {
    const meshRef = useRef<THREE.Group>(null)

    const material = useMemo(() => new THREE.MeshStandardMaterial({
        color: isCarbon ? '#000000' : (isWireframe ? '#0E6B8C' : '#5A7A96'),
        metalness: isCarbon ? 0.3 : 0.8,
        roughness: isCarbon ? 0.9 : 0.2,
        wireframe: isWireframe
    }), [isWireframe, isCarbon])

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
        }
    })

    return (
        <group ref={meshRef}>
            <mesh material={material} position={[0, 0, 0]} rotation={[0, 0, Math.PI / 8]}>
                <boxGeometry args={[4, 0.2, 1.5]} />
            </mesh>
            {/* Ribs */}
            {[-1.5, -0.5, 0.5, 1.5].map((x, i) => (
                <mesh key={i} material={material} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 8]}>
                    <boxGeometry args={[0.1, 0.3, 1.4]} />
                </mesh>
            ))}
        </group>
    )
}

function AssemblyParts({ explode }: { explode: boolean }) {
    const topRef = useRef<THREE.Mesh>(null)
    const bottomRef = useRef<THREE.Mesh>(null)

    const mat = new THREE.MeshStandardMaterial({ color: '#C75B1A', metalness: 0.9 })

    useFrame(() => {
        if (topRef.current && bottomRef.current) {
            // Smoothly interpolate positions based on explode state using GSAP math approach in useFrame
            const targetY = explode ? 1.5 : 0.2
            const currentY = topRef.current.position.y
            topRef.current.position.y += (targetY - currentY) * 0.05
            bottomRef.current.position.y += (-targetY - bottomRef.current.position.y) * 0.05
        }
    })

    return (
        <group>
            <mesh ref={topRef} material={mat}>
                <cylinderGeometry args={[1, 1, 0.2, 32]} />
            </mesh>
            <mesh ref={bottomRef} material={mat}>
                <cylinderGeometry args={[1, 1, 0.2, 32]} />
            </mesh>
            <mesh material={new THREE.MeshStandardMaterial({ color: '#5A7A96', metalness: 0.9 })}>
                <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
            </mesh>
        </group>
    )
}

function DefenseUAV() {
    const uavRef = useRef<THREE.Group>(null)
    const mat = new THREE.MeshStandardMaterial({ color: '#06101A', metalness: 0.8, roughness: 0.1 })
    const glow = new THREE.MeshBasicMaterial({ color: '#C75B1A' })

    useFrame((state, delta) => {
        if (uavRef.current) {
            // Spin very fast to look like an active defense platform
            uavRef.current.rotation.y += delta * 2
            uavRef.current.rotation.x += delta * 1
        }
    })

    return (
        <group ref={uavRef} scale={1.5}>
            <Trail width={5} length={8} color={new THREE.Color('#C75B1A')} attenuation={(t) => t * t}>
                <mesh material={mat}>
                    <octahedronGeometry args={[1, 0]} />
                </mesh>
            </Trail>
            <mesh material={glow}>
                <icosahedronGeometry args={[0.5, 1]} />
            </mesh>
        </group>
    )
}

// --- DYNAMIC CONTROLLER --- //

export default function InteractiveModels({ activeSection }: { activeSection: number }) {
    // activeSection ranges from 0 to 5

    return (
        <div className="absolute inset-0 z-0 h-[100%] w-full bg-[#06101A]">
            <Canvas camera={{ position: [2, 2, 5], fov: 45 }} gl={{ alpha: true, antialias: true }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={3} color="#EDF2F8" />
                <spotLight position={[-5, 5, -5]} angle={0.5} penumbra={1} intensity={5} color="#0E6B8C" castShadow />
                <spotLight position={[0, 0, 5]} angle={0.2} penumbra={1} intensity={10} color="#C75B1A" />

                <Float speed={2} rotationIntensity={0.2} floatIntensity={0.2}>
                    <group position={[0, 0, 0]}>
                        {/* SEC_01: Primary Structure - Clean Wingbox */}
                        {activeSection === 0 && (
                            <group>
                                <WingBoxStructure isWireframe={false} isCarbon={false} />
                                <Html position={[2, 1, 0]} center className="pointer-events-none">
                                    <div className="bg-[#06101A]/80 border border-accent text-accent font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                                        <span className="w-2 h-2 bg-accent inline-block rounded-full animate-ping mr-2" />
                                        Primary Airframe Structure
                                    </div>
                                </Html>
                            </group>
                        )}

                        {/* SEC_02: Structural Analysis - Stress Wireframe */}
                        {activeSection === 1 && (
                            <group>
                                <WingBoxStructure isWireframe={true} isCarbon={false} />
                                <Html position={[-1, 1.5, 0]} center className="pointer-events-none">
                                    <div className="bg-[#06101A]/80 border border-white text-white font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                                        FEA Stress Concentration High
                                    </div>
                                </Html>
                            </group>
                        )}

                        {/* SEC_03: Composite - Black Carbon Material */}
                        {activeSection === 2 && (
                            <group>
                                <WingBoxStructure isWireframe={false} isCarbon={true} />
                                <Html position={[1.5, -1, 0]} center className="pointer-events-none">
                                    <div className="bg-[#06101A]/80 border border-[#0E6B8C] text-[#0E6B8C] font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                                        CFRP Laminate Layup
                                    </div>
                                </Html>
                            </group>
                        )}

                        {/* SEC_04: DFMA - Exploding / Assembling Cylinders */}
                        {activeSection === 3 && (
                            <group>
                                <AssemblyParts explode={false} />
                                <Html position={[0, 1.5, 0]} center className="pointer-events-none">
                                    <div className="bg-[#06101A]/80 border border-white text-white font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                                        DFMA Tol: ±0.002mm
                                    </div>
                                </Html>
                            </group>
                        )}

                        {/* SEC_05: PLM / Exploded View */}
                        {activeSection === 4 && (
                            <group>
                                <AssemblyParts explode={true} />
                                <Html position={[0, 2, 0]} center className="pointer-events-none">
                                    <div className="bg-[#06101A]/80 border border-accent text-accent font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                                        ECR Exploded Assembly
                                    </div>
                                </Html>
                            </group>
                        )}

                        {/* SEC_06: UAV Defense */}
                        {activeSection === 5 && (
                            <group>
                                <DefenseUAV />
                                <Html position={[0, -2, 0]} center className="pointer-events-none">
                                    <div className="bg-[#06101A]/80 border border-[#C75B1A] text-[#C75B1A] font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                                        Autonomous Target Lock
                                    </div>
                                </Html>
                            </group>
                        )}
                    </group>
                </Float>

                <ContactShadows position={[0, -2, 0]} opacity={0.6} scale={10} blur={2.5} far={4} color="#000000" />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.5} />
                <Environment preset="night" />
            </Canvas>
        </div>
    )
}
