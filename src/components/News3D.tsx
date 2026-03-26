'use client'

import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function DataStream() {
    const instancedMeshRef = useRef<THREE.InstancedMesh>(null)
    const particleCount = 200
    const dummy = useMemo(() => new THREE.Object3D(), [])

    const positions = useMemo(() => {
        return new Array(particleCount).fill(0).map(() => ({
            x: (Math.random() - 0.5) * 20,
            y: (Math.random() - 0.5) * 20,
            z: (Math.random() - 0.5) * 10,
            speed: 0.05 + Math.random() * 0.05
        }))
    }, [])

    useFrame((state) => {
        if (instancedMeshRef.current) {
            positions.forEach((particle, i) => {
                particle.y -= particle.speed
                if (particle.y < -10) particle.y = 10
                dummy.position.set(particle.x, particle.y, particle.z)
                dummy.rotation.x += particle.speed
                dummy.updateMatrix()
                instancedMeshRef.current?.setMatrixAt(i, dummy.matrix)
            })
            instancedMeshRef.current.instanceMatrix.needsUpdate = true
        }
    })

    return (
        <instancedMesh ref={instancedMeshRef} args={[undefined, undefined, particleCount]}>
            <boxGeometry args={[0.2, 0.4, 0.2]} />
            <meshBasicMaterial color="#0E6B8C" wireframe={true} transparent opacity={0.6} />
        </instancedMesh>
    )
}

export default function News3D() {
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
                    camera={{ position: [0, 0, 10], fov: 75 }} 
                    gl={{ alpha: true, antialias: false, powerPreference: 'high-performance', stencil: false }}
                    dpr={[1, 1.5]}
                >
                    <DataStream />
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.2} />
                </Canvas>
            ) : (
                <div className="w-full h-full bg-[#06101A]/10" />
            )}
        </div>
    )
}
