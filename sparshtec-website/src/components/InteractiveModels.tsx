'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, ContactShadows, Html, Trail, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
// --- REAL .GLB MODELS FROM NET --- //

function RealJetEngine({ activeSection }: { activeSection: number }) {
    const { scene } = useGLTF('/assets/jet_engine.glb')
    const groupRef = useRef<THREE.Group>(null)

    useFrame((state, delta) => {
        if (!groupRef.current) return

        // Multi-Step Zoom Logic for "Show What's Next"
        let targetScale = 1.8
        if (activeSection === 1) targetScale = 3.2 // Deep zoom for analysis
        if (activeSection === 4) targetScale = 1.2 // Pull back for PLM cycle

        groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08)

        // Dynamic Positioning for focus
        const targetZ = activeSection === 1 ? 2 : 0
        groupRef.current.position.z += (targetZ - groupRef.current.position.z) * 0.05

        // Consistent rotation
        groupRef.current.rotation.y += delta * 0.4

        // Material Overrides for Sections
        scene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh
                if (activeSection === 1) {
                    mesh.material = new THREE.MeshBasicMaterial({ color: '#ff3300', wireframe: true, transparent: true, opacity: 0.5 })
                } else if (activeSection === 4) {
                    mesh.material = new THREE.MeshBasicMaterial({ color: '#0E6B8C', wireframe: true, transparent: true, opacity: 0.8 })
                } else {
                    // Restore original materials if needed, but for now we use a cool metallic look
                    mesh.material = new THREE.MeshStandardMaterial({ color: '#5A7A96', metalness: 1, roughness: 0.2 })
                }
            }
        })
    })

    return (
        <group ref={groupRef}>
            <primitive object={scene} />
        </group>
    )
}

function TurbofanEngine({ activeSection }: { activeSection: number }) {
    const groupRef = useRef<THREE.Group>(null)
    const rotorRef = useRef<THREE.Group>(null)
    const isAssembled = useRef(0)

    // Section 3 Animation State: Rocks
    const rock1Ref = useRef<THREE.Mesh>(null)
    const rock2Ref = useRef<THREE.Mesh>(null)

    // 3. ROCK DASH LOGIC (SEC 3)
    const clashLightRef = useRef<THREE.PointLight>(null)

    useFrame((state, delta) => {
        if (!groupRef.current) return

        // 1. ROTATION LOGIC (SEC 1-5)
        if (rotorRef.current) {
            const rotSpeed = activeSection === 0 ? 3 : (activeSection === 5 ? 0.5 : 1.5)
            rotorRef.current.rotation.z += delta * rotSpeed
        }

        // 2. ASSEMBLY LOGIC (SEC 4)
        if (activeSection === 3) {
            groupRef.current.children.forEach((child, i) => {
                if (child.name === 'part') {
                    child.position.lerp(new THREE.Vector3(0, 0, 0), 0.08)
                    child.rotation.x += (0 - child.rotation.x) * 0.08
                }
            })
        } else if (activeSection < 3) {
            // Explode them far out with rotation
            groupRef.current.children.forEach((child, i) => {
                if (child.name === 'part') {
                    const offset = new THREE.Vector3(Math.cos(i) * 8, Math.sin(i) * 8, Math.sin(i * 1.5) * 8)
                    child.position.lerp(offset, 0.03)
                    child.rotation.x += delta * 2
                }
            })
        } else {
            // Keep them solid
            groupRef.current.children.forEach((child) => {
                if (child.name === 'part') child.position.set(0, 0, 0)
            })
        }

        // 3. ROCK DASH LOGIC (SEC 3)
        if (activeSection === 2) {
            if (rock1Ref.current && rock2Ref.current) {
                const cycle = (state.clock.elapsedTime * 0.8) % 2
                if (cycle < 1) {
                    const dist = 12 * (1 - cycle)
                    rock1Ref.current.position.x = -dist
                    rock2Ref.current.position.x = dist
                    rock1Ref.current.visible = true
                    rock2Ref.current.visible = true
                    if (clashLightRef.current) clashLightRef.current.intensity = 0
                } else {
                    rock1Ref.current.visible = false
                    rock2Ref.current.visible = false
                    // Flare out the light at collision
                    if (clashLightRef.current) clashLightRef.current.intensity = Math.max(0, 100 * (1.2 - cycle) * 5)
                }
            }
        } else {
            if (clashLightRef.current) clashLightRef.current.intensity = 0
        }
    })

    return (
        <group ref={groupRef} scale={1.2}>
            {/* CORE ASSEMBLY - DETAILED PARTS */}

            {/* Outer Nacelle Ring */}
            <mesh name="part">
                <torusGeometry args={[2.5, 0.05, 16, 100]} />
                <meshStandardMaterial color={activeSection === 1 ? "#ff3300" : "#2A3F52"} wireframe={activeSection === 1} />
            </mesh>

            {/* Intake Cowling */}
            <mesh name="part" position={[0, 0, 1]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[2.4, 2.5, 0.8, 64, 1, true]} />
                <meshStandardMaterial color="#06101A" side={THREE.DoubleSide} metalness={1} roughness={0.1} />
            </mesh>

            {/* Core Spool */}
            <mesh name="part" rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.4, 0.5, 3.5, 32]} />
                <meshStandardMaterial color="#1A2F42" metalness={1} roughness={0.2} emissive={activeSection === 1 ? "#ff0000" : "#000000"} emissiveIntensity={2} />
            </mesh>

            {/* MAIN FAN ROTOR */}
            <group ref={rotorRef} name="part">
                {[...Array(22)].map((_, i) => (
                    <mesh key={i} rotation={[0, 0, (i / 22) * Math.PI * 2]} position={[0, 0, 1.2]}>
                        <boxGeometry args={[0.08, 1.9, 0.4]} />
                        <meshStandardMaterial
                            color={activeSection === 1 ? "#ff3300" : "#EDF2F8"}
                            metalness={1}
                            roughness={0}
                            wireframe={activeSection === 1}
                        />
                    </mesh>
                ))}
                {/* Nose Cone */}
                <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 1.5]}>
                    <coneGeometry args={[0.5, 1, 32]} />
                    <meshStandardMaterial color="#0A1A2F" metalness={1} />
                </mesh>
            </group>

            {/* SECTION 3: ROCKS & CLASH LIGHT */}
            {activeSection === 2 && (
                <group>
                    <pointLight ref={clashLightRef} position={[0, 0, 2]} color="#C75B1A" intensity={0} />
                    <mesh ref={rock1Ref}>
                        <dodecahedronGeometry args={[1.2, 0]} />
                        <meshStandardMaterial color="#222" roughness={1} />
                    </mesh>
                    <mesh ref={rock2Ref}>
                        <dodecahedronGeometry args={[1.5, 0]} />
                        <meshStandardMaterial color="#333" roughness={1} />
                    </mesh>
                </group>
            )}

            {/* SECTION 5: PLM CYCLE RING */}
            {activeSection === 4 && (
                <group position={[0, 0, 2]}>
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <torusGeometry args={[3.5, 0.015, 16, 120]} />
                        <meshBasicMaterial color="#C75B1A" transparent opacity={0.6} />
                    </mesh>
                    {["CONCEPT", "PLAN", "DESIGN", "BUILD", "VALIDATE", "SUPPORT"].map((text, i) => (
                        <Html key={text} position={[Math.cos((i / 6) * Math.PI * 2) * 3.5, Math.sin((i / 6) * Math.PI * 2) * 3.5, 0]} center>
                            <div className="bg-black/80 border border-accent text-accent text-[8px] font-mono px-3 py-1 rounded-full shadow-[0_0_15px_rgba(199,91,26,0.5)] whitespace-nowrap">
                                {text}
                            </div>
                        </Html>
                    ))}
                </group>
            )}
        </group>
    )
}

function DefenseDrone() {
    const { scene } = useGLTF('/assets/drone.glb')
    const groupRef = useRef<THREE.Group>(null)

    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 1.5
        }

        // Blueprint effect for Drone
        scene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh
                mesh.material = new THREE.MeshBasicMaterial({ color: '#0E6B8C', wireframe: true, transparent: true, opacity: 0.5 })
            }
        })
    })

    return (
        <group ref={groupRef}>
            <primitive object={scene} scale={2.5} rotation={[0, Math.PI, 0]} />
        </group>
    )
}

// --- PRELOAD ---
useGLTF.preload('/assets/jet_engine.glb')
useGLTF.preload('/assets/drone.glb')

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
            <Canvas camera={{ position: [0, 0, 10], fov: 45 }} gl={{ alpha: true, antialias: true }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={3} color="#EDF2F8" />
                <spotLight position={[-10, 10, 10]} intensity={10} color="#0E6B8C" />
                <spotLight position={[10, -10, 10]} intensity={10} color="#C75B1A" />

                <Float speed={2} rotationIntensity={0.2} floatIntensity={0.2}>
                    <group position={[0, 0, 0]}>

                        {/* ENGINE RENDERS (SEC 0-4) */}
                        {activeSection >= 0 && activeSection <= 4 && (
                            <group>
                                {/* We now use the REAL JET ENGINE model for specific sections */}
                                {(activeSection === 0 || activeSection === 1 || activeSection === 4) ? (
                                    <RealJetEngine activeSection={activeSection} />
                                ) : (
                                    <TurbofanEngine activeSection={activeSection} />
                                )}

                                {activeSection === 1 && (
                                    <group>
                                        <Html position={[1.5, 1.2, 0]} center>
                                            <div className="bg-black/50 border border-red-500 text-red-500 font-mono text-[7px] p-1 uppercase">NODE_A_THRUST_PEAK</div>
                                        </Html>
                                        <Html position={[-1, -1.5, 0]} center>
                                            <div className="bg-black/50 border border-blue-500 text-blue-500 font-mono text-[7px] p-1 uppercase">NODE_B_THERMAL_SCAN</div>
                                        </Html>
                                    </group>
                                )}
                            </group>
                        )}

                        {/* DRONE BLUEPRINT (SEC 5) */}
                        {activeSection === 5 && (
                            <group>
                                <DefenseDrone />
                                <Html position={[0, -2, 0]} center>
                                    <div className="bg-[#06101A]/80 border border-[#0E6B8C] text-[#0E6B8C] font-mono text-[9px] px-3 py-1 uppercase tracking-widest whitespace-nowrap">
                                        BLUEPRINT_UAV_V4.2
                                    </div>
                                </Html>
                            </group>
                        )}

                    </group>
                </Float>

                <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={15} blur={1} far={10} color="#000000" />
                <OrbitControls enableZoom={false} enablePan={false} />
                <Environment preset="night" />
            </Canvas>
        </div>
    )
}
