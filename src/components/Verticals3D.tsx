'use client'

import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

const COUNT = 3000

function DataCloud({ activeSection = 0 }: { activeSection: number }) {
    const ref = useRef<THREE.Points>(null)
    const positions = useRef(new Float32Array(COUNT * 3))

    // 1. Sphere (Default IoT / Network)
    const targetSphere = useMemo(() => {
        const p = new Float32Array(COUNT * 3)
        for (let i = 0; i < COUNT; i++) {
            const r = 3 * Math.cbrt(Math.random())
            const theta = Math.random() * 2 * Math.PI
            const phi = Math.acos(2 * Math.random() - 1)
            p[i * 3] = r * Math.sin(phi) * Math.cos(theta)
            p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
            p[i * 3 + 2] = r * Math.cos(phi)
        }
        return p
    }, [])

    // 2. Cube Grid (PCB / FPGA Control)
    const targetGrid = useMemo(() => {
        const p = new Float32Array(COUNT * 3)
        let w = Math.ceil(Math.cbrt(COUNT))
        for (let i = 0; i < COUNT; i++) {
            let x = (i % w) - (w / 2)
            let y = (Math.floor(i / w) % w) - (w / 2)
            let z = (Math.floor(i / (w * w))) - (w / 2)
            p[i * 3] = (x / w) * 6
            p[i * 3 + 1] = (y / w) * 6
            p[i * 3 + 2] = (z / w) * 6
        }
        return p
    }, [])

    // 3. Cylinder (SPM Spindle / Rotation)
    const targetCylinder = useMemo(() => {
        const p = new Float32Array(COUNT * 3)
        for (let i = 0; i < COUNT; i++) {
            const theta = Math.random() * 2 * Math.PI
            const r = 2
            const h = (Math.random() - 0.5) * 8
            p[i * 3] = r * Math.cos(theta)
            p[i * 3 + 1] = h
            p[i * 3 + 2] = r * Math.sin(theta)
        }
        return p
    }, [])

    // 4. DNA Helix (Mechanical Engineering Core)
    const targetHelix = useMemo(() => {
        const p = new Float32Array(COUNT * 3)
        for (let i = 0; i < COUNT; i++) {
            const t = (i / COUNT) * Math.PI * 10
            const r = 1.5
            p[i * 3] = Math.cos(t) * r
            p[i * 3 + 1] = (t / (Math.PI * 10) - 0.5) * 8
            p[i * 3 + 2] = Math.sin(t) * r
        }
        return p
    }, [])

    // Pick target based on activeSection
    const getTarget = () => {
        switch (activeSection) {
            case 0: return targetHelix // Mechanical
            case 1: return targetCylinder // SPM
            case 2: return targetGrid // Control
            case 3: return targetSphere // IoT
            default: return targetSphere
        }
    }

    useFrame((state, delta) => {
        if (ref.current && ref.current.geometry.attributes.position) {
            const currentPos = ref.current.geometry.attributes.position.array as Float32Array
            const target = getTarget()

            // Smoothly lerp each particle's current position to its target
            for (let i = 0; i < currentPos.length; i++) {
                currentPos[i] += (target[i] - currentPos[i]) * 0.05
            }

            ref.current.geometry.attributes.position.needsUpdate = true

            // Spin entire cloud
            ref.current.rotation.y += delta * 0.2
            if (activeSection === 1) ref.current.rotation.x += delta * 1 // Spin fast for cylinder!
        }
    })

    return (
        <group rotation={[0, 0, 0]}>
            <Points ref={ref} positions={positions.current} stride={3} frustumCulled={false}>
                <PointMaterial transparent color={activeSection === 2 ? "#0E6B8C" : "#C75B1A"} size={0.05} sizeAttenuation={true} depthWrite={false} />
            </Points>
        </group>
    )
}

export default function Verticals3D({ activeSection = 0 }: { activeSection?: number }) {
    const [isInView, setIsInView] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setIsInView(entry.isIntersecting),
            { threshold: 0.1 }
        )
        if (containerRef.current) observer.observe(containerRef.current)
        return () => observer.disconnect()
    }, [])

    return (
        <div ref={containerRef} className="absolute inset-0 z-0 h-[100%] w-full">
            {isInView ? (
                <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ alpha: true, powerPreference: 'low-power' }}>
                    <DataCloud activeSection={activeSection} />
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
                </Canvas>
            ) : (
                <div className="w-full h-full bg-[#06101A]/10" />
            )}
        </div>
    )
}
