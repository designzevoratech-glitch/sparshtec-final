'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, ContactShadows, Html, Trail } from '@react-three/drei'
import * as THREE from 'three'

// --- HIGHLY DETAILED PROCEDURAL MANUFACTURING MODELS --- //

function SpindleMill({ active }: { active: boolean }) {
    const spindleRef = useRef<THREE.Group>(null)

    const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: '#5A7A96', metalness: 0.9, roughness: 0.2 }), [])
    const gold = useMemo(() => new THREE.MeshStandardMaterial({ color: '#C69C6D', metalness: 1.0, roughness: 0.1 }), [])
    const laser = useMemo(() => new THREE.MeshBasicMaterial({ color: '#C75B1A', transparent: true, opacity: 0.6 }), [])

    useFrame((state, delta) => {
        if (spindleRef.current) {
            if (active) {
                // Spin the CNC drill bit at extreme speeds
                spindleRef.current.rotation.y += delta * 20
                // Simulate z-axis plunge milling
                spindleRef.current.position.y = Math.sin(state.clock.elapsedTime * 4) * 0.2
            } else {
                spindleRef.current.rotation.y += delta * 1 // Idle spin
            }
        }
    })

    return (
        <group ref={spindleRef} position={[0, 0, 0]} scale={1.2}>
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

function MeasuringMicrometer() {
    const caliperRef = useRef<THREE.Group>(null)
    const steel = new THREE.MeshStandardMaterial({ color: '#EDF2F8', metalness: 0.6, roughness: 0.1 })
    const LCD = new THREE.MeshBasicMaterial({ color: '#0E6B8C' })

    useFrame((state) => {
        if (caliperRef.current) {
            // Slide back and forth capturing tolerance reading
            caliperRef.current.position.x = Math.sin(state.clock.elapsedTime * 2) * 0.5
        }
    })

    return (
        <group position={[0, 0, 0]} rotation={[0, 0, -Math.PI / 6]} scale={1.5}>
            {/* Main Frame */}
            <mesh material={steel} position={[-1, 0, 0]}>
                <boxGeometry args={[3, 0.2, 0.1]} />
            </mesh>
            {/* Fixed Jaw */}
            <mesh material={steel} position={[-2.4, -0.5, 0]}>
                <boxGeometry args={[0.2, 1.2, 0.1]} />
            </mesh>
            {/* Sliding Jaw & Digital LCD */}
            <group ref={caliperRef}>
                <mesh material={steel} position={[-1.5, -0.5, 0]}>
                    <boxGeometry args={[0.2, 1.2, 0.1]} />
                </mesh>
                <mesh material={LCD} position={[-1.5, 0.2, 0]}>
                    <boxGeometry args={[0.8, 0.4, 0.15]} />
                </mesh>
            </group>
            {/* Measured Object */}
            <mesh material={new THREE.MeshStandardMaterial({ color: '#C75B1A', metalness: 0.9, roughness: 0.1 })} position={[-1.95, -0.6, 0]}>
                <cylinderGeometry args={[0.3, 0.3, 0.5, 16]} />
            </mesh>
        </group>
    )
}

function MultiAxisTable() {
    const tableRef = useRef<THREE.Group>(null)
    const tableBase = new THREE.MeshStandardMaterial({ color: '#06101A', metalness: 0.5 })
    const gridMat = new THREE.MeshBasicMaterial({ color: '#5A7A96', wireframe: true })

    useFrame((state, delta) => {
        if (tableRef.current) {
            // Complex multi-axis tilt and rotate
            tableRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.3
            tableRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 1.5) * 0.2
            tableRef.current.position.x = Math.sin(state.clock.elapsedTime) * 0.5
        }
    })

    return (
        <group scale={1.5}>
            {/* Massive Foundation base */}
            <mesh material={tableBase} position={[0, -1, 0]}>
                <boxGeometry args={[3, 0.5, 3]} />
            </mesh>
            {/* The 5-Axis Rotating Trunnion Table */}
            <group ref={tableRef}>
                <mesh material={gridMat} position={[0, -0.5, 0]}>
                    <cylinderGeometry args={[1.5, 1.5, 0.2, 32]} />
                </mesh>
                {/* Machined block bolted to table */}
                <mesh material={new THREE.MeshStandardMaterial({ color: '#C75B1A', metalness: 1 })} position={[0, 0, 0]}>
                    <boxGeometry args={[1, 1, 1]} />
                </mesh>
            </group>
        </group>
    )
}

// --- DYNAMIC CONTROLLER --- //

export default function InteractiveManufacturing({ activeSection }: { activeSection: number }) {
    // activeSection mapping for Manufacturing:
    // 0: High Speed CNC Spindle Active
    // 1: Multi-Axis Trunnion Table
    // 2: Metrology Caliper Tolerance check

    return (
        <div className="absolute inset-0 z-0 h-[100%] w-full bg-[#06101A]">
            <Canvas camera={{ position: [2, 1, 5], fov: 45 }} gl={{ alpha: true, antialias: true }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={3} color="#EDF2F8" />
                <spotLight position={[-5, 5, -5]} angle={0.5} penumbra={1} intensity={5} color="#0E6B8C" castShadow />
                <spotLight position={[0, 0, 5]} angle={0.2} penumbra={1} intensity={10} color="#C75B1A" />

                <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.1}>
                    <group position={[0, 0, 0]}>

                        {/* SEC_01: CNC End Mill Spindle */}
                        {activeSection === 0 && (
                            <group>
                                <SpindleMill active={true} />
                                <Html position={[1.5, 1.5, 0]} center className="pointer-events-none">
                                    <div className="bg-[#06101A]/80 border border-accent text-accent font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                                        <span className="w-2 h-2 bg-accent inline-block rounded-full animate-ping mr-2" />
                                        24,000 RPM SPINDLE ACTIVE
                                    </div>
                                </Html>
                                <Html position={[-1.5, -0.5, 0]} center className="pointer-events-none">
                                    <div className="bg-[#06101A]/80 border border-[#EDF2F8] text-[#EDF2F8] font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                                        CARBIDE END MILL
                                    </div>
                                </Html>
                            </group>
                        )}

                        {/* SEC_02: Massive Trunnion Table */}
                        {activeSection === 1 && (
                            <group>
                                <MultiAxisTable />
                                <Html position={[2, -0.5, 0]} center className="pointer-events-none">
                                    <div className="bg-[#06101A]/80 border border-white text-white font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                                        <span className="w-2 h-2 bg-[#0E6B8C] inline-block rounded-full mr-2" />
                                        5-AXIS SIMULTANEOUS KINEMATICS
                                    </div>
                                </Html>
                                <Html position={[0, 1.5, 0]} center className="pointer-events-none">
                                    <div className="bg-[#06101A]/80 border border-[#C75B1A] text-[#C75B1A] font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                                        A-AXIS ROTATION ±120°
                                    </div>
                                </Html>
                            </group>
                        )}

                        {/* SEC_03: Micrometer Metrology Gauge */}
                        {activeSection === 2 && (
                            <group>
                                <MeasuringMicrometer />
                                <Html position={[0, 1.5, 0]} center className="pointer-events-none">
                                    <div className="bg-[#06101A]/80 border border-accent text-accent font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap shadow-[0_0_10px_rgba(199,91,26,0.5)]">
                                        TOLERANCE DETECTED: +0.002mm
                                    </div>
                                </Html>
                                <Html position={[-3.5, -0.5, 0]} center className="pointer-events-none">
                                    <div className="bg-[#06101A]/80 border border-[#5A7A96] text-[#5A7A96] font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                                        DIGITAL READOUT CALIBRATED
                                    </div>
                                </Html>
                            </group>
                        )}

                    </group>
                </Float>

                <ContactShadows position={[0, -2.5, 0]} opacity={0.6} scale={10} blur={2.5} far={4} color="#000000" />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.5} />
                <Environment preset="studio" />
            </Canvas>
        </div>
    )
}
