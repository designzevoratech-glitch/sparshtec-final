'use client'

import { useRef, useMemo, useState, useEffect, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, ContactShadows, Html, Trail, Sparkles, BakeShadows } from '@react-three/drei'
import * as THREE from 'three'

function SpindleMill({ active, opacity }: { active: boolean, opacity: number }) {
    const spindleRef = useRef<THREE.Group>(null)

    const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: '#5A7A96', metalness: 0.9, roughness: 0.2, transparent: true, opacity }), [opacity])
    const gold = useMemo(() => new THREE.MeshStandardMaterial({ color: '#C69C6D', metalness: 1.0, roughness: 0.1, transparent: true, opacity }), [opacity])
    const laser = useMemo(() => new THREE.MeshBasicMaterial({ color: '#C75B1A', transparent: true, opacity: 0.6 * opacity }), [opacity])

    useFrame((state, delta) => {
        if (spindleRef.current) {
            if (active) {
                // Spin the CNC drill bit at extreme speeds 
                spindleRef.current.rotation.y += delta * 30
                // Simulate z-axis plunge milling with high-frequency jitter 
                const jitter = (Math.random() - 0.5) * 0.05
                spindleRef.current.position.y = Math.sin(state.clock.elapsedTime * 8) * 0.2 + jitter
                spindleRef.current.position.x = jitter * 0.5
            } else {
                spindleRef.current.rotation.y += delta * 1 // Idle spin
            }
        }
    })
    return (
        <group ref={spindleRef} position={[0, 0, 0]} scale={1.2} visible={opacity > 0.01}>
            {/* Heavy Spindle Housing */}
            <mesh material={steel} position={[0, 1.5, 0]}>
                <cylinderGeometry args={[0.8, 0.8, 2, 32]} />
            </mesh>
            {/* Collet Chuck */}
            <mesh material={gold} position={[0, 0.3, 0]}>
                <cylinderGeometry args={[0.8, 0.4, 0.6, 16]} />
            </mesh>
            {/* Tungsten Carbide End Mill (The Drill Bit) */}
            <group position={[0, -0.6, 0]}>
                <mesh material={steel}>
                    <cylinderGeometry args={[0.15, 0.15, 1.2, 16]} />
                </mesh>
                {/* Flutes representation */}
                <mesh material={steel} rotation={[0, Math.PI / 4, 0]}>
                    <boxGeometry args={[0.3, 1.0, 0.05]} />
                </mesh>

                {/* Active Cutting Spark/Laser */}
                {active && (
                    <mesh position={[0, -0.6, 0]} material={laser}>
                        <sphereGeometry args={[0.2, 16, 16]} />
                    </mesh>
                )}
            </group>
        </group>
    )
}

function StylusProbe({ opacity }: { opacity: number }) {
    const probeRef = useRef<THREE.Group>(null)
    const [pulse, setPulse] = useState(0)
    const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: '#EDF2F8', metalness: 0.8, roughness: 0.1, transparent: true, opacity }), [opacity])
    const activeMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#0E6B8C', transparent: true, opacity: 0.4 * opacity, wireframe: true }), [opacity])

    useFrame((state) => {
        if (probeRef.current) {
            const t = state.clock.elapsedTime
            const phase = Math.floor((t * 0.5) % 4)
            const subPhase = (t * 0.5) % 1
            
            let targetX = 0, targetZ = 0
            if (phase === 0) { targetX = -0.5; targetZ = -0.5 }
            if (phase === 1) { targetX = 0.5; targetZ = -0.5 }
            if (phase === 2) { targetX = 0.5; targetZ = 0.5 }
            if (phase === 3) { targetX = -0.5; targetZ = 0.5 }

            const dive = Math.sin(subPhase * Math.PI) * 0.8
            probeRef.current.position.set(targetX * 2, 1.5 - dive, targetZ * 2)

            if (subPhase > 0.45 && subPhase < 0.55) setPulse(1)
            else if (pulse > 0) setPulse((p: number) => Math.max(0, p - 0.05))
        }
    })

    return (
        <group visible={opacity > 0.01}>
            <mesh position={[0, -0.5, 0]} material={activeMat}>
                <boxGeometry args={[2.5, 1, 2.5]} />
            </mesh>
            
            <group ref={probeRef}>
                <mesh position={[0, 2, 0]}>
                    <cylinderGeometry args={[0.05, 0.05, 4, 16]} />
                    <meshStandardMaterial color="#333" transparent opacity={opacity} />
                </mesh>
                <mesh position={[0, 0, 0]}>
                    <sphereGeometry args={[0.1, 16, 16]} />
                    <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={2 * opacity} transparent opacity={opacity} />
                </mesh>
                {pulse > 0 && (
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <torusGeometry args={[pulse * 2, 0.02, 16, 100]} />
                        <meshBasicMaterial color="#ffffff" transparent opacity={pulse * opacity} />
                    </mesh>
                )}
            </group>
        </group>
    )
}
function MultiAxisTable({ opacity }: { opacity: number }) {
    const tableRef = useRef<THREE.Group>(null)
    const toolRef = useRef<THREE.Mesh>(null)
    const tableBase = useMemo(() => new THREE.MeshStandardMaterial({ color: '#06101A', metalness: 0.5, transparent: true, opacity }), [opacity])
    const gridMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#5A7A96', wireframe: true, transparent: true, opacity: 0.5 * opacity }), [opacity])
    const objectMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#C75B1A', metalness: 1, transparent: true, opacity }), [opacity])
    useFrame((state) => {
        if (tableRef.current && toolRef.current) {
            const t = state.clock.elapsedTime
            tableRef.current.rotation.x = Math.sin(t * 0.5) * 0.4
            tableRef.current.rotation.z = Math.cos(t * 0.8) * 0.3
            
            const toolX = Math.sin(t * 1.5) * 0.8
            const toolZ = Math.cos(t * 1.5) * 0.8
            toolRef.current.position.set(toolX, 1.5, toolZ)
        }
    })

    return (
        <group scale={1.5} visible={opacity > 0.01}>
            <mesh material={tableBase} position={[0, -1, 0]}>
                <boxGeometry args={[3, 0.5, 3]} />
            </mesh>
            <group>
                <Trail width={2} length={5} color={new THREE.Color('#C75B1A')}>
                    <mesh ref={toolRef}>
                        <cylinderGeometry args={[0.02, 0.05, 1, 16]} />
                        <meshBasicMaterial color="#C75B1A" transparent opacity={opacity} />
                    </mesh>
                </Trail>
            </group>
            <group ref={tableRef}>
                <mesh material={gridMat} position={[0, -0.5, 0]}>
                    <cylinderGeometry args={[1.5, 1.5, 0.2, 32]} />
                </mesh>
                <mesh material={objectMat} position={[0, 0, 0]}>
                    <boxGeometry args={[1, 1, 1]} />
                </mesh>
                <mesh position={[0, 0, 0]}>
                    <boxGeometry args={[1.05, 1.05, 1.05]} />
                    <meshBasicMaterial color="#5A7A96" wireframe transparent opacity={0.2 * opacity} />
                </mesh>
            </group>
        </group>
    )
}

// --- DYNAMIC CONTROLLER --- //

function CameraRig({ activeSection }: { activeSection: number }) {
    const currentLookAt = useRef(new THREE.Vector3(0, 0, 0))
    useFrame((state) => {
        let targetPos = new THREE.Vector3(2, 1, 5)
        let targetLookAt = new THREE.Vector3(0, 0, 0)
        if (activeSection === 0) targetPos.set(4, 2, 3)
        if (activeSection === 1) { targetPos.set(6, 4, 8); targetLookAt.set(0, -0.5, 0) }
        if (activeSection === 2) { targetPos.set(-4, 3, 5); targetLookAt.set(0, 0, 0) }
        state.camera.position.lerp(targetPos, 0.05)
        currentLookAt.current.lerp(targetLookAt, 0.05)
        state.camera.lookAt(currentLookAt.current)
    })
    return null
}

function ManufacturingScene({ activeSection }: { activeSection: number }) {
    const [opacities, setOpacities] = useState([1, 0, 0])

    useFrame((state) => {
        setOpacities(prev => prev.map((op, i) => 
            THREE.MathUtils.lerp(op, i === activeSection ? 1 : 0, 0.1)
        ))
    })

    return (
        <group position={[0, 0, 0]}>
            <SpindleMill active={activeSection === 0} opacity={opacities[0]} />
            {opacities[0] > 0.01 && (
                <group>
                    <Sparkles count={100} scale={1} size={6} speed={4} color="#C75B1A" position={[0, -1, 0]} opacity={opacities[0]} />
                    <Sparkles count={50} scale={2} size={2} speed={2} color="#ffffff" position={[0, -1, 0]} opacity={opacities[0]} />
                    
                    <Html position={[1.5, 1.5, 0]} center className="pointer-events-none" style={{ opacity: opacities[0], transition: 'opacity 0.2s' }}>
                        <div className="bg-[#06101A]/80 border border-accent text-accent font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                            <span className="w-2 h-2 bg-accent inline-block rounded-full animate-ping mr-2" />
                            24,000 RPM SPINDLE ACTIVE
                        </div>
                    </Html>
                </group>
            )}

            <MultiAxisTable opacity={opacities[1]} />
            {opacities[1] > 0.01 && (
                <group>
                    <Html position={[2, -0.5, 0]} center className="pointer-events-none" style={{ opacity: opacities[1], transition: 'opacity 0.2s' }}>
                        <div className="bg-[#06101A]/80 border border-white text-white font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                            5-AXIS SIMULTANEOUS KINEMATICS
                        </div>
                    </Html>
                    <Html position={[0, 1.5, 0]} center className="pointer-events-none" style={{ opacity: opacities[1], transition: 'opacity 0.2s' }}>
                        <div className="bg-[#06101A]/80 border border-[#C75B1A] text-[#C75B1A] font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                            A-AXIS ROTATION ±120°
                        </div>
                    </Html>
                </group>
            )}

            <StylusProbe opacity={opacities[2]} />
            {opacities[2] > 0.01 && (
                <Html position={[0, 2.5, 0]} center className="pointer-events-none" style={{ opacity: opacities[2], transition: 'opacity 0.2s' }}>
                    <div className="bg-[#06101A]/95 border border-accent text-accent font-mono text-[10px] px-5 py-3 uppercase tracking-widest shadow-[0_0_30px_rgba(199,91,26,0.4)] backdrop-blur-xl rounded-sm">
                        <div className="flex flex-col gap-2">
                            <div className="flex justify-between items-center gap-8 border-b border-accent/20 pb-2">
                                <span className="text-[8px] text-gray-500">PROBE_STATUS</span>
                                <span className="text-white animate-pulse">ACTIVE_SCAN</span>
                            </div>
                            <span className="text-xl font-bold">
                                {(0.0021 + Math.sin(Date.now() * 0.01) * 0.0001).toFixed(4)}mm
                            </span>
                        </div>
                    </div>
                </Html>
            )}
        </group>
    )
}

export default function InteractiveManufacturing({ activeSection }: { activeSection: number }) {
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
                    camera={{ position: [2, 1, 5], fov: 45 }} 
                    gl={{ 
                        alpha: true, 
                        antialias: false, 
                        powerPreference: 'high-performance',
                        stencil: false,
                        depth: true
                    }}
                    dpr={[1, 1.5]}
                >
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={3} color="#EDF2F8" />
                    
                    <CameraRig activeSection={activeSection} />

                    <Suspense fallback={<Html center><div className="text-[#C75B1A] font-mono text-[8px] animate-pulse">OPTIMIZING_MACHINING_FLOW...</div></Html>}>
                        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.1}>
                            <ManufacturingScene activeSection={activeSection} />
                        </Float>
                        <BakeShadows />
                    </Suspense>

                    <ContactShadows position={[0, -2.5, 0]} opacity={0.6} scale={10} blur={2.5} far={4} color="#000000" />
                    <Environment preset="studio" />
                </Canvas>
            ) : (
                <div className="w-full h-full bg-[#06101A]/50" />
            )}
        </div>
    )
}
