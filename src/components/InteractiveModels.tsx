'use client'

import { useRef, useMemo, useState, useEffect, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, ContactShadows, Html, useGLTF, Center, BakeShadows } from '@react-three/drei'
import * as THREE from 'three'

// --- MATERIALS --- //

function useSeniorDesignerMaterials() {
    return useMemo(() => ({
        main: new THREE.MeshPhysicalMaterial({
            color: '#080808',
            metalness: 0.9,
            roughness: 0.05,
            clearcoat: 1,
            clearcoatRoughness: 0.1,
            emissive: '#000'
        }),
        orangeBlueprint: new THREE.MeshPhysicalMaterial({
            color: '#FF6B00',
            wireframe: true,
            transparent: true,
            opacity: 0.8,
            emissive: '#FF6B00',
            emissiveIntensity: 1.2,
            metalness: 0,
            roughness: 1
        })
    }), [])
}

// --- HUD COMPONENTS --- //

function LifecycleChart() {
    return (
        <div className="absolute top-6 right-6 w-[180px] bg-black/80 border border-accent/20 p-4 font-mono pointer-events-none backdrop-blur-md z-50">
            <div className="text-accent text-[8px] tracking-[.3em] uppercase mb-4 flex justify-between items-center">
                <span>MODEL LIFECYCLE</span>
                <span className="w-1.5 h-1.5 bg-accent animate-pulse rounded-full" />
            </div>
            <div className="space-y-3">
                {[
                    { label: 'CONCEPT', val: 100 },
                    { label: 'DESIGN', val: 100 },
                    { label: 'PROTOTYPING', val: 85 },
                    { label: 'TESTING', val: 56 },
                    { label: 'PRODUCTION', val: 12 }
                ].map((s, i) => (
                    <div key={i} className="space-y-1">
                        <div className="flex justify-between text-[7px] text-white/50 tracking-tighter">
                            <span>{s.label}</span>
                            <span>{s.val}%</span>
                        </div>
                        <div className="h-[1.5px] w-full bg-white/5 overflow-hidden">
                            <div className="h-full bg-accent transition-all duration-1000" style={{ width: `${s.val}%` }} />
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-6 text-[5px] text-accent/30 border-t border-accent/10 pt-3 tracking-[.4em]">
                ACTIVE_SYNC_SEC_05
            </div>
        </div>
    )
}

// --- 3D COMPONENTS --- //

function RealJetEngine({ activeSection, flashValue }: { activeSection: number, flashValue?: number }) {
    const { scene } = useGLTF('/assets/real_engine.glb')
    const groupRef = useRef<THREE.Group>(null)
    const materials = useSeniorDesignerMaterials()
    const sectionStartTime = useRef(0)
    const lastSection = useRef(-1)

    useFrame((state, delta) => {
        if (!groupRef.current) return

        if (lastSection.current !== activeSection) {
            sectionStartTime.current = state.clock.elapsedTime
            lastSection.current = activeSection
        }
        const sectionTime = state.clock.elapsedTime - sectionStartTime.current

        // Scale Calibration
        let targetScale = 0.0065
        if (activeSection === 1) targetScale = 0.009
        if (activeSection === 4) targetScale = 0.007

        groupRef.current.scale.setScalar(targetScale)
        groupRef.current.rotation.y += delta * 0.2

        if (activeSection === 2) {
            groupRef.current.visible = flashValue !== undefined && flashValue > 0.05
        } else {
            groupRef.current.visible = true
        }

        scene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh
                if (activeSection === 1) {
                    mesh.material = materials.orangeBlueprint
                } else if (activeSection === 2 && flashValue !== undefined) {
                    const materialsArr = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
                    materialsArr.forEach((m: any) => {
                        m.copy(materials.main)
                        m.transparent = true
                        if (flashValue > 0.05) m.opacity = THREE.MathUtils.lerp(m.opacity || 0, 1, 0.1)
                        else m.opacity = 0
                    })
                } else {
                    mesh.material = materials.main
                }
                
                if (!mesh.userData.originalPos) {
                    mesh.userData.originalPos = mesh.position.clone()
                    mesh.userData.explodedPos = mesh.position.clone().add(
                        new THREE.Vector3((Math.random() - 0.5) * 1500, (Math.random() - 0.5) * 1500, (Math.random() - 0.5) * 1500)
                    )
                }
                
                if (activeSection === 3) {
                    const stagger = (mesh.id % 50) * 0.02
                    const t = Math.max(0, Math.min(1, (sectionTime - stagger - 0.5) * 1.5))
                    const p = t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1
                    mesh.position.lerpVectors(mesh.userData.explodedPos, mesh.userData.originalPos, p)
                } else {
                    mesh.position.lerp(mesh.userData.originalPos, 0.1)
                }
            }
        })
    })

    return (
        <group ref={groupRef}>
            <Center><primitive object={scene} /></Center>
        </group>
    )
}

function DefenseDrone() {
    const { scene } = useGLTF('/assets/airplane.glb')
    const groupRef = useRef<THREE.Group>(null)
    const materials = useSeniorDesignerMaterials()
    
    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.4
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.3
        }
        scene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) (child as THREE.Mesh).material = materials.main
        })
    })
    
    return (
        <group ref={groupRef}>
            <Center scale={0.12}><primitive object={scene} /></Center>
        </group>
    )
}

function CompositeEngine({ activeSection }: { activeSection: number }) {
    const rock1Ref = useRef<THREE.Mesh>(null)
    const rock2Ref = useRef<THREE.Mesh>(null)
    const rockAnimProgress = useRef(0)
    const lastSection = useRef(-1)
    const [flashEffect, setFlashEffect] = useState(0)

    useFrame((state, delta) => {
        if (activeSection === 2) {
            if (lastSection.current !== 2) rockAnimProgress.current = 0
            rockAnimProgress.current = Math.min(2, rockAnimProgress.current + delta * 0.7)
            const p = rockAnimProgress.current
            if (rock1Ref.current && rock2Ref.current) {
                if (p < 1) {
                    const d = 15 * (1 - p)
                    rock1Ref.current.position.x = -d
                    rock2Ref.current.position.x = d
                    rock1Ref.current.visible = true
                    rock2Ref.current.visible = true
                    setFlashEffect(0) 
                } else {
                    const fragment = (p - 1) * 10
                    rock1Ref.current.position.x -= delta * 30
                    rock2Ref.current.position.x += delta * 30
                    rock1Ref.current.scale.setScalar(Math.max(0, 1 - fragment * 0.5))
                    rock2Ref.current.scale.setScalar(Math.max(0, 1 - fragment * 0.5))
                    if (p > 1.35) setFlashEffect(Math.min(1, (p - 1.35) * 4))
                    else setFlashEffect(0)
                    if (p > 1.6) {
                        rock1Ref.current.visible = false
                        rock2Ref.current.visible = false
                    }
                }
            }
        } else {
            setFlashEffect(0)
        }
        lastSection.current = activeSection
    })

    return (
        <group>
            <RealJetEngine activeSection={activeSection} flashValue={flashEffect} />
            {activeSection === 2 && (
                <>
                    <mesh ref={rock1Ref}><dodecahedronGeometry args={[1.2, 0]} /><meshStandardMaterial color="#222" /></mesh>
                    <mesh ref={rock2Ref}><dodecahedronGeometry args={[1.5, 0]} /><meshStandardMaterial color="#333" /></mesh>
                </>
            )}
        </group>
    )
}

function CameraRig({ activeSection, isInteracting }: { activeSection: number, isInteracting: boolean }) {
    const currentLookAt = useRef(new THREE.Vector3(0, 0, 0))
    useFrame((state) => {
        if (isInteracting) return
        let targetPos = new THREE.Vector3(0, 0, 12)
        let targetLookAt = new THREE.Vector3(0, 0, 0)
        
        if (activeSection === 0) targetPos.set(0, 0, 10)
        if (activeSection === 1) { targetPos.set(0, 0, 10); targetLookAt.set(0, 0, 0) }
        if (activeSection === 2) { targetPos.set(0, 0, 9); targetLookAt.set(0, 0, 0) }
        if (activeSection === 3) { targetPos.set(5, 1, 8); targetLookAt.set(0, 0, 0) }
        if (activeSection === 4) { targetPos.set(0, 1, 8); targetLookAt.set(0, 0, 0) }
        if (activeSection === 5) { targetPos.set(2, -4, 13); targetLookAt.set(0, 0, 0) }
        
        state.camera.position.lerp(targetPos, 0.04)
        currentLookAt.current.lerp(targetLookAt, 0.04)
        state.camera.lookAt(currentLookAt.current)
    })
    return null
}

// --- MAIN COMPONENT --- //

export default function InteractiveModels({ activeSection }: { activeSection: number }) {
    const [isInView, setIsInView] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(([e]) => setIsInView(e.isIntersecting), { 
            threshold: 0.01, 
            rootMargin: '200px' 
        })
        if (containerRef.current) observer.observe(containerRef.current)
        return () => observer.disconnect()
    }, [])

    const [isInteracting, setIsInteracting] = useState(false)
    const interactionTimeout = useRef<NodeJS.Timeout | null>(null)
    const handleInteractionStart = () => {
        setIsInteracting(true)
        if (interactionTimeout.current) clearTimeout(interactionTimeout.current)
    }
    const handleInteractionEnd = () => {
        interactionTimeout.current = setTimeout(() => setIsInteracting(false), 2000)
    }

    return (
        <div ref={containerRef} className="absolute inset-0 z-0 h-full w-full bg-[#000000]">
            {isInView ? (
                <Canvas 
                    camera={{ position: [0, 0, 12], fov: 45 }} 
                    gl={{ 
                        alpha: true, 
                        antialias: false, 
                        powerPreference: 'high-performance', 
                        stencil: false,
                        depth: true,
                    }}
                    dpr={[1, 1.5]}
                >
                    <Environment preset="studio" />
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[5, 10, 5]} intensity={1} color="#FFF5E0" />
                    <spotLight position={[0, 15, 0]} angle={0.25} penumbra={1} intensity={1500} color="#FFE5B4" castShadow />
                    
                    <CameraRig activeSection={activeSection} isInteracting={isInteracting} />
                    
                    <OrbitControls 
                        enableZoom={true} 
                        enablePan={true} 
                        makeDefault 
                        dampingFactor={0.05} 
                        onStart={handleInteractionStart} 
                        onEnd={handleInteractionEnd} 
                    />
                    
                    <Suspense fallback={<Html center><div className="text-accent font-mono text-[8px] animate-pulse">OPTIMIZING_GEOMETRY...</div></Html>}>
                        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.1}>
                            <group>
                                {(activeSection === 0 || activeSection === 1 || activeSection === 3 || activeSection === 4) && <RealJetEngine activeSection={activeSection} />}
                                {activeSection === 2 && <CompositeEngine activeSection={activeSection} />}
                                {activeSection === 5 && <DefenseDrone />}
                            </group>
                        </Float>

                        {activeSection === 4 && (
                            <Html fullscreen transform={false}>
                                <LifecycleChart />
                            </Html>
                        )}
                        <BakeShadows />
                    </Suspense>

                    <ContactShadows position={[0, -4, 0]} opacity={0.6} scale={20} blur={2} far={10} color="#000000" />
                </Canvas>
            ) : (
                <div className="w-full h-full bg-black/40" />
            )}
        </div>
    )
}

useGLTF.preload('/assets/real_engine.glb')
useGLTF.preload('/assets/airplane.glb')
