'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CyberCore3D from '@/components/CyberCore3D'

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const heroBgRef = useRef<HTMLDivElement>(null)
  const textRefs = useRef<HTMLHeadingElement[]>([])
  const scrubTexts = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    if (typeof window === 'undefined') return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      // 1. HERO ANIMATION
      gsap.fromTo('.hero-line',
        { y: '100%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out', delay: 0.2 }
      )

      gsap.to(heroBgRef.current, {
        scale: 1,
        opacity: 0,
        y: '20%',
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })

      // 2. SCRUB TEXT REVEALS
      scrubTexts.current.forEach((text) => {
        if (!text) return
        gsap.fromTo(text,
          { opacity: 0, y: 100, scale: 0.9 },
          {
            opacity: 1, y: 0, scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: text,
              start: 'top 85%',
              end: 'top 30%',
              scrub: 1,
            }
          }
        )

        gsap.to(text, {
          opacity: 0,
          y: -50,
          ease: 'none',
          scrollTrigger: {
            trigger: text,
            start: 'top 20%',
            end: 'bottom top',
            scrub: 1
          }
        })
      })

      // 3. HORIZONTAL SCROLL PINNING for Verticals
      const domainsContainer = document.querySelector('.domains-container')
      const domainsWrapper = document.querySelector('.domains-wrapper')

      if (domainsContainer && domainsWrapper) {
        gsap.to(domainsWrapper, {
          x: () => -(domainsWrapper.scrollWidth - window.innerWidth + 80),
          ease: 'none',
          scrollTrigger: {
            trigger: domainsContainer,
            pin: true,
            start: 'top top',
            end: '+=2000',
            scrub: 1,
            invalidateOnRefresh: true
          }
        })
      }

      // 4. Reveal text (play reverse)
      textRefs.current.forEach((text) => {
        if (!text) return
        gsap.fromTo(text,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: {
              trigger: text,
              start: 'top 85%',
              toggleActions: 'play reverse play reverse'
            }
          }
        )
      })

      // 5. Huge Number Counters
      gsap.utils.toArray<HTMLElement>('.stat-counter').forEach(el => {
        const targetStr = el.dataset.target || "0"
        const trg = Number(targetStr)
        const isFloat = targetStr.includes('.')
        const decimals = isFloat ? targetStr.split('.')[1].length : 0

        ScrollTrigger.create({
          trigger: el, start: 'top 80%',
          onEnter: () => gsap.to({ v: 0 }, {
            v: trg, duration: 3, ease: 'power3.out',
            onUpdate: function () {
              el.innerText = this.targets()[0].v.toFixed(decimals)
            }
          })
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const addTextRef = (el: any) => {
    if (el && !textRefs.current.includes(el)) textRefs.current.push(el)
  }

  const addScrubText = (el: any) => {
    if (el && !scrubTexts.current.includes(el)) scrubTexts.current.push(el)
  }

  return (
    <div ref={containerRef} className="bg-background overflow-hidden relative">

      {/* 1. SEC: HERO */}
      <section ref={heroRef} className="relative h-screen min-h-[800px] w-full flex flex-col justify-end pb-32 px-6 md:px-20 overflow-hidden bg-black z-10">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <CyberCore3D />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06101A] via-[#06101A]/40 to-transparent pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="font-mono text-accent text-xs tracking-[0.2em] uppercase mb-8 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-accent" /> ROBUST • RELIABLE • PRECISE
          </div>

          <h1 className="font-heading font-extrabold text-[#EDF2F8] text-[clamp(48px,10vw,150px)] leading-[0.85] tracking-tight uppercase max-w-5xl overflow-hidden">
            <div className="hero-line">Precision</div>
            <div className="hero-line text-accent">Engineering.</div>
          </h1>

          <div className="mt-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <p className="font-body text-[#5A7A96] text-xl md:text-2xl max-w-2xl font-light leading-relaxed">
              SPARSHTec builds intelligent automation systems integrating mechanical, electrical and digital technologies.
            </p>
          </div>
        </div>
      </section>

      {/* 2. SEC: SCRUB REVEAL ABOUT */}
      <section className="py-48 px-6 md:px-20 bg-background relative z-20">
        <div className="max-w-7xl mx-auto">
          <div ref={addScrubText} className="font-heading font-bold text-5xl md:text-7xl lg:text-[100px] leading-[1.05] tracking-tight text-white uppercase max-w-5xl mx-auto text-center">
            Built by <span className="text-[#5A7A96]">veterans.</span><br />
            Driven by <span className="text-accent">precision.</span>
          </div>

          <div ref={addScrubText} className="mt-32 max-w-3xl mx-auto text-center">
            <p className="font-body text-[#5A7A96] text-2xl md:text-3xl font-light leading-relaxed">
              Founded by a team averaging 20+ years of experience across semiconductor, aerospace and mechanical engineering. We unite India&apos;s deepest technical expertise into one dynamic unit.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-[#1A2F42] pt-20 mt-32">
            {[
              { num: '20', symbol: '+', label: 'Years Avg. Experience' },
              { num: '0.002', symbol: 'mm', label: 'Accuracy Threshold' },
              { num: '4', symbol: '', label: 'Specialized Domains' },
              { num: '1', symbol: '', label: 'Integrated Unit' }
            ].map((stat, i) => (
              <div key={i} ref={addTextRef} className="text-center">
                <div className="font-heading font-extrabold text-5xl md:text-7xl text-white flex items-start justify-center">
                  <span className="stat-counter" data-target={stat.num}>0</span>
                  <span className="text-2xl text-accent mt-2">{stat.symbol}</span>
                </div>
                <div className="font-mono text-[10px] text-[#5A7A96] tracking-[0.2em] mt-6 uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SEC: HORIZONTAL SCROLL DOMAINS (PINNED) */}
      <section className="domains-container h-screen bg-[#0B1C2C] flex items-center overflow-hidden border-y border-[#1A2F42] relative z-20">
        <div className="absolute top-20 left-6 md:left-20">
          <div className="font-mono text-accent text-[10px] tracking-[0.2em] uppercase flex items-center gap-3">
            <span className="w-6 h-[1px] bg-accent" /> OUR DOMAINS
          </div>
        </div>

        <div className="domains-wrapper flex gap-10 px-6 md:px-20 pt-20 w-max h-[70vh] items-center">

          <div className="w-[80vw] md:w-[60vw] lg:w-[40vw] shrink-0 h-full flex flex-col justify-center pr-20">
            <h2 className="font-heading font-extrabold text-6xl md:text-8xl text-white uppercase tracking-tight leading-[0.9]">
              Complex<br /><span className="text-[#5A7A96]">Problems.</span>
            </h2>
            <p className="font-body text-xl text-[#5A7A96] mt-8 font-light">Scroll horizontally to explore our four specialized automation domains.</p>
          </div>

          {[
            { title: "Mechanical Design", tag: "FEA / CAD", img: "/assets/v-mechanical.jpg", count: "01" },
            { title: "SPM Manufacturing", tag: "Production", img: "/assets/v-spm.jpg", count: "02" },
            { title: "Control / FPGA", tag: "Intelligence", img: "/assets/v-control.jpg", count: "03" },
            { title: "Ind 4.0 / IoT", tag: "Connectivity", img: "/assets/v-iot.jpg", count: "04" },
          ].map((v, i) => (
            <Link href="/verticals" key={i} className="group relative w-[80vw] md:w-[50vw] lg:w-[450px] h-[80%] shrink-0 flex items-center justify-center">
              <div className="absolute inset-0 border border-[#1A2F42] group-hover:border-accent/50 transition-colors duration-500 rounded-sm overflow-hidden bg-[#06101A]" />
              <div className="absolute inset-[10px] overflow-hidden rounded-sm bg-black">
                <Image
                  src={v.img}
                  alt={v.title}
                  fill
                  className="object-cover opacity-50 mix-blend-luminosity grayscale group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:opacity-80 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06101A] via-[#06101A]/20 to-transparent" />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA0MCAwIEwgMCAwIDAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxNCwgMTA3LCAxNDAsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              </div>
              <div className="absolute top-8 left-8 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent group-hover:animate-ping" />
                <span className="font-mono text-xs text-white tracking-[0.2em] font-bold">SEC_{v.count}</span>
              </div>
              <div className="absolute -bottom-6 w-[90%] left-1/2 -translate-x-1/2 bg-[#06101A]/80 backdrop-blur-xl border border-[#1A2F42] p-6 group-hover:-translate-y-4 group-hover:border-accent/40 transition-all duration-500 shadow-2xl">
                <div className="font-mono text-[9px] text-[#5A7A96] uppercase tracking-widest mb-2 flex justify-between items-center">
                  <span>{v.tag}</span>
                  <span className="text-accent">— Explore</span>
                </div>
                <h3 className="font-heading font-bold text-2xl lg:text-3xl text-white uppercase leading-none group-hover:text-accent transition-colors">
                  {v.title}
                </h3>
              </div>
            </Link>
          ))}
          <div className="w-[40vw] md:w-[20vw] shrink-0 h-full flex items-center justify-center">
            <Link href="/verticals" className="text-sm font-mono text-accent uppercase tracking-widest hover:text-white transition-colors flex items-center gap-4">
              View all capabilities <span className="text-3xl">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SEC: LOGOS AREA */}
      <section className="py-32 bg-background relative z-20 overflow-hidden border-t border-[#1A2F42]">
        <div className="max-w-7xl mx-auto px-6 md:px-20 text-center mb-16">
          <p className="font-mono text-[10px] text-accent uppercase tracking-[0.3em]">Trusted Partners in Precision</p>
        </div>

        <div className="flex w-max animate-marquee gap-24 whitespace-nowrap opacity-40 hover:opacity-100 transition-opacity duration-700 items-center">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center gap-24 font-heading font-extrabold text-white uppercase tracking-tighter">
              <Link href="https://www.kennametal.com" target="_blank" className="group/logo relative block">
                <img 
                  src="/assets/partner_kennametal.jpg" 
                  alt="Kennametal" 
                  className="h-12 md:h-16 w-auto grayscale group-hover/logo:grayscale-0 transition-all duration-500 hover:scale-105" 
                />
              </Link>
              <Link href="https://www.seva.fr" target="_blank" className="group/logo relative block mx-12">
                <img 
                  src="/assets/partner_seva.jpg" 
                  alt="Saint-Gobain SEVA" 
                  className="h-12 md:h-16 w-auto grayscale group-hover/logo:grayscale-0 transition-all duration-500 hover:scale-105" 
                />
              </Link>
              <Link href="https://www.global.weir" target="_blank" className="group/logo relative block">
                <img 
                  src="/assets/partner_weir.jpg" 
                  alt="Weir Minerals" 
                  className="h-12 md:h-16 w-auto grayscale group-hover/logo:grayscale-0 transition-all duration-500 hover:scale-105" 
                />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SEC: VALUE & CALL TO ACTION (CENTERED STACKED LAYOUT PER SKETCH) */}
      <section className="py-48 px-6 md:px-20 bg-surface relative overflow-hidden border-t border-[#1A2F42] z-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[700px] bg-accent/5 blur-[180px] rounded-full pointer-events-none" />
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          
          {/* Top Part: Value Proposition */}
          <div className="mb-24">
            <div className="font-mono text-accent text-[10px] md:text-[11px] tracking-[0.4em] uppercase mb-8">
               Delivering Measurable Values
            </div>
            <h2 className="font-heading font-bold text-6xl md:text-8xl lg:text-[120px] text-white uppercase tracking-tighter leading-[0.8] mb-20 px-4">
              Delivering <br className="hidden md:block" /> <span className="text-accent underline decoration-1 underline-offset-[15px]">Measurable</span> Value.
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 text-center mb-16 px-4">
              {[
                { title: "Turnaround", desc: "Accelerating cycles" },
                { title: "Quality", desc: "Aerospace standards" },
                { title: "Optimization", desc: "Weight & Cost focus" },
                { title: "Risk", desc: "Mitigation priority" }
              ].map((v, i) => (
                <div key={i} className="group flex flex-col items-center">
                  <div className="w-8 h-[1px] bg-accent/30 group-hover:w-full transition-all duration-700 mb-6" />
                  <h4 className="font-heading font-bold text-white text-lg lg:text-xl uppercase mb-3 transition-colors group-hover:text-accent">{v.title}</h4>
                  <p className="font-body text-[#5A7A96] text-[13px] font-light leading-tight opacity-70 group-hover:opacity-100 transition-opacity">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Middle Separator Line */}
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#1A2F42] to-transparent mb-24" />

          {/* Bottom Part: CTA */}
          <div className="flex flex-col items-center">
            <p className="font-body text-[#5A7A96] text-xl md:text-2xl font-light mb-16 max-w-2xl mx-auto leading-relaxed">
              Bring us your hardest automation challenge. <br className="hidden md:block" /> 
              <span className="text-white/60">We design. We build. We deliver.</span>
            </p>
            
            <Link href="/contact" className="group relative overflow-hidden bg-white text-background hover:bg-accent hover:text-white px-14 py-6 font-mono text-xs uppercase tracking-[0.3em] font-bold transition-all duration-500 shadow-[0_0_50px_rgba(255,255,255,0.05)] rounded-sm">
              <span className="relative z-10">Let&apos;s talk engineering</span>
              <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </Link>

            {/* Engagement Models Subtext/Link */}
            <div className="mt-12">
               <span className="font-mono text-[9px] text-[#5A7A96] uppercase tracking-[0.2em] opacity-40">Flexible Engagement Models Available</span>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}
