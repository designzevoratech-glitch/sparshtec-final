import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="bg-background pt-32 pb-12 px-6 md:px-20 border-t border-[#1A2F42]">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">

                    {/* BRAND COLUMN */}
                    <div className="md:col-span-5">
                        <Link href="/" className="inline-flex items-center gap-4 group mb-10">
                            <div className="w-8 h-8 flex items-center justify-center border border-[#C75B1A] group-hover:bg-[#C75B1A] transition-colors">
                                <div className="w-2 h-2 bg-[#C75B1A] group-hover:bg-[#06101A] transition-colors" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-heading font-extrabold text-2xl text-white tracking-widest uppercase leading-none">
                                    SPARSHTec
                                </span>
                                <span className="font-mono text-[9px] text-[#5A7A96] tracking-[0.3em] uppercase mt-1">
                                    Automation
                                </span>
                            </div>
                        </Link>
                        <p className="font-body text-[#5A7A96] text-lg font-light leading-relaxed max-w-sm mb-8">
                            Based in Bengaluru, building robust automation and control systems for global aerospace and manufacturing clients.
                        </p>
                        <div className="font-mono text-[10px] uppercase tracking-widest text-[#5A7A96] flex flex-col gap-3 mt-8">
                            <span className="text-white flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                India Headquarters
                            </span>
                            <span className="leading-relaxed">
                                #41-1, 3rd floor, Bull Temple Rd, <br />
                                Sunkenahalli, Gandhi Bazaar, <br />
                                Basavanagudi, Bengaluru, <br />
                                Karnataka 560004
                            </span>
                        </div>
                    </div>

                    {/* LINK GROUPS */}
                    <div className="md:col-span-2">
                        <h4 className="font-mono text-[10px] text-accent tracking-[0.2em] uppercase mb-8">Domains</h4>
                        <div className="flex flex-col gap-4 font-heading font-semibold text-sm uppercase tracking-wider text-[#5A7A96]">
                            <Link href="/verticals" className="hover:text-white transition-colors">Mechanical</Link>
                            <Link href="/verticals" className="hover:text-white transition-colors">Manufacturing</Link>
                            <Link href="/verticals" className="hover:text-white transition-colors">Control Systems</Link>
                            <Link href="/verticals" className="hover:text-white transition-colors">Industrial IoT</Link>
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="font-mono text-[10px] text-accent tracking-[0.2em] uppercase mb-8">Company</h4>
                        <div className="flex flex-col gap-4 font-heading font-semibold text-sm uppercase tracking-wider text-[#5A7A96]">
                            <Link href="/aerospace" className="hover:text-white transition-colors">Aerospace</Link>
                            <Link href="/team" className="hover:text-white transition-colors">Leadership</Link>
                            <Link href="/news" className="hover:text-white transition-colors">Insights</Link>
                            <Link href="/contact" className="hover:text-white transition-colors">Careers</Link>
                        </div>
                    </div>

                    <div className="md:col-span-3">
                        <h4 className="font-mono text-[10px] text-accent tracking-[0.2em] uppercase mb-8">Contact</h4>
                        <div className="flex flex-col gap-4 font-heading font-semibold text-sm uppercase tracking-wider text-[#5A7A96]">
                            <a href="mailto:info@sparshtec.com" className="hover:text-white transition-colors">info@sparshtec.com</a>
                            <span className="text-[#5A7A96]/50">Press Enquiries</span>
                            <span className="text-[#5A7A96]/50">Partnerships</span>
                        </div>
                    </div>
                </div>

                <div className="border-t border-[#1A2F42] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#5A7A96]">
                        © 2026 SPARSHTec Automation. All rights reserved.
                    </p>
                    <div className="flex gap-8 font-mono text-[10px] uppercase tracking-widest text-[#5A7A96]">
                        <span className="hover:text-white cursor-pointer transition-colors">Terms of Use</span>
                        <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
