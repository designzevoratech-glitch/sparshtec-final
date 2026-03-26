'use client'

import { useRef, Suspense, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { 
    OrbitControls, 
    Center, 
    Stage, 
    useGLTF, 
    BakeShadows, 
    Preload, 
    PerformanceMonitor,
    Html
} from '@react-three/drei'
import * as THREE from 'three'

// Use CDN for Draco for speed and zero-space on C: disk
const DRACO_URL = 'https://www.gstatic.com/draco/versioned/decoders/1.5.7/'

function Model({ url, color }: { url: string, color: string }) {
    const { scene } = useGLTF(url, DRACO_URL)
    const groupRef = useRef<THREE.Group>(null)
    
    // Create materials for different parts
    const materials = useMemo(() => ({
        primary: new THREE.MeshStandardMaterial({
            color: color,
            metalness: 0.6,
            roughness: 0.3,
            envMapIntensity: 1.2,
        }),
        accent: new THREE.MeshStandardMaterial({
            color: '#FFFFFF',
            metalness: 0.4,
            roughness: 0.2,
            envMapIntensity: 1.5,
        }),
        metal: new THREE.MeshStandardMaterial({
            color: '#F8F9FA', // Off-white for internal parts
            metalness: 0.9,
            roughness: 0.2,
            envMapIntensity: 2.0,
        })
    }), [color])

    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.15
        }
    })

    useMemo(() => {
        scene.traverse((child: any) => {
            if (child.isMesh) {
                child.castShadow = true
                child.receiveShadow = true
                
                // Heuristic: target "box", "case", "panel", or small objects for white color
                const name = child.name.toLowerCase()
                if (name.includes('box') || name.includes('panel') || name.includes('control') || name.includes('case')) {
                    child.material = materials.accent
                } else if (name.includes('bolt') || name.includes('screw') || name.includes('shaft') || name.includes('metal')) {
                    child.material = materials.metal
                } else {
                    child.material = materials.primary
                }
                
                child.frustumCulled = true
            }
        })
    }, [scene, materials])

    return (
        <group ref={groupRef}>
            <Center>
                <primitive object={scene} />
            </Center>
        </group>
    )
}

function LoadingSpinner() {
    return (
        <Html center>
            <div className="flex flex-col items-center justify-center p-8 bg-black/60 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl">
                <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin mb-6" />
                <div className="font-mono text-[10px] text-accent animate-pulse uppercase tracking-[0.3em] font-bold">Initializing_Neural_Link...</div>
            </div>
        </Html>
    )
}

export default function ProductViewer({ url, color }: { url: string, color: string }) {
    const [dpr, setDpr] = useState(1)
    const [isInView, setIsInView] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting)
            },
            { threshold: 0.01, rootMargin: '200px' }
        )

        if (containerRef.current) {
            observer.observe(containerRef.current)
        }

        return () => observer.disconnect()
    }, [])

    return (
        <div 
            ref={containerRef}
            className="w-full h-full min-h-[400px] relative bg-gradient-to-b from-black/20 to-transparent rounded-2xl overflow-hidden border border-white/5 group-hover:border-accent/30 transition-all duration-700 shadow-[0_0_50px_rgba(0,0,0,0.3)]"
        >
            
            {/* 3D Context - Only render when in view to save GPU resources */}
            {isInView ? (
                <Canvas 
                    shadows="basic" 
                    camera={{ position: [0, 0, 5], fov: 45 }} 
                    dpr={[1, 1.5]}
                    gl={{ 
                        antialias: false, 
                        stencil: false, 
                        alpha: true, 
                        powerPreference: 'high-performance',
                        precision: 'mediump'
                    }}
                >
                    <PerformanceMonitor 
                        onDecline={() => setDpr(0.75)} 
                        onIncline={() => setDpr(1.5)} 
                    />
                    
                    <Suspense fallback={<LoadingSpinner />}>
                        <Stage 
                            environment="city" 
                            intensity={0.4} 
                            shadows="contact" 
                            adjustCamera
                            preset="rembrandt"
                        >
                            <Model url={url} color={color} />
                        </Stage>
                        
                        <OrbitControls 
                            enableZoom={false} 
                            autoRotate 
                            autoRotateSpeed={0.4} 
                            enableDamping 
                            dampingFactor={0.05}
                        />
                        
                        <BakeShadows />
                        <Preload all />
                    </Suspense>
                </Canvas>
            ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-[#06101A]/50 backdrop-blur-sm">
                   <div className="font-mono text-[9px] text-[#5A7A96] uppercase tracking-[0.4em] animate-pulse">Entering_Field_Of_View...</div>
                </div>
            )}
            
            {/* Tech Overlay */}
            <div className="absolute top-6 left-6 pointer-events-none space-y-2">
                <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                    <span className="font-mono text-[9px] text-[#5A7A96] uppercase tracking-widest font-bold">ACTIVE_GEOMETRY_OPTIMIZED</span>
                </div>
            </div>

            <div className="absolute bottom-6 right-6 flex items-end gap-1 pointer-events-none">
                <div className="flex flex-col gap-1 mr-4 text-right">
                    <div className="font-mono text-[8px] text-[#5A7A96] uppercase tracking-tighter opacity-50">LOD_SYSTEM_v3.2</div>
                    <div className="font-mono text-[9px] text-accent font-bold uppercase tracking-widest leading-none">High Res</div>
                </div>
                {[1, 0.4, 0.2].map((op, i) => (
                    <div key={i} className="w-1 h-3 rounded-full" style={{ backgroundColor: color, opacity: op }} />
                ))}
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
        </div>
    )
}

// Preload URLs for initial speed
useGLTF.preload('/assets/3d models/model1_final.glb', DRACO_URL)
useGLTF.preload('/assets/3d models/new_model_final.glb', DRACO_URL)
useGLTF.preload('/assets/3d models/new_model_2_final.glb', DRACO_URL)
