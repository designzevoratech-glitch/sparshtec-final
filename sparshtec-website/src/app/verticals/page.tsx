'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Verticals3D from '@/components/Verticals3D'

export default function VerticalsPage() {
    const containerRef = useRef<HTMLDivElement>(null)
    const [activeSection, setActiveSection] = useState(0)

    useEffect(() => {
        if (typeof window === 'undefined') return
        gsap.registerPlugin(ScrollTrigger)

        // Smooth scroll for tabs
        document.querySelectorAll('[data-scroll-to]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetId = (e.currentTarget as HTMLButtonElement).dataset.scrollTo
                const el = document.getElementById(targetId || '')
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth' })
                }
            })
        })

        // Active tab tracking via IntersectionObserver
        const sections = ['mechanical', 'spm', 'control', 'iot'].map(id => document.getElementById(id))
        const tabs = document.querySelectorAll('.vertical-tab')

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    tabs.forEach(tab => {
                        const btn = tab as HTMLButtonElement
                        if (btn.dataset.scrollTo === entry.target.id) {
                            btn.classList.add('text-white', 'translate-x-4')
                            btn.classList.remove('text-[#5A7A96]', 'translate-x-0')
                            const indicator = btn.querySelector('.indicator')
                            if (indicator) {
                                indicator.classList.remove('opacity-0')
                                indicator.classList.add('opacity-100')
                            }
                        } else {
                            btn.classList.add('text-[#5A7A96]', 'translate-x-0')
                            btn.classList.remove('text-white', 'translate-x-4')
                            const indicator = btn.querySelector('.indicator')
                            if (indicator) {
                                indicator.classList.add('opacity-0')
                                indicator.classList.remove('opacity-100')
                            }
                        }
                    })
                }
            })
        }, { threshold: 0.3 })

        sections.forEach(sec => sec && observer.observe(sec))

        // Parallax and Scrub Effects
        const ctx = gsap.context(() => {

            // Image Parallax
            gsap.utils.toArray<HTMLImageElement>('.parallax-img').forEach((img, i) => {
                gsap.to(img, {
                    y: '-15%',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: img.parentElement,
                        start: 'top 50%',
                        end: 'bottom 50%',
                        scrub: true,
                        onEnter: () => setActiveSection(i),
                        onEnterBack: () => setActiveSection(i)
                    }
                })
            })

            // Data Node Scrubbing (They appear and disappear as you scroll)
            gsap.utils.toArray<HTMLElement>('.data-node').forEach((node) => {
                gsap.fromTo(node,
                    { opacity: 0, x: -50, scale: 0.9 },
                    {
                        opacity: 1, x: 0, scale: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: node,
                            start: 'top 85%',
                            end: 'top 50%',
                            scrub: 1
                        }
                    }
                )
                // Disappear as they scroll past
                gsap.to(node, {
                    opacity: 0, x: 50, scale: 0.9,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: node,
                        start: 'top 15%',
                        end: 'bottom top',
                        scrub: 1
                    }
                })
            })

            // Header Masking Text Scrub
            gsap.utils.toArray<HTMLElement>('.scrub-header').forEach((h1) => {
                gsap.fromTo(h1,
                    { opacity: 0, y: 100 },
                    {
                        opacity: 1, y: 0,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: h1,
                            start: 'top 80%',
                            end: 'top 40%',
                            scrub: 1
                        }
                    }
                )
            })

        }, containerRef)

        return () => {
            observer.disconnect()
            ctx.revert()
        }
    }, [])

    const FeatureGrid = ({ items, alignRight = false }: { items: string[], alignRight?: boolean }) => (
        <div className="flex flex-col gap-6 w-full py-10">
            {items.map((f, i) => (
                <div key={i} className={`data-node relative group flex items-center gap-6 w-full border border-[#1A2F42] bg-[#06101A]/50 backdrop-blur-md p-6 hover:border-accent hover:bg-accent/5 transition-all duration-500 overflow-hidden cursor-default ${alignRight ? 'flex-row-reverse text-right' : ''}`}>
                    {/* Hover internal glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/10 to-accent/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

                    <div className="flex items-center justify-center w-12 h-12 border border-[#1A2F42] bg-background shrink-0 font-mono text-xs text-[#5A7A96] group-hover:text-accent group-hover:border-accent transition-colors">
                        0{i + 1}
                    </div>

                    <div className="flex-1">
                        <div className="font-heading font-bold text-xl md:text-2xl text-white uppercase tracking-wider group-hover:text-accent transition-colors">
                            {f}
                        </div>
                        <div className="w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-700 mt-2" />
                    </div>
                </div>
            ))}
        </div>
    )

    return (
        <div ref={containerRef} className="bg-transparent relative">

            {/* MASSIVE FIXED 3D BACKGROUND */}
            <div className="fixed inset-0 z-[-1] h-screen w-full pointer-events-none bg-[#06101A]">
                <Verticals3D activeSection={activeSection} />
                <div className="absolute inset-0 bg-[#06101A]/80 pointer-events-none mix-blend-multiply" />
            </div>

            {/* MASSIVE HEADER SECTION */}
            <section className="h-[80vh] min-h-[600px] relative flex items-end pb-32">
                <div className="absolute inset-0 bg-gradient-to-t from-[#06101A] via-transparent to-[#06101A]/80 pointer-events-none" />

                <div className="px-6 md:px-20 max-w-7xl mx-auto w-full z-10 relative">
                    <div className="font-mono text-accent text-[10px] tracking-[0.2em] uppercase mb-8 flex items-center gap-3">
                        <span className="w-6 h-[1px] bg-accent" /> CAPABILITIES MATRIX
                    </div>
                    <div className="mix-blend-screen relative">
                        <h1 className="font-heading font-extrabold text-[clamp(60px,10vw,140px)] leading-[0.85] tracking-tight uppercase text-white drop-shadow-2xl">
                            <span className="block">Complex</span>
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#5A7A96] to-accent">Solutions.</span>
                        </h1>
                    </div>
                    <p className="font-body text-[#5A7A96] text-xl md:text-2xl mt-12 max-w-3xl font-light">
                        Four specialized technical domains. One deeply integrated engineering unit. We deliver uncompromising industrial precision.
                    </p>
                </div>
            </section>

            {/* STICKY SIDEBAR + CONTENT BANDS */}
            <div className="flex bg-surface relative items-start border-t border-[#1A2F42]">
                {/* SIDEBAR NAVIGATION */}
                <aside className="w-[300px] shrink-0 hidden lg:block sticky top-0 h-screen pt-40 px-12 border-r border-[#1A2F42]/80 z-20 bg-surface/80 backdrop-blur-lg">
                    <div className="font-mono text-[9px] text-[#5A7A96] tracking-[0.3em] uppercase mb-12 border-b border-[#1A2F42] pb-4">Index</div>
                    <div className="flex flex-col gap-8">
                        {['mechanical', 'spm', 'control', 'iot'].map((id, i) => {
                            const labels = ['01 Mechanical', '02 SPM Mfg', '03 Control / FPGA', '04 Ind 4.0 / IoT']
                            return (
                                <button key={id} data-scroll-to={id} className="vertical-tab group text-left flex items-center gap-4 transition-all duration-500 text-[#5A7A96] hover:translate-x-4">
                                    <span className="indicator w-8 h-[1px] bg-accent transition-opacity duration-300 opacity-0 group-hover:opacity-100" />
                                    <span className="font-heading font-bold text-sm tracking-widest uppercase group-hover:text-white transition-colors">{labels[i]}</span>
                                </button>
                            )
                        })}
                    </div>
                </aside>

                {/* CONTENT DOMAINS */}
                <div className="flex-1 max-w-[1400px]">
                    {/* VERTICAL 1 */}
                    <section id="mechanical" className="min-h-screen px-6 lg:px-24 py-32 border-b border-[#1A2F42]">
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-20 items-center">
                            <div className="h-[700px] w-full rounded-sm overflow-hidden relative bg-black border border-[#1A2F42] shadow-2xl">
                                <Image
                                    src="/assets/v-mechanical.jpg"
                                    alt="Mechanical Design"
                                    fill
                                    className="object-cover parallax-img scale-110 opacity-70 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition-all duration-1000 grayscale hover:grayscale-0"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                                <div className="absolute inset-0 border-[10px] border-[#06101A]/20 pointer-events-none" />
                            </div>
                            <div>
                                <div className="font-mono text-xs text-accent tracking-[0.3em] mb-8 font-bold">SEC_01</div>
                                <h2 className="scrub-header font-heading font-bold uppercase text-5xl md:text-7xl leading-[0.9] tracking-tight mb-8">
                                    <span className="block text-white">Solid Design.</span>
                                    <span className="block text-[#5A7A96]">Zero Rework.</span>
                                </h2>

                                <FeatureGrid items={['Parametric CAD/CAM', 'FEA Thermal Sim', 'Tolerance Analysis', 'DfM Validation', 'Technical Documentation']} />

                                <div className="flex flex-wrap gap-4 mt-8">
                                    {['CATIA V5', 'SolidWorks', 'ANSYS', 'Siemens NX'].map((b, i) => (
                                        <div key={i} className="flex items-center gap-2 border border-[#324b61] bg-[#06101A] px-4 py-2 opacity-60 hover:opacity-100 transition-opacity">
                                            <div className="w-1 h-1 bg-accent" />
                                            <span className="font-mono text-[10px] uppercase text-[#EDF2F8] tracking-widest">{b}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* VERTICAL 2 */}
                    <section id="spm" className="min-h-screen px-6 lg:px-24 py-32 border-b border-[#1A2F42]">
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-20 items-center">
                            <div className="order-2 xl:order-1">
                                <div className="font-mono text-xs text-accent tracking-[0.3em] mb-8 font-bold flex justify-end xl:justify-start">SEC_02</div>
                                <h2 className="scrub-header font-heading font-bold uppercase text-5xl md:text-7xl leading-[0.9] tracking-tight mb-8 text-right xl:text-left">
                                    <span className="block text-white">Intelligent SPM.</span>
                                    <span className="block text-[#5A7A96]">Precision Mfg.</span>
                                </h2>

                                <FeatureGrid items={['Custom Machinery', 'Component Batch Mfg', 'Cooling Sub-Systems', 'Rapid CNC Parts', 'Automated Test Rigs']} alignRight={false} />
                            </div>
                            <div className="h-[700px] w-full rounded-sm overflow-hidden relative bg-black border border-[#1A2F42] shadow-2xl order-1 xl:order-2">
                                <Image
                                    src="/assets/v-spm.jpg"
                                    alt="SPM Manufacturing"
                                    fill
                                    className="object-cover parallax-img scale-110 opacity-70 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition-all duration-1000 grayscale hover:grayscale-0 block"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                                <div className="absolute inset-0 border-[10px] border-[#06101A]/20 pointer-events-none" />
                            </div>
                        </div>
                    </section>

                    {/* VERTICAL 3 */}
                    <section id="control" className="min-h-screen px-6 lg:px-24 py-32 border-b border-[#1A2F42]">
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-20 items-center">
                            <div className="h-[700px] w-full rounded-sm overflow-hidden relative bg-black border border-[#1A2F42] shadow-2xl">
                                <Image
                                    src="/assets/v-control.jpg"
                                    alt="Control Systems"
                                    fill
                                    className="object-cover parallax-img scale-110 opacity-70 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition-all duration-1000 grayscale hover:grayscale-0"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                                <div className="absolute inset-0 border-[10px] border-[#06101A]/20 pointer-events-none" />
                            </div>
                            <div>
                                <div className="font-mono text-xs text-accent tracking-[0.3em] mb-8 font-bold flex justify-end">SEC_03</div>
                                <h2 className="scrub-header font-heading font-bold uppercase text-5xl md:text-7xl leading-[0.9] tracking-tight mb-8 text-right">
                                    <span className="block text-white">Low Power.</span>
                                    <span className="block text-[#5A7A96]">Heavy Logic.</span>
                                </h2>

                                <FeatureGrid items={['FPGA Architecture', 'MCU Edge Platforms', 'Computer Vision ML', 'Power Redundancy', 'PLC / SCADA Integration']} alignRight={true} />

                                <div className="flex flex-wrap gap-4 mt-8 justify-end">
                                    {['Xilinx', 'Intel', 'OpenCV', 'TensorFlow Lite'].map((b, i) => (
                                        <div key={i} className="flex items-center gap-2 border border-[#324b61] bg-[#06101A] px-4 py-2 opacity-60 hover:opacity-100 transition-opacity">
                                            <div className="w-1 h-1 bg-accent" />
                                            <span className="font-mono text-[10px] uppercase text-[#EDF2F8] tracking-widest">{b}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* VERTICAL 4 */}
                    <section id="iot" className="min-h-screen px-6 lg:px-24 py-32">
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-20 items-center">
                            <div className="order-2 xl:order-1">
                                <div className="font-mono text-xs text-accent tracking-[0.3em] mb-8 font-bold">SEC_04</div>
                                <h2 className="scrub-header font-heading font-bold uppercase text-5xl md:text-7xl leading-[0.9] tracking-tight mb-8">
                                    <span className="block text-white">Connected.</span>
                                    <span className="block text-[#5A7A96]">Autonomous.</span>
                                </h2>

                                <FeatureGrid items={['Mesh Sensor Networks', 'Industrial IoT Gateways', 'Edge Analytics', 'Predictive Dashboards', 'OEE Data Streams']} />

                                <div className="flex flex-wrap gap-4 mt-8">
                                    {['MQTT / TCP', 'OPC-UA', 'AWS IoT Core', 'Azure Sphere'].map((b, i) => (
                                        <div key={i} className="flex items-center gap-2 border border-[#324b61] bg-[#06101A] px-4 py-2 opacity-60 hover:opacity-100 transition-opacity">
                                            <div className="w-1 h-1 bg-accent" />
                                            <span className="font-mono text-[10px] uppercase text-[#EDF2F8] tracking-widest">{b}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="h-[700px] w-full rounded-sm overflow-hidden relative bg-black border border-[#1A2F42] shadow-2xl order-1 xl:order-2">
                                <Image
                                    src="/assets/v-iot.jpg"
                                    alt="Ind 4.0 IoT"
                                    fill
                                    className="object-cover parallax-img scale-110 opacity-70 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition-all duration-1000 grayscale hover:grayscale-0 break-words"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                                <div className="absolute inset-0 border-[10px] border-[#06101A]/20 pointer-events-none" />
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}
