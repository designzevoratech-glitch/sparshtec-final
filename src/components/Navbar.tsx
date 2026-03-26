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
                className={`fixed top-0 w-full z-50 transition-all duration-500 border-b h-[70px] md:h-[80px] flex items-center ${scrolled
                    ? 'bg-[#06101A]/95 backdrop-blur-xl border-white/5'
                    : 'bg-transparent border-transparent'
                    }`}
            >
                <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full flex justify-between items-center relative">

                    <Link href="/" className="flex items-center group origin-left hover:scale-105 transition-transform duration-500 relative h-full">
                        {/* High-impact logo: Scaled to 110px and vertically balanced with the menu text line */}
                        <div className="absolute top-1/2 -translate-y-[45%] left-0 transition-all duration-500">
                            <img src="/assets/newlogo.png" alt="Sparshtec Logo" className="h-[75px] md:h-[110px] w-auto object-contain drop-shadow-2xl" />
                        </div>
                        {/* Perfect spacer for horizontal balance */}
                        <div className="h-[75px] md:h-[110px] w-[200px] md:w-[300px]" />
                    </Link>

                    {/* Desktop Nav - Scaled Up for Balance */}
                    <div className="hidden lg:flex items-center gap-14 font-mono text-[13px] uppercase tracking-widest text-[#5A7A96]">
                        {[
                            { name: 'Verticals', path: '/verticals' },
                            { name: 'Aerospace', path: '/aerospace' },
                            { name: 'Manufacturing', path: '/manufacturing' },
                            { name: 'Products', path: '/products' },
                            { name: 'Team', path: '/team' },
                            { name: 'News', path: '/news' }
                        ].map((link) => (
                            <Link 
                                key={link.path} 
                                href={link.path} 
                                className={`transition-all duration-300 hover:text-white ${pathname === link.path ? 'text-accent font-bold scale-110' : 'text-[#5A7A96]'}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    <div className="hidden lg:flex items-center">
                        <Link href="/contact" className="bg-[#C75B1A] hover:bg-white hover:text-black text-white px-8 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300">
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
                    {[
                        { name: 'Verticals', path: '/verticals' },
                        { name: 'Aerospace', path: '/aerospace' },
                        { name: 'Manufacturing', path: '/manufacturing' },
                        { name: 'Products', path: '/products' },
                        { name: 'Team', path: '/team' },
                        { name: 'News', path: '/news' }
                    ].map((link) => (
                        <Link 
                            key={link.path} 
                            href={link.path} 
                            className={`transition-all duration-300 ${pathname === link.path ? 'text-accent' : 'text-white'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link href="/contact" className="text-[#C75B1A] mt-8 text-xl border-b border-[#C75B1A] pb-2">Start a Project</Link>
                </div>
            </div>
        </>
    )
}
