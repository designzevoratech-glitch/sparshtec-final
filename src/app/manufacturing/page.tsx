'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Manufacturing3D from '@/components/Manufacturing3D'
import InteractiveManufacturing from '@/components/InteractiveManufacturing'

export default function ManufacturingPage() {
    const containerRef = useRef<HTMLDivElement>(null)
    const [activeSection, setActiveSection] = useState(0)

    useEffect(() => {
        if (typeof window === 'undefined') return
        gsap.registerPlugin(ScrollTrigger)

        const ctx = gsap.context(() => {
            // Pinned Interactive Content Scrubs
            gsap.utils.toArray<HTMLElement>('.scrub-panel').forEach((panel, i) => {
                gsap.to(panel, {
                    opacity: 1,
                    scale: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: panel,
                        start: 'top 60%',
                        end: 'top 30%',
                        scrub: true,
                        onEnter: () => setActiveSection(i),
                        onEnterBack: () => setActiveSection(i)
                    }
                })

                // Dim out as it moves past center
                gsap.to(panel, {
                    opacity: 0.2,
                    scale: 0.95,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: panel,
                        start: 'top 20%',
                        end: 'top 0%',
                        scrub: true
                    }
                })
            })

            // HUD targeting reticle rotation
            gsap.to('.hud-reticle', {
                rotation: -360,
                duration: 25,
                repeat: -1,
                ease: 'none'
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef}>
            {/* 1. HERO WITH WEBGL */}
            <section className="h-[90vh] min-h-[700px] relative flex items-start pt-52 overflow-hidden bg-background">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <Manufacturing3D />
                    {/* Contrast Gradients */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#06101A] via-transparent to-transparent opacity-80 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06101A] via-transparent to-[#06101A]/80 pointer-events-none" />
                </div>

                <div className="px-6 md:px-20 max-w-7xl mx-auto w-full relative z-10 pointer-events-none text-left">
                    <div className="font-mono text-accent text-[10px] tracking-[0.2em] uppercase mb-8 flex items-center justify-start gap-3">
                        <span className="w-6 h-[1px] bg-accent" /> MANUFACTURING EXPERTISE
                    </div>
                    <div className="mix-blend-screen relative">
                        <h1 className="font-heading font-extrabold text-[clamp(48px,8vw,120px)] leading-[0.9] tracking-tight text-white uppercase max-w-5xl drop-shadow-2xl">
                            <span className="block">Precision Machined.</span>
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#5A7A96] to-[#EDF2F8]">Zero Compromise.</span>
                        </h1>
                    </div>
                    <p className="font-body font-light text-xl md:text-2xl text-[#5A7A96] mt-10 max-w-3xl opacity-90">
                        ±0.002mm accuracy powered by SPARSHTec's extreme 14+ precision machine tool rooms.
                    </p>
                </div>
            </section>

            {/* 2. PINNED INTERACTIVE SCRUB SECTION */}
            <section className="bg-background relative border-t border-[#1A2F42]">
                <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row items-start px-6 lg:px-20 py-32 gap-20">

                    {/* LEFT: Pinned Visual Anchor (HUD) - Responsive Height */}
                    <div className="w-full lg:w-1/2 sticky top-[72px] lg:top-40 h-[300px] md:h-[400px] lg:h-[70vh] min-h-[300px] bg-black border border-[#1A2F42] overflow-hidden rounded-sm order-1 lg:order-1 relative group shadow-2xl will-change-transform z-40">

                        <InteractiveManufacturing activeSection={activeSection} />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#06101A] via-transparent to-[#06101A]/20 pointer-events-none" />
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA0MCAwIEwgMCAwIDAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxNCwgMTA3LCAxNDAsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-60 pointer-events-none mix-blend-screen" />

                        {/* HUD Interactive Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="hud-reticle w-[240px] h-[240px] md:w-[340px] md:h-[340px] border border-[#5A7A96]/30 rounded-full border-solid opacity-50 md:opacity-100" />
                            <div className="hud-reticle w-[220px] h-[220px] md:w-[320px] md:h-[320px] border border-accent/40 rounded-full border-dashed absolute opacity-50 md:opacity-100" />
                            <div className="w-2 h-2 bg-accent rounded-full absolute top-6 right-6 md:top-10 md:right-10 animate-ping" />
                            <div className="absolute top-6 left-6 md:top-10 md:left-10 font-mono text-[8px] md:text-[9px] text-[#5A7A96] tracking-[0.3em]">
                                SYSTEM_CORE_ONLINE <br /> <span className="text-white">FEED_RATE_OPTIMIZED</span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Scrolling Data Nodes */}
                    <div className="w-full lg:w-1/2 pt-10 lg:pt-40 lg:pb-80 flex flex-col gap-40 order-2 lg:order-2">

                        {/* Node 1: Components and SPM */}
                        <div className="scrub-panel opacity-20 scale-95 transform-origin-left relative pl-10 will-change-opacity">
                            <div className="absolute left-0 top-0 w-[1px] h-full bg-[#1A2F42]" />
                            <div className="absolute left-[-4px] top-4 w-2 h-2 bg-accent" />
                            <div className="font-mono text-xs text-accent tracking-[0.3em] font-bold mb-6 block">SEC_01</div>
                            <h3 className="font-heading font-extrabold uppercase tracking-tight text-4xl md:text-6xl text-white mb-8 border-b border-[#1A2F42] pb-8">High-Speed<br />Machining</h3>
                            <p className="font-body font-light text-xl text-[#5A7A96] leading-relaxed max-w-xl mb-8">
                                Manufacturing of SPM fixtures, intricate spindle items, and bearing housings. Trusted by Kennametal, Saint Gobain, and Weir Minerals for mission-critical geometric profiles.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {['Titanium Alloys', 'Aero-grade Aluminum', 'High Carbon Steel'].map(b => (
                                    <span key={b} className="font-mono text-[9px] bg-[#06101A] border border-[#1A2F42] text-[#EDF2F8] px-3 py-2 uppercase tracking-widest">{b}</span>
                                ))}
                            </div>
                        </div>

                        {/* Node 2: Infrastructure / Multi-Axis */}
                        <div className="scrub-panel opacity-20 scale-95 transform-origin-left relative pl-10 will-change-opacity">
                            <div className="absolute left-0 top-0 w-[1px] h-full bg-[#1A2F42]" />
                            <div className="absolute left-[-4px] top-4 w-2 h-2 bg-[#0E6B8C]" />
                            <div className="font-mono text-xs text-[#0E6B8C] tracking-[0.3em] font-bold mb-6 block">SEC_02</div>
                            <h3 className="font-heading font-extrabold uppercase tracking-tight text-4xl md:text-6xl text-white mb-8 border-b border-[#1A2F42] pb-8">5-Axis CNC<br />Infrastructure</h3>
                            <p className="font-body font-light text-xl text-[#5A7A96] leading-relaxed max-w-xl mb-8">
                                A massive 14+ machine toolkit including Vertical Machining Centers (VMC), advanced CNC Turning stations, and digital-readout boring machinery. Absolute rigidity for complex operations.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {['4x VMC Stations', '1x CNC Turning', '3x Surface Grinding', 'Radial Drilling'].map(b => (
                                    <span key={b} className="font-mono text-[9px] bg-[#06101A] border border-[#1A2F42] text-white px-3 py-2 uppercase tracking-widest">{b}</span>
                                ))}
                            </div>
                        </div>

                        {/* Node 3: Metrology & Inspection */}
                        <div className="scrub-panel opacity-20 scale-95 transform-origin-left relative pl-10 will-change-opacity">
                            <div className="absolute left-0 top-0 w-[1px] h-full bg-[#1A2F42]" />
                            <div className="absolute left-[-4px] top-4 w-2 h-2 bg-accent" />
                            <div className="font-mono text-xs text-accent tracking-[0.3em] font-bold mb-6 block">SEC_03</div>
                            <h3 className="font-heading font-extrabold uppercase tracking-tight text-4xl md:text-6xl text-white mb-8 border-b border-[#1A2F42] pb-8">Zero Deviation<br />Metrology</h3>
                            <p className="font-body font-light text-xl text-[#5A7A96] leading-relaxed max-w-xl mb-8">
                                Every micron is validated. Our temperature-controlled QA labs utilize Grade 0.004 surface tables and digital height gauges to ensure absolute dimensional stability conforming to ASME Y14.5.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {['Trimos 600 Digital', 'Carbide Slip Gauges', 'Bore Gauges', 'Surface Table 0.004'].map(b => (
                                    <span key={b} className="font-mono text-[9px] bg-[#06101A] border border-[#1A2F42] text-accent px-3 py-2 uppercase tracking-widest">{b}</span>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    )
}
