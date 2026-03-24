'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

// We mathematically generate a massive aerospace jet engine CAD model using raw WebGL
// This ensures the site never crashes or says "Failed to fetch" due to network/CORS issues.
function JetEngineModel() {
    const engineRef = useRef<THREE.Group>(null)

    // Materials that look like dark aerospace grade steel and glowing orange plasma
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
            // The entire engine structure hovers
            engineRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.05
            // The inner turbine spins rapidly
            const turbine = engineRef.current.children[1] as THREE.Group
            if (turbine) turbine.rotation.z += delta * 5
        }
    })

    return (
        <group ref={engineRef} scale={1.2}>
            {/* 1. Outer Nacelle (Casing) */}
            <mesh material={darkMetal} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[1.5, 1.2, 3, 32, 1, true]} />
                {/* Glow inner shell */}
                <mesh material={plasmaGlow}>
                    <cylinderGeometry args={[1.48, 1.18, 2.9, 32, 1, true]} />
                </mesh>
            </mesh>

            {/* 2. Rapidly Spinning Internal Turbine Array */}
            <group rotation={[Math.PI / 2, 0, 0]}>
                {/* Main Nose Cone */}
                <mesh material={lightMetal} position={[0, 1.2, 0]}>
                    <coneGeometry args={[0.3, 0.8, 16]} />
                </mesh>

                {/* Turbine Blades (Dynamically generated) */}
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

                {/* Inner Core Rings */}
                <mesh material={plasmaGlow} position={[0, -0.5, 0]}>
                    <cylinderGeometry args={[0.5, 0.5, 2, 16]} />
                </mesh>
            </group>

            {/* 3. Outer Support Struts */}
            {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle, i) => (
                <mesh key={`strut-${i}`} material={darkMetal} rotation={[Math.PI / 2, angle, 0]} position={[0, 0, 0]}>
                    <boxGeometry args={[3.2, 0.1, 0.8]} />
                </mesh>
            ))}
        </group>
    )
}

export default function InteractiveDrone() {
    return (
        <div className="absolute inset-0 z-0 h-[100%] w-full bg-[#06101A]">
            <Canvas camera={{ position: [2, 2, 5], fov: 45 }} gl={{ alpha: true, antialias: true }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={3} color="#EDF2F8" />
                <spotLight position={[-5, 5, -5]} angle={0.5} penumbra={1} intensity={5} color="#0E6B8C" castShadow />
                <spotLight position={[0, 0, 5]} angle={0.2} penumbra={1} intensity={10} color="#C75B1A" />

                <Float speed={2} rotationIntensity={0.2} floatIntensity={0.2}>
                    <JetEngineModel />
                </Float>

                {/* High quality soft shadow projected onto floor */}
                <ContactShadows position={[0, -2, 0]} opacity={0.6} scale={10} blur={2.5} far={4} color="#000000" />

                {/* Interactive camera allows you to physically peer inside the spinning jet engine */}
                <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.5} />
                <Environment preset="night" />
            </Canvas>
        </div>
    )
}
