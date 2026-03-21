'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Icosahedron } from '@react-three/drei'
import * as THREE from 'three'

function TeamBrain() {
    const meshRef = useRef<THREE.Mesh>(null)

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.2
            meshRef.current.rotation.y += delta * 0.3
            // Create a smooth wobbly "brain" scale effect
            const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1
            meshRef.current.scale.set(scale, scale, scale)
        }
    })

    return (
        <Icosahedron ref={meshRef} args={[2.5, 2]}> {/* low detail subdivision = 2 gives strong facets */}
            <meshStandardMaterial
                color="#EDF2F8"
                wireframe={true}
                transparent
                opacity={0.3}
            />
        </Icosahedron>
    )
}

export default function Team3D() {
    return (
        <div className="absolute inset-0 z-0 h-[100%] w-full">
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }} gl={{ alpha: true }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1.5} color="#C75B1A" />
                <TeamBrain />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.5} />
                <Environment preset="city" />
            </Canvas>
        </div>
    )
}
