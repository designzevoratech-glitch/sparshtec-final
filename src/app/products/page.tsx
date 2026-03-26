'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProductViewer from '@/components/ProductViewer'

export default function ProductsPage() {
    const containerRef = useRef<HTMLDivElement>(null)
    const headerRef = useRef<HTMLDivElement>(null)
    const productsRef = useRef<HTMLDivElement[]>([])

    useEffect(() => {
        if (typeof window === 'undefined') return
        gsap.registerPlugin(ScrollTrigger)

        const ctx = gsap.context(() => {
            // Header animation
            gsap.fromTo(headerRef.current, 
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 1, ease: 'power4.out', delay: 0.2 }
            )

            // Product sections animation
            productsRef.current.forEach((product, i) => {
                const text = product.querySelector('.product-text')
                const viewer = product.querySelector('.product-viewer')

                gsap.fromTo(text, 
                    { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
                    { 
                        opacity: 1, x: 0, duration: 1.2, ease: 'power3.out',
                        scrollTrigger: {
                            trigger: product,
                            start: 'top 70%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                )

                gsap.fromTo(viewer, 
                    { opacity: 0, scale: 0.95 },
                    { 
                        opacity: 1, scale: 1, duration: 1.5, ease: 'expo.out',
                        scrollTrigger: {
                            trigger: product,
                            start: 'top 75%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                )
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    const products = [
        {
            id: '01',
            name: 'Industrial Propeller Core',
            type: 'Core System',
            description: 'Advanced 3D-integrated component designed for extreme stress environments and high-precision automation units. Optimized with mesh reduction and Draco compression.',
            specs: ['Accuracy: ±0.005mm', 'Geometry: 80% Simplified', 'Size: 553KB (Optimized)'],
            model: '/assets/3d_models/model1_final.glb', 
            modelType: 'glb' as const,
            color: '#0078D4'
        },
        {
            id: '02',
            name: 'Aero-Z Precision Module',
            type: 'Advanced Assembly',
            description: 'New proprietary design optimized for structural integrity and high-stiffness applications. This prototype is engineered for extreme load tolerances.',
            specs: ['Weight: 1.8kg', 'Compression: Draco v1.5.7', 'Analysis: FEA Validated'],
            model: '/assets/3d_models/new_model_final.glb',
            modelType: 'glb' as const,
            color: '#C75B1A'
        },
        {
            id: '03',
            name: 'Industrial Propeller V2',
            type: 'Precision Core',
            description: 'Next-generation industrial unit with upgraded geometry and flow dynamics. Optimized for extreme high-precision automation pipelines.',
            specs: ['Accuracy: ±0.002mm', 'Drag Offset: <0.01', 'Weight: 4.5kg'],
            model: '/assets/3d_models/new_model_2_final.glb', 
            modelType: 'glb' as const,
            color: '#0E6B8C'
        }
    ]

    return (
        <div ref={containerRef} className="bg-[#06101A] min-h-screen pt-52 pb-48 px-6 md:px-20 overflow-hidden">
            {/* Background Grain/Grid */}
            <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMCIgaGVpZ2h0PSIzMCI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] pointer-events-none z-0" />
            
            <header ref={headerRef} className="relative z-10 max-w-7xl mx-auto mb-32">
                <div className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-4 flex items-center gap-4">
                    <span className="w-8 h-[1px] bg-accent" /> CATALOGUE_V2.0
                </div>
                <h1 className="font-heading font-extrabold text-white text-[clamp(40px,8vw,120px)] leading-none tracking-tight uppercase">
                    OUR <span className="text-accent/80">PRODUCTS.</span>
                </h1>
                <p className="mt-8 font-body text-[#5A7A96] text-xl max-w-2xl font-light">
                    Every SPARSHTec product is a masterclass in precision. Explore our latest prototypes and integrated engineering solutions below.
                </p>
            </header>

            <div className="relative z-10 max-w-7xl mx-auto space-y-48">
                {products.map((product, i) => (
                    <div 
                        key={product.id}
                        ref={(el: any) => { if (el) productsRef.current[i] = el }}
                        className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24 group`}
                    >
                        {/* Information Side */}
                        <div className="product-text flex-1">
                            <div className="font-mono text-accent text-sm mb-4">#{product.id} — <span className="text-white/40">{product.type}</span></div>
                            <h2 className="font-heading font-bold text-4xl md:text-6xl text-white uppercase mb-8 group-hover:text-accent transition-colors duration-500">
                                {product.name}
                            </h2>
                            <p className="font-body text-[#5A7A96] text-lg md:text-xl font-light leading-relaxed mb-10 max-w-xl">
                                {product.description}
                            </p>
                            
                            <div className="space-y-4 mb-12">
                                {product.specs.map((spec, index) => (
                                    <div key={index} className="flex items-center gap-4 group/spec">
                                        <div className="w-2 h-2 rounded-full border border-accent/40 group-hover/spec:bg-accent transition-colors" />
                                        <span className="font-mono text-xs text-white/60 tracking-wider transition-colors group-hover/spec:text-white">{spec}</span>
                                    </div>
                                ))}
                            </div>
                            
                            <Link href="/contact" className="inline-flex items-center gap-6 group/btn">
                                <span className="font-mono text-[10px] text-accent uppercase tracking-widest border-b border-accent/20 pb-1 group-hover/btn:border-accent transition-all">Request Technical Datasheet</span>
                                <span className="text-2xl text-accent transform group-hover/btn:translate-x-2 transition-transform">→</span>
                            </Link>
                        </div>

                        {/* Model Side */}
                        <div className="product-viewer flex-1 w-full aspect-square md:aspect-auto md:h-[600px]">
                            <ProductViewer url={product.model} color={product.color!} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom CTA */}
            <div className="relative z-10 max-w-7xl mx-auto mt-64 text-center">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#1A2F42] to-transparent mb-32" />
                <h3 className="font-heading font-bold text-3xl md:text-5xl text-white uppercase mb-12">
                    Custom <span className="text-[#5A7A96]">Solutions</span> For Your Pipeline.
                </h3>
                <Link href="/contact" className="bg-white text-black px-12 py-5 font-mono text-xs uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-300">
                    Consult our specialists
                </Link>
            </div>
        </div>
    )
}
