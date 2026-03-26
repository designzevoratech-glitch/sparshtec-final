'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Aerospace3D from '@/components/Aerospace3D'
import InteractiveModels from '@/components/InteractiveModels'

export default function AerospacePage() {
    const containerRef = useRef<HTMLDivElement>(null)
    const [activeSection, setActiveSection] = useState(0)

    useEffect(() => {
        if (typeof window === 'undefined') return
        gsap.registerPlugin(ScrollTrigger)

        const ctx = gsap.context(() => {
            // Initial Hero load
            gsap.fromTo('.badge-stagger',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out', delay: 0.3 }
            )

            // Pinned Interactive Content Scrubs
            gsap.utils.toArray<HTMLElement>('.scrub-panel').forEach((panel, i) => {
                gsap.to(panel, {
                    opacity: 1,
                    scale: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: panel,
                        start: 'top 60%',
                        end: 'top 30%', // Fades to full opacity perfectly in center
                        scrub: true,
                        onEnter: () => setActiveSection(i),
                        onEnterBack: () => setActiveSection(i)
                    }
                })

                // Dim out as it moves past center
                gsap.to(panel, {
                    opacity: 0.2, // Fades back down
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
                rotation: 360,
                duration: 20,
                repeat: -1,
                ease: 'none'
            })

            // Stats Scrub
            gsap.utils.toArray<HTMLElement>('.stat-box').forEach(box => {
                gsap.fromTo(box,
                    { y: 50, opacity: 0 },
                    { y: 0, opacity: 1, ease: 'power3.out', scrollTrigger: { trigger: box, start: 'top 85%', scrub: 1 } }
                )
            })

        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef}>
            {/* 1. HERO WITH WEBGL - REFINED ALIGNMENT */}
            <section className="h-screen min-h-[700px] relative flex items-center justify-center pt-20 overflow-hidden">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <Aerospace3D />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06101A] via-[#06101A]/30 to-[#06101A]/60 pointer-events-none" />
                </div>

                <div className="px-6 md:px-20 max-w-7xl mx-auto w-full relative z-10 pointer-events-none text-center lg:text-left pt-32 md:pt-40">
                    <div className="font-mono text-accent text-[10px] tracking-[0.2em] uppercase mb-8 flex items-center justify-center lg:justify-start gap-3">
                        <span className="w-6 h-[1px] bg-accent" /> AEROSPACE DIVISION
                    </div>
                    <div className="mix-blend-screen relative">
                        <h1 className="font-heading font-extrabold text-[clamp(40px,8vw,120px)] leading-[0.85] text-white uppercase max-w-5xl tracking-tight drop-shadow-2xl mx-auto lg:mx-0">
                            <span className="block text-white">Structural Excellence</span>
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#5A7A96] to-accent">For The Sky.</span>
                        </h1>
                    </div>
                    <p className="font-body font-light text-xl md:text-2xl text-[#5A7A96] mt-10 max-w-3xl">
                        FAR/CS-25 compliant structural solutions from conceptual design through certification.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-12 pointer-events-auto">
                        {['FAR/CS-25', 'AS9100', 'CATIA V5', 'ANSYS/NASTRAN'].map((badge, i) => (
                            <span key={i} className="badge-stagger font-mono text-[9px] border border-[#1A2F42] text-white px-5 py-3 uppercase tracking-[0.2em] bg-[#06101A]/50 backdrop-blur-md">
                                {badge}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* 2. STATS/SPECS SCROLLING BAND */}
            <section className="bg-surface py-20 px-6 md:px-20 border-t border-[#1A2F42] overflow-hidden">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="stat-box bg-background p-10 lg:p-16 border border-[#1A2F42]/80 group hover:border-accent transition-colors shadow-2xl relative">
                        <div className="absolute top-0 right-10 w-1 h-12 bg-accent transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                        <h3 className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase mb-10 font-bold">01 / Capabilities</h3>
                        <div className="w-10 h-[1px] bg-[#1A2F42] mb-6" />
                        <ul className="space-y-4 font-heading font-bold uppercase tracking-wide text-[16px] text-white">
                            <li className="flex gap-4 items-center group/item"><span className="w-1.5 h-1.5 bg-[#5A7A96] group-hover/item:bg-accent transition-colors block" /> Primary Structure</li>
                            <li className="flex gap-4 items-center group/item"><span className="w-1.5 h-1.5 bg-[#5A7A96] group-hover/item:bg-accent transition-colors block" /> Composite Tooling</li>
                            <li className="flex gap-4 items-center group/item"><span className="w-1.5 h-1.5 bg-[#5A7A96] group-hover/item:bg-accent transition-colors block" /> Fatigue & Damage</li>
                            <li className="flex gap-4 items-center group/item"><span className="w-1.5 h-1.5 bg-[#5A7A96] group-hover/item:bg-accent transition-colors block" /> Weight Optimization</li>
                        </ul>
                    </div>

                    <div className="stat-box bg-background p-10 lg:p-16 border border-[#1A2F42]/80 group hover:border-white transition-colors shadow-2xl relative">
                        <div className="absolute top-0 right-10 w-1 h-12 bg-white transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                        <h3 className="font-mono text-[10px] text-white tracking-[0.3em] uppercase mb-10 font-bold">02 / Software Stack</h3>
                        <div className="w-10 h-[1px] bg-[#1A2F42] mb-6" />
                        <div className="flex flex-wrap gap-3 text-white">
                            {['CATIA V5', 'NX', 'ANSYS', 'NASTRAN', 'Teamcenter'].map(b => (
                                <span key={b} className="font-mono text-[9px] bg-[#06101A] border border-[#1A2F42] px-3 py-2 uppercase tracking-widest block">{b}</span>
                            ))}
                        </div>
                    </div>

                    <div className="stat-box bg-background p-10 lg:p-16 border border-[#1A2F42]/80 group hover:border-accent transition-colors shadow-2xl relative">
                        <div className="absolute top-0 right-10 w-1 h-12 bg-accent transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                        <h3 className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase mb-10 font-bold">03 / Standards</h3>
                        <div className="w-10 h-[1px] bg-[#1A2F42] mb-6" />
                        <div className="flex flex-wrap gap-3 text-white">
                            {['FAR/CS-23', 'FAR/CS-25', 'AS9100', 'GD&T Y14.5'].map(b => (
                                <span key={b} className="font-mono text-[9px] bg-[#06101A] border border-[#1A2F42] px-3 py-2 uppercase tracking-widest block">{b}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. PINNED INTERACTIVE SCRUB SECTION - STICKY BOX LAYOUT */}
            <section className="bg-background relative border-t border-[#1A2F42]">
                <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row items-start px-6 lg:px-20 py-32 gap-20">

                    {/* LEFT: Pinned Visual Anchor (JET ENGINE BOX) */}
                    <div className="w-full lg:w-1/2 sticky top-40 h-[70vh] min-h-[500px] bg-black border border-[#1A2F42] overflow-hidden rounded-sm order-2 lg:order-1 relative group">
                        <InteractiveModels activeSection={activeSection} />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#06101A] via-transparent to-[#06101A]/40 pointer-events-none" />
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA0MCAwIEwgMCAwIDAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxNCwgMTA3LCAxNDAsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-100 pointer-events-none mix-blend-screen" />

                        {/* HUD Interactive Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="hud-reticle w-[300px] h-[300px] border border-accent/20 rounded-full border-dashed animate-spin-slow" />
                            <div className="absolute bottom-10 left-10 font-mono text-[9px] text-accent tracking-[0.3em]">
                                SIMULATION_ACTIVE <br /> <span className="text-[#5A7A96]">JET_CORE_LOCKED</span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Scrolling Data Nodes */}
                    <div className="w-full lg:w-1/2 pt-10 lg:pt-40 lg:pb-80 flex flex-col gap-80 order-1 lg:order-2">
                        {[
                            { title: "Primary Structure Design", desc: "Wing, fuselage, empennage design using CATIA V5, strictly adhering to FAR/CS-25 standard architectures." },
                            { title: "Structural Analysis", desc: "Complex static, fatigue, and damage tolerance validation using ANSYS and NASTRAN for infinite lifecycle limits." },
                            { title: "Composite Development", desc: "Advanced CFRP ply layup, material matrix selection, and high-performance composite manufacturing coordination." },
                            { title: "DFMA & Assembly", desc: "Rigorous tolerance analysis, first article inspection (FAI), and MRB closure support on the production floor." },
                            { title: "PLM & Configuration", desc: "Managing massive engineering changes (ECR/ECO) seamlessly via enterprise Teamcenter and ENOVIA backbones." },
                            { title: "UAV Defense Platforms", desc: "Maximum lightweight design and rapid validation cycles tailored for specialized autonomous defense platforms." }
                        ].map((service, i) => (
                            <div key={i} className="scrub-panel opacity-20 transform-origin-left relative pl-10">
                                {/* Vertical connection line */}
                                <div className="absolute left-0 top-0 w-[1px] h-full bg-[#1A2F42]" />
                                <div className="absolute left-[-4px] top-6 w-2 h-2 bg-accent" />

                                <div className="font-mono text-xs text-accent tracking-[0.3em] font-bold mb-6 block">SEC_0{i + 1}</div>
                                <h3 className="font-heading font-extrabold uppercase tracking-tight text-5xl md:text-6xl text-white mb-8 border-b border-[#1A2F42] pb-8">{service.title}</h3>
                                <p className="font-body font-light text-2xl text-[#5A7A96] leading-relaxed max-w-xl">{service.desc}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
        </div>
    )
}
