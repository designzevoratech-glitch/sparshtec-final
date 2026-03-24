'use client'

import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, ContactShadows, Html, Trail, useGLTF, Center, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
// --- REAL .GLB MODELS FROM NET --- //

function RealJetEngine({ activeSection, flashValue }: { activeSection: number, flashValue?: number }) {
    const { scene } = useGLTF('/assets/real_engine.glb')
    const groupRef = useRef<THREE.Group>(null)
    const sectionTimeAccumulated = useRef(0)
    const lastSection = useRef(activeSection)

    useFrame((state, delta) => {
        if (!groupRef.current) return

        if (lastSection.current !== activeSection) {
            sectionTimeAccumulated.current = 0
            lastSection.current = activeSection
        }
        sectionTimeAccumulated.current += delta
        const sectionTime = sectionTimeAccumulated.current

        // Multi-Step Zoom Logic for "Show What's Next"
        let targetScale = 0.0065 // Base scale
        if (activeSection === 0) targetScale = 0.0055 // Zoom out slightly for primary
        if (activeSection === 1) targetScale = 0.0085 // Deep zoom for analysis
        if (activeSection === 4) targetScale = 0.0055 // Proper zoom for PLM (not too far)
        // Important: in section 2 (rocks mixing), we show it zooming out from the flash
        if (activeSection === 2) targetScale = 0.0065
        // DFMA Assembly section
        if (activeSection === 3) targetScale = 0.0065

        groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08)

        // Dynamic Positioning for focus - ensure it doesn't break out of the box
        let targetZ = 0
        let targetY = 0
        let targetX = 0
        if (activeSection === 1) { targetZ = 1; targetY = -0.5 }
        // Move model to the left for PLM (Section 4)
        if (activeSection === 4) { targetX = -2.5 }
        
        groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.05
        groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.05
        groupRef.current.position.z += (targetZ - groupRef.current.position.z) * 0.05

        // Consistent rotation
        groupRef.current.rotation.y += delta * 0.4

        // Visibility & Material Overrides & Assembly Expode Logic
        scene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh

                // Initialize Explode Positions for Assembly (SEC 3)
                if (!mesh.userData.originalPos) {
                    mesh.userData.originalPos = mesh.position.clone()
                    // Ultra-wide dispersion for DFMA (increased from 1500 to 3000)
                    mesh.userData.explodedPos = mesh.position.clone().add(
                        new THREE.Vector3((Math.random() - 0.5) * 3000, (Math.random() - 0.5) * 3000, (Math.random() - 0.5) * 3000)
                    )
                    mesh.userData.originalRot = mesh.rotation.clone()
                    mesh.userData.explodedRot = new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI)
                }

                // Apply Explode/Assemble/Isolation Logic
                if (activeSection === 3) {
                    // DFMA & Assembly: Dismantle -> Turn in box -> Wait 2s -> Assemble (NO LOOP)
                    // Total sequence: 0-1.5s (Dismantle), 1.5-4s (Turn around), 4-6s (Wait), 6s+ (Assemble)
                    const sequenceTime = sectionTime // Removed % 8 to stop looping
                    
                    if (sequenceTime < 1.5) {
                        // Phase 1: Dismantle (Explode)
                        const p = Math.min(1, sequenceTime / 1.5)
                        mesh.position.lerpVectors(mesh.userData.originalPos, mesh.userData.explodedPos, p)
                        mesh.rotation.copy(mesh.userData.originalRot)
                    } else if (sequenceTime < 4) {
                        // Phase 2: Turn around in the box (Orbital Rotation)
                        const p = (sequenceTime - 1.5) / 2.5
                        const angle = p * Math.PI * 2
                        // Orbit the exploded position slightly to give "turning" feel
                        const orbitX = Math.cos(angle + (mesh.id * 0.1)) * 100
                        const orbitY = Math.sin(angle + (mesh.id * 0.1)) * 100
                        mesh.position.copy(mesh.userData.explodedPos).add(new THREE.Vector3(orbitX, orbitY, 0))
                        // Also rotate the mesh itself
                        mesh.rotation.x += delta * 2
                        mesh.rotation.y += delta * 3
                    } else if (sequenceTime < 6) {
                        // Phase 3: Wait 2 seconds
                        mesh.position.lerp(mesh.userData.explodedPos, 0.1)
                        // Stop rotation gradually
                        mesh.rotation.x += (mesh.userData.originalRot.x - mesh.rotation.x) * 0.05
                    } else {
                        // Phase 4: Assemble (Stay Assembled)
                        const p = Math.min(1, (sequenceTime - 6) / 1.5)
                        // Staggered assembly
                        const stagger = (mesh.id % 50) * 0.005 // max 0.245
                        const stp = Math.max(0, Math.min(1, (p - stagger) / (1 - 0.25))) // Normalize so all reach 1 at p=1
                        mesh.position.lerpVectors(mesh.userData.explodedPos, mesh.userData.originalPos, stp)
                        mesh.rotation.copy(mesh.userData.originalRot)
                    }
                } else if (activeSection === 1) {
                    // Structural Analysis: Pull ONE part out (using an arbitrary index/name)
                    // Let's pull out a mesh that is somewhat central or recognizable
                    if (mesh.name.includes('bolt') || mesh.name.includes('cylinder') || mesh.id % 20 === 0) {
                        const pullOut = mesh.userData.originalPos.clone().add(new THREE.Vector3(0, 150, 200))
                        mesh.position.lerp(pullOut, 0.05)
                    } else {
                        mesh.position.lerp(mesh.userData.originalPos, 0.05)
                    }
                    mesh.rotation.copy(mesh.userData.originalRot)
                } else if (activeSection < 3 && activeSection !== 1 && activeSection !== 0) {
                    // During rock clash (Sec 2) - stay exploded IF rock haven't hit yet? 
                    // No, user wants "complete model to be displayed" after clash.
                    // So if it's Sec 2, we show it assembled but fading in.
                    mesh.position.copy(mesh.userData.originalPos)
                    mesh.rotation.copy(mesh.userData.originalRot)
                } else {
                    // Static Assembly (Sec 0, 4 or Sec 2 after clash)
                    mesh.position.lerp(mesh.userData.originalPos, 0.1)
                    mesh.rotation.copy(mesh.userData.originalRot)
                }

                // Apply Materials
                if (activeSection === 1) {
                    mesh.material = new THREE.MeshBasicMaterial({ color: '#ff3300', wireframe: true, transparent: true, opacity: 0.5 })
                } else if (activeSection === 4) {
                    mesh.material = new THREE.MeshBasicMaterial({ color: '#0E6B8C', wireframe: true, transparent: true, opacity: 0.8 })
                } else {
                    mesh.material = new THREE.MeshStandardMaterial({ color: '#5A7A96', metalness: 0.8, roughness: 0.4 })
                }
                
                // Opacity flash effect for Section 2 (rock clash)
                if (activeSection === 2 && flashValue !== undefined) {
                    mesh.material.transparent = true
                    // Smoother fade in
                    const targetOpacity = flashValue > 0.4 ? 1 : 0
                    mesh.material.opacity += (targetOpacity - mesh.material.opacity) * 0.1
                } else {
                    mesh.material.transparent = false
                    mesh.material.opacity = 1
                }
            }
        })
    })

    return (
        <group ref={groupRef}>
            <Center>
                <primitive object={scene} />
            </Center>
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
    const rockAnimProgress = useRef(0)
    const lastSection = useRef(activeSection)

    // 3. ROCK DASH LOGIC (SEC 3) -> now mapped correctly to activeSection === 2
    const clashLightRef = useRef<THREE.PointLight>(null)
    const [flashEffect, setFlashEffect] = useState(0) // Used to tell RealJetEngine when to appear

    useFrame((state, delta) => {
        if (!groupRef.current) return

        // 1. ROTATION LOGIC
        if (rotorRef.current) {
            const rotSpeed = activeSection === 0 ? 3 : (activeSection === 5 ? 0.5 : 1.5)
            rotorRef.current.rotation.z += delta * rotSpeed
        }

        // 2. ASSEMBLY LOGIC (SEC 3, index 3 is DFMA & Assembly)
        // Now handled by RealJetEngine for unified logic

        // 3. ROCK DASH LOGIC (SEC 2)
        if (activeSection === 2) {
            // Reset progress if we just entered Section 2
            if (lastSection.current !== 2) {
                rockAnimProgress.current = 0
            }
            
            if (rock1Ref.current && rock2Ref.current) {
                // Slower animation: progress goes from 0 to 2 over 5 seconds
                // We'll add some acceleration as they get closer
                const acceleration = rockAnimProgress.current < 1 ? (1 + rockAnimProgress.current * 2) : 1
                rockAnimProgress.current = Math.min(2, rockAnimProgress.current + delta * 0.35 * acceleration)
                const progress = rockAnimProgress.current
                
                // Camera Shake logic
                if (progress > 0.95 && progress < 1.3) {
                    state.camera.position.x += (Math.random() - 0.5) * 0.15
                    state.camera.position.y += (Math.random() - 0.5) * 0.15
                    state.camera.lookAt(0, 0, 0)
                } else {
                    state.camera.position.lerp(new THREE.Vector3(0, 0, 10), 0.1)
                }

                if (progress < 1) {
                    // Rocks moving towards each other (slower then zoom!)
                    const dist = 14 * Math.pow(1 - progress, 1.5)
                    
                    // Add some "unstable" vibration as they get closer
                    const vibrate = progress > 0.7 ? (Math.random() - 0.5) * 0.1 : 0
                    
                    rock1Ref.current.position.x = -dist + vibrate
                    rock1Ref.current.position.y = vibrate
                    rock1Ref.current.rotation.z += delta * (5 + progress * 10)
                    
                    rock2Ref.current.position.x = dist - vibrate
                    rock2Ref.current.position.y = -vibrate
                    rock2Ref.current.rotation.z -= delta * (4 + progress * 8)
                    
                    rock1Ref.current.visible = true
                    rock2Ref.current.visible = true
                    if (clashLightRef.current) clashLightRef.current.intensity = 0
                    setFlashEffect(0)
                } else {
                    // They clashed and mixed into the engine
                    rock1Ref.current.visible = false
                    rock2Ref.current.visible = false
                    // Flare out the light at collision, then fade
                    const peak = 1.0
                    const flash = Math.max(0, 200 * (1.6 - progress) * 2)
                    if (clashLightRef.current) clashLightRef.current.intensity = flash
                    // Reveal the engine and KEEP IT VISIBLE (no loop)
                    setFlashEffect(Math.min(1, progress > 1.25 ? 1 : flash / 200))
                }
            }
        } else {
            if (clashLightRef.current) clashLightRef.current.intensity = 0
            if (activeSection !== 2) setFlashEffect(0)
        }
        lastSection.current = activeSection
    })

    return (
        <group ref={groupRef} scale={1.2}>
            {activeSection === 2 && (
                <group scale={1} visible={flashEffect > 0.1}>
                    <RealJetEngine activeSection={2} flashValue={flashEffect} />
                    {/* User requested removal of after effects like smoke/glitter after rocks clash */}
                </group>
            )}

            {/* SECTION 2: ROCKS & CLASH LIGHT */}
            {activeSection === 2 && (
                <group>
                    <pointLight ref={clashLightRef} position={[0, 0, 2]} color="#C75B1A" intensity={0} />
                    
                    {/* Rock 1: Core Fragment Cluster */}
                    <group ref={rock1Ref}>
                        <mesh>
                            <dodecahedronGeometry args={[1.2, 0]} />
                            <meshStandardMaterial color="#1a1a1a" roughness={1} metalness={0.2} />
                        </mesh>
                        {/* Shards around it */}
                        {[...Array(5)].map((_, i) => (
                            <mesh key={i} position={[Math.sin(i) * 0.8, Math.cos(i) * 0.8, 0]} rotation={[i, i, i]}>
                                <icosahedronGeometry args={[0.3, 0]} />
                                <meshStandardMaterial color="#333" roughness={0.8} />
                            </mesh>
                        ))}
                        <pointLight intensity={2} distance={3} color="#C75B1A" />
                    </group>

                    {/* Rock 2: Core Fragment Cluster */}
                    <group ref={rock2Ref}>
                        <mesh>
                            <dodecahedronGeometry args={[1.5, 0]} />
                            <meshStandardMaterial color="#222" roughness={1} metalness={0.1} />
                        </mesh>
                        {/* Shards around it */}
                        {[...Array(6)].map((_, i) => (
                            <mesh key={i} position={[Math.cos(i) * 1, Math.sin(i) * 1, 0]} rotation={[i, i, i]}>
                                <octahedronGeometry args={[0.4, 0]} />
                                <meshStandardMaterial color="#444" roughness={0.7} />
                            </mesh>
                        ))}
                        <pointLight intensity={2} distance={3} color="#0E6B8C" />
                    </group>
                </group>
            )}
        </group>
    )
}

function DefenseDrone() {
    const { scene } = useGLTF('/assets/airplane.glb')
    const groupRef = useRef<THREE.Group>(null)

    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.5
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2
        }

        // Blueprint effect for Drone/UAV
        scene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh
                mesh.material = new THREE.MeshStandardMaterial({ 
                    color: '#0E6B8C', 
                    wireframe: true, 
                    transparent: true, 
                    opacity: 0.8, // Increased visibility
                    emissive: '#0E6B8C',
                    emissiveIntensity: 1.5 // Techy glow
                })
            }
        })
    })

    return (
        <group ref={groupRef}>
            <Center>
                <primitive object={scene} scale={0.12} /> {/* Further increased from 0.05 to make it really "BIG" */}
            </Center>
            {/* Techy HUD circles */}
            <group rotation={[Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
                <mesh>
                    <torusGeometry args={[2.5, 0.02, 16, 100]} />
                    <meshBasicMaterial color="#0E6B8C" transparent opacity={0.3} />
                </mesh>
                <mesh rotation={[0, 0, Math.PI / 4]}>
                    <torusGeometry args={[2.8, 0.01, 16, 100]} />
                    <meshBasicMaterial color="#0E6B8C" transparent opacity={0.1} />
                </mesh>
            </group>
            <Sparkles count={50} scale={5} size={2} speed={0.5} color="#0E6B8C" />
        </group>
    )
}

// --- PRELOAD ---
useGLTF.preload('/assets/real_engine.glb')
useGLTF.preload('/assets/airplane.glb')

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
                                {/* We now use the REAL JET ENGINE model for ALL sections (0-4)
                                    because Section 3 needs to assemble the real parts, and Section 2 reveals it! */}
                                {(activeSection === 0 || activeSection === 1 || activeSection === 3 || activeSection === 4) ? (
                                    <RealJetEngine activeSection={activeSection} />
                                ) : (
                                    <TurbofanEngine activeSection={activeSection} />
                                )}

                                 {activeSection === 1 && (
                                    <group>
                                        <Html position={[1.5, 2.5, 0]} center>
                                            <div className="bg-accent/20 border border-accent text-accent font-mono text-[9px] p-3 uppercase backdrop-blur-xl rounded-lg shadow-[0_0_20px_rgba(199,91,26,0.4)]">
                                                <span className="w-2 h-2 bg-accent rounded-full inline-block animate-pulse mr-2"/>
                                                ISOLATED_COMPONENT_SCAN
                                            </div>
                                        </Html>
                                        <Html position={[-1, -1.5, 0]} center>
                                            <div className="bg-blue-500/10 border border-blue-500 text-blue-500 font-mono text-[7px] p-2 uppercase backdrop-blur-md rounded-md">
                                                <span className="w-2 h-2 bg-blue-500 rounded-full inline-block animate-pulse mr-2"/>
                                                CORE_STABILITY_PASS
                                            </div>
                                        </Html>
                                    </group>
                                )}

                                {/* SECTION 4: PLM LIFECYCLE CHART (Rendered here so it shows with RealJetEngine) */}
                                {activeSection === 4 && (
                                    <group position={[4, 0, 0]}>
                                        <Html center>
                                            <div className="flex flex-col gap-2 p-6 bg-black/60 backdrop-blur-xl border border-accent/30 rounded-2xl shadow-[0_0_40px_rgba(199,91,26,0.2)] w-[300px]">
                                                <h3 className="text-accent font-mono text-xs mb-2 border-b border-accent/20 pb-2 uppercase tracking-widest">Model Lifecycle Stage</h3>
                                                {[
                                                    { stage: "Concept", val: 100, color: "bg-accent" },
                                                    { stage: "Design", val: 85, color: "bg-accent/80" },
                                                    { stage: "Prototyping", val: 60, color: "bg-accent/60" },
                                                    { stage: "Testing", val: 40, color: "bg-accent/40" },
                                                    { stage: "Production", val: 15, color: "bg-accent/20" }
                                                ].map((item, i) => (
                                                    <div key={i} className="flex flex-col gap-1">
                                                        <div className="flex justify-between text-[10px] font-mono text-gray-400 uppercase">
                                                            <span>{item.stage}</span>
                                                            <span>{item.val}%</span>
                                                        </div>
                                                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                                            <div 
                                                                className={`h-full ${item.color} shadow-[0_0_10px_rgba(199,91,26,0.5)] transition-all duration-1000`}
                                                                style={{ width: `${item.val}%`, transitionDelay: `${i * 100}ms` }}
                                                            />
                                                        </div>
                                                    </div>
                                                ))}
                                                <div className="mt-4 pt-4 border-t border-accent/20 flex items-center justify-between">
                                                    <span className="text-accent font-mono text-[9px] animate-pulse">ACTIVE_SYNC_ESTABLISHED</span>
                                                    <div className="flex gap-1">
                                                        <div className="w-1 h-3 bg-accent/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                                        <div className="w-1 h-3 bg-accent/60 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                                                        <div className="w-1 h-3 bg-accent/80 rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
                                                    </div>
                                                </div>
                                            </div>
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
