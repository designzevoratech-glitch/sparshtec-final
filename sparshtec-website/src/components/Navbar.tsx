'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const pathname = usePathname()

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Close mobile menu on navigation
    useEffect(() => {
        setMobileMenuOpen(false)
    }, [pathname])

    return (
        <>
            <nav
                className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${scrolled
                        ? 'bg-[#06101A]/90 backdrop-blur-md border-[#1A2F42]/80 py-4'
                        : 'bg-transparent border-transparent py-8'
                    }`}
            >
                <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center">

                    <Link href="/" className="flex items-center gap-4 group">
                        <div className="w-8 h-8 flex items-center justify-center border border-[#C75B1A] group-hover:bg-[#C75B1A] transition-colors">
                            <div className="w-2 h-2 bg-[#C75B1A] group-hover:bg-[#06101A] transition-colors" />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-heading font-extrabold text-xl md:text-2xl text-white tracking-widest uppercase leading-none">
                                SPARSHTec
                            </span>
                            <span className="font-mono text-[9px] text-[#5A7A96] tracking-[0.3em] uppercase mt-1">
                                Automation
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-12 font-mono text-[11px] uppercase tracking-widest text-[#5A7A96]">
                        <Link href="/verticals" className="hover:text-white transition-colors">Verticals</Link>
                        <Link href="/aerospace" className="hover:text-white transition-colors">Aerospace</Link>
                        <Link href="/manufacturing" className="hover:text-white transition-colors">Manufacturing</Link>
                        <Link href="/team" className="hover:text-white transition-colors">Team</Link>
                        <Link href="/news" className="hover:text-white transition-colors">News</Link>
                    </div>

                    <div className="hidden lg:block">
                        <Link href="/contact" className="bg-[#C75B1A] hover:bg-white hover:text-black text-white px-8 py-4 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300">
                            Get in touch
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="lg:hidden text-white w-10 h-10 flex flex-col justify-center items-center gap-1.5 z-50"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <span className={`block w-6 h-0.5 bg-white transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`block w-6 h-0.5 bg-white transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                        <span className={`block w-6 h-0.5 bg-white transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`fixed inset-0 z-40 bg-[#06101A] transition-transform duration-500 lg:hidden ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
                <div className="flex flex-col items-center justify-center h-full gap-8 font-heading font-bold text-3xl uppercase tracking-widest text-white">
                    <Link href="/verticals" className="hover:text-[#C75B1A] transition-colors">Verticals</Link>
                    <Link href="/aerospace" className="hover:text-[#C75B1A] transition-colors">Aerospace</Link>
                    <Link href="/manufacturing" className="hover:text-[#C75B1A] transition-colors">Maufacturing</Link>
                    <Link href="/team" className="hover:text-[#C75B1A] transition-colors">Team</Link>
                    <Link href="/news" className="hover:text-[#C75B1A] transition-colors">News</Link>
                    <Link href="/contact" className="text-[#C75B1A] mt-8 text-xl border-b border-[#C75B1A] pb-2">Start a Project</Link>
                </div>
            </div>
        </>
    )
}
