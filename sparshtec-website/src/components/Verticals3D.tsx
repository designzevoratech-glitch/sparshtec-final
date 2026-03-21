'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function DataCloud() {
    const ref = useRef<THREE.Points>(null)

    // Create a sphere of random particles to represent "Connected Devices / IoT / Neural"
    const sphere = useMemo(() => {
        const p = new Float32Array(3000 * 3)
        for (let i = 0; i < 3000; i++) {
            const r = 3 * Math.cbrt(Math.random())
            const theta = Math.random() * 2 * Math.PI
            const phi = Math.acos(2 * Math.random() - 1)
            p[i * 3] = r * Math.sin(phi) * Math.cos(theta)
            p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
            p[i * 3 + 2] = r * Math.cos(phi)
        }
        return p
    }, [])

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10
            ref.current.rotation.y -= delta / 15
        }
    })

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
                <PointMaterial transparent color="#C75B1A" size={0.05} sizeAttenuation={true} depthWrite={false} />
            </Points>
        </group>
    )
}

export default function Verticals3D() {
    return (
        <div className="absolute inset-0 z-0 h-[100%] w-full">
            <Canvas camera={{ position: [0, 0, 6], fov: 60 }} gl={{ alpha: true }}>
                <DataCloud />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate={true} autoRotateSpeed={0.5} />
            </Canvas>
        </div>
    )
}
