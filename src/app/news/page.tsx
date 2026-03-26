'use client'

import { useState } from 'react'
import Image from 'next/image'
import News3D from '@/components/News3D'

export default function NewsPage() {
    const [activeFilter, setActiveFilter] = useState('All')
    const filterTabs = ['All', 'Press', 'Technology', 'Partnership', 'Achievement']

    const newsData = [
        { type: 'Technology', date: 'March 2026', title: 'Aerospace division launched with FAR/CS-25 certified capabilities', desc: 'SPARSHTec announces the opening of its dedicated aerospace division.', img: '/assets/aerospace-hero.jpg', isLarge: true },
        { type: 'Technology', date: 'February 2026', title: 'New ultra-low power FPGA platform', desc: 'Breakthrough in energy efficient edge-computing hardware.', img: '/assets/v-control.jpg', isLarge: false },
        { type: 'Partnership', date: 'January 2026', title: 'Vaishnavi Engineering partnership enables ±0.002mm precision', desc: 'Joint venture unlocks hyper-precise manufacturing capabilities.', img: '/assets/v-mechanical.jpg', isLarge: false },
        { type: 'Achievement', date: 'December 2025', title: 'SPM division delivers 50th custom machine', desc: 'Milestone reached serving tier 1 automotive and process industries.', img: '/assets/v-spm.jpg', isLarge: false },
        { type: 'Press', date: 'November 2025', title: 'SPARSHTec featured in India Manufacturing Weekly', desc: 'Highlighting our unique approach to integrated mechanical and electronic design.', img: '/assets/team-bg.jpg', isLarge: false },
        { type: 'Technology', date: 'October 2025', title: 'Industrial IoT Gateway v2 Released', desc: 'Enhanced security features and native AWS integration.', img: '/assets/v-iot.jpg', isLarge: false },
        { type: 'Achievement', date: 'September 2025', title: 'Expanded Bengaluru Headquarters', desc: 'New state-of-the-art facility to house growing R&D team.', img: '/assets/hero-bg.jpg', isLarge: false }
    ]

    const filteredNews = activeFilter === 'All' ? newsData : newsData.filter(item => item.type === activeFilter)

    return (
        <>
            <section className="h-[70vh] min-h-[500px] relative flex items-start justify-start pt-52 border-b border-[#1A2F42] bg-background overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <News3D />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#06101A] via-transparent to-transparent opacity-80 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06101A] via-transparent to-[#06101A]/40 pointer-events-none" />
                </div>
                <div className="px-6 md:px-20 max-w-7xl w-full mx-auto relative z-10 pointer-events-none text-left">
                    <div className="font-mono text-accent text-[10px] tracking-[0.2em] uppercase mb-8 flex items-center justify-start gap-3">
                        <span className="w-6 h-[1px] bg-accent" /> INSIGHTS
                    </div>
                    <h1 className="font-heading font-extrabold text-[clamp(48px,8vw,100px)] leading-[0.9] text-white uppercase tracking-tight">
                        News & Updates.
                    </h1>
                </div>
            </section>

            <section className="bg-surface py-24 px-6 md:px-20 min-h-screen">
                <div className="max-w-7xl mx-auto">

                    <div className="flex flex-wrap gap-4 mb-20 border-b border-[#1A2F42] pb-6">
                        {filterTabs.map((tag, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveFilter(tag)}
                                className={`font-mono text-[10px] uppercase tracking-widest pb-6 border-b-2 transition-all ${activeFilter === tag ? 'border-accent text-white' : 'border-transparent text-[#5A7A96] hover:text-white'}`}
                                style={{ marginBottom: '-26px' }}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-up">
                        {filteredNews.map((news, i) => (
                            <div key={i} className={`group block overflow-hidden cursor-pointer ${news.isLarge ? 'md:col-span-2 lg:col-span-2' : ''}`}>
                                <div className={`${news.isLarge ? 'h-[400px]' : 'h-[250px]'} overflow-hidden relative bg-black`}>
                                    <Image src={news.img} alt={news.title} fill className="object-cover opacity-80 mix-blend-luminosity transition-all duration-700 group-hover:scale-105 group-hover:mix-blend-normal group-hover:opacity-100" />
                                </div>
                                <div className="py-8">
                                    <div className="flex gap-4 mb-4">
                                        <span className="font-mono text-[9px] text-[#5A7A96] tracking-[0.2em] uppercase">{news.date}</span>
                                        <span className="font-mono text-[9px] text-accent tracking-[0.2em] uppercase">{news.type}</span>
                                    </div>
                                    <h3 className={`font-heading font-bold text-white uppercase tracking-wide leading-[1.2] group-hover:text-accent transition-colors ${news.isLarge ? 'text-4xl max-w-2xl' : 'text-xl'}`}>
                                        {news.title}
                                    </h3>
                                    {news.isLarge && (
                                        <p className="font-body font-light text-[#5A7A96] mt-6 leading-relaxed max-w-xl text-lg">
                                            {news.desc}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
