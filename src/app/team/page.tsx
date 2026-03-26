'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Team3D from '@/components/Team3D'

export default function TeamPage() {
    useEffect(() => {
        if (typeof window === 'undefined') return
        gsap.registerPlugin(ScrollTrigger)

        gsap.utils.toArray('.team-card').forEach((card, i) => {
            gsap.fromTo(card as Element,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out', scrollTrigger: card as Element }
            )
        })

        return () => { ScrollTrigger.getAll().forEach(t => t.kill()) }
    }, [])

    return (
        <>
            <section className="h-[90vh] min-h-[700px] relative flex items-start pt-52 overflow-hidden bg-background">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <Team3D />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#06101A] via-transparent to-transparent opacity-80 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06101A] via-[#06101A]/50 to-transparent pointer-events-none" />
                </div>

                <div className="px-6 md:px-20 max-w-7xl w-full mx-auto relative z-10 pointer-events-none text-left">
                    <div className="font-mono text-accent text-[10px] tracking-[0.2em] uppercase mb-8 flex items-center justify-start gap-3">
                        <span className="w-6 h-[1px] bg-accent" /> THE ARCHITECTS
                    </div>
                    <h1 className="font-heading font-extrabold text-[clamp(44px,8vw,120px)] leading-[0.9] text-white uppercase max-w-5xl tracking-tight">
                        Built By <span className="text-accent underline decoration-4 underline-offset-8">Veterans.</span>
                    </h1>
                    <p className="font-body font-light text-xl text-[#5A7A96] mt-10 max-w-3xl opacity-90">
                        IISc PhD, semiconductor, marine engineering and field robotics — completely unified.
                    </p>
                </div>
            </section>

            <section className="bg-surface py-32 px-6 md:px-20 border-t border-[#1A2F42]">
                <div className="max-w-7xl mx-auto space-y-32">

                    <div>
                        <div className="font-mono text-white text-[10px] tracking-[0.3em] uppercase mb-16 flex items-center gap-3">
                            <span className="w-6 h-[1px] bg-white" /> Board of Directors
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {[
                                { name: "PRAVEEN RS", initials: "PR", role: "Director", exp: "25yr semiconductor", bio: "SoCs, Ethernet, USB, PCIe, Radar. A veteran of semiconductor design driving complex embedded systems architecture." },
                                { name: "DR. P.R. SUBRAMANYA", initials: "PS", role: "Director", exp: "IISc PhD", bio: "Computational Complexity & Algorithms. Leading theoretical rigor and advanced mathematical modeling for core systems." },
                                { name: "HARSH SAXENA", initials: "HS", role: "Director", exp: "27yr marine engineering", bio: "Extensive experience across multiple ship types and marine automation systems ensuring industrial-grade reliability." }
                            ].map((d, i) => (
                                <div key={i} className="team-card bg-background p-12 group relative transition-colors border border-[#1A2F42] hover:border-accent">
                                    <div className="absolute top-0 right-12 w-1 h-12 bg-accent transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />

                                    <div className="w-20 h-20 bg-surface flex items-center justify-center font-heading font-extrabold text-2xl text-white mb-10 border border-[#1A2F42]">
                                        {d.initials}
                                    </div>

                                    <h3 className="font-mono text-[10px] text-[#5A7A96] tracking-[0.2em] uppercase mb-2">{d.role}</h3>
                                    <h4 className="font-heading font-bold text-2xl text-white uppercase tracking-wider mb-4">{d.name}</h4>

                                    <div className="inline-block bg-accent/10 border border-accent/20 text-accent font-mono text-[10px] px-3 py-1.5 uppercase tracking-widest mb-6">
                                        {d.exp}
                                    </div>

                                    <p className="font-body font-light text-[15px] text-[#5A7A96] leading-relaxed">
                                        {d.bio}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="font-mono text-white text-[10px] tracking-[0.3em] uppercase mb-16 flex items-center gap-3">
                            <span className="w-6 h-[1px] bg-white" /> Design Heads
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                            {[
                                { name: "ASHOKUMAR GP", initials: "AG", role: "Electronics", exp: "Core Engineering", bio: "Product design, System software, Industrial design integration for robust field deployments." },
                                { name: "SUPREETH N", initials: "SN", role: "Mechanical", exp: "20yr experience", bio: "Automation systems and end-to-end mechanical product development lifecycle management." },
                                { name: "RAGHAVENDRA GV", initials: "RG", role: "Cooling / Auto", exp: "25yr experience", bio: "Specialist in mass cooling systems with extensive project experience in UAE district cooling." },
                                { name: "DR. SANTHAKUMAR", initials: "SK", role: "Consultant", exp: "20yr experience", bio: "Leading expert in field robotics, underwater systems, and multi-domain autonomous vehicles." }
                            ].map((h, i) => (
                                <div key={i} className="team-card bg-background p-10 group relative transition-colors border border-[#1A2F42] hover:border-white">
                                    <div className="absolute top-0 right-10 w-1 h-12 bg-white transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />

                                    <div className="w-16 h-16 bg-surface flex items-center justify-center font-heading font-extrabold text-xl text-white mb-8 border border-[#1A2F42]">
                                        {h.initials}
                                    </div>

                                    <h3 className="font-mono text-[9px] text-[#5A7A96] tracking-[0.2em] uppercase mb-2">{h.role}</h3>
                                    <h4 className="font-heading font-bold text-lg text-white uppercase tracking-wider mb-3">{h.name}</h4>

                                    <div className="inline-block text-[#5A7A96] font-mono text-[9px] border border-[#1A2F42] px-2 py-1 uppercase tracking-widest mb-5">
                                        {h.exp}
                                    </div>

                                    <p className="font-body font-light text-[14px] text-[#5A7A96] leading-relaxed">
                                        {h.bio}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>
        </>
    )
}
