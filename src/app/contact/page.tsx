'use client'

import { useState } from 'react'

export default function ContactPage() {
    const [step, setStep] = useState<1 | 2 | 3>(1)
    const [formData, setFormData] = useState({
        services: [] as string[],
        challenge: '',
        timeline: '',
        name: '',
        company: '',
        email: '',
        phone: ''
    })

    const handleServiceChange = (s: string) => {
        setFormData(prev => ({
            ...prev,
            services: prev.services.includes(s)
                ? prev.services.filter(i => i !== s)
                : [...prev.services, s]
        }))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        alert("Form submitted! Ready for EmailJS.")
    }

    const services = [
        'Mechanical Design', 'SPM Manufacturing', 'FPGA Control',
        'Industrial 4.0', 'Aerospace', 'Precision Machining'
    ]

    return (
        <div className="min-h-screen bg-background pt-52 pb-48 px-6 md:px-20 grid grid-cols-1 lg:grid-cols-2 gap-20">

            <div className="flex flex-col justify-center">
                <div className="font-mono text-accent text-[10px] tracking-[0.2em] uppercase mb-8 flex items-center gap-3">
                    <span className="w-6 h-[1px] bg-accent" /> Start A Project
                </div>
                <h1 className="font-heading font-bold text-[clamp(44px,6vw,96px)] text-white uppercase leading-[0.9] tracking-tight mb-8">
                    Let&apos;s talk<br />
                    <span className="text-[#5A7A96]">Engineering.</span>
                </h1>
                <p className="font-body font-light text-xl text-[#5A7A96] mb-16 max-w-lg leading-relaxed">
                    Tell us your automation challenge. Our engineers respond within 24 hours.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-body font-light text-[#5A7A96]">
                    <div>
                        <div className="font-mono text-[9px] uppercase tracking-widest text-white mb-2">New Business</div>
                        <a href="mailto:info@sparshtec.com" className="text-lg hover:text-accent transition-colors">info@sparshtec.com</a>
                    </div>
                    <div>
                        <div className="font-mono text-[9px] uppercase tracking-widest text-white mb-2">Call Us</div>
                        <div className="text-lg">+91 — — — —</div>
                    </div>
                    <div className="md:col-span-2">
                        <div className="font-mono text-[9px] uppercase tracking-widest text-white mb-2">Headquarters</div>
                        <div className="text-lg leading-relaxed">
                            #41-1, 3rd floor, Bull Temple Rd, <br />
                            Sunkenahalli, Gandhi Bazaar, <br />
                            Basavanagudi, Bengaluru, <br />
                            Karnataka 560004
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-surface p-12 lg:p-16 border border-[#1A2F42] relative flex flex-col justify-center">
                <div className="flex gap-4 mb-16">
                    {[1, 2, 3].map(s => (
                        <div key={s} className={`h-1 flex-1 ${step >= s ? 'bg-accent' : 'bg-[#1A2F42]'}`} />
                    ))}
                </div>

                <form onSubmit={handleSubmit} className="transition-all relative h-[400px]">
                    {step === 1 && (
                        <div className="absolute inset-0 animate-fade-up">
                            <h2 className="font-heading font-bold text-2xl text-white uppercase tracking-wider mb-8">What are you looking for?</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                                {services.map((s, i) => {
                                    const checked = formData.services.includes(s)
                                    return (
                                        <div
                                            key={i}
                                            onClick={() => handleServiceChange(s)}
                                            className={`border p-5 cursor-pointer flex items-center gap-4 transition-all ${checked ? 'border-accent bg-accent/5' : 'border-[#1A2F42] hover:border-[#5A7A96] bg-background'}`}
                                        >
                                            <div className={`w-4 h-4 border flex items-center justify-center ${checked ? 'bg-accent border-accent' : 'border-[#5A7A96]'}`}>
                                                {checked && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                                            </div>
                                            <span className="font-body font-medium text-sm text-[#EDF2F8]">{s}</span>
                                        </div>
                                    )
                                })}
                            </div>
                            <button type="button" onClick={() => setStep(2)} className="bg-white text-background px-10 py-4 font-mono text-[10px] uppercase tracking-widest font-bold hover:bg-accent hover:text-white transition-colors">Next →</button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="absolute inset-0 animate-fade-up">
                            <h2 className="font-heading font-bold text-2xl text-white uppercase tracking-wider mb-8">Describe your challenge</h2>
                            <textarea
                                value={formData.challenge}
                                onChange={(e) => setFormData(prev => ({ ...prev, challenge: e.target.value }))}
                                placeholder="Share details about your requirements..."
                                className="bg-background border border-[#1A2F42] p-6 w-full h-40 text-white font-body focus:border-accent outline-none mb-6 resize-none"
                            />
                            <select
                                value={formData.timeline}
                                onChange={(e) => setFormData(prev => ({ ...prev, timeline: e.target.value }))}
                                className="bg-background border border-[#1A2F42] p-5 w-full text-[#5A7A96] font-body focus:border-accent outline-none appearance-none mb-12"
                            >
                                <option value="" disabled>Select project timeline...</option>
                                <option value="Immediate">Immediate / ASAP</option>
                                <option value="1-3 Months">1-3 Months</option>
                                <option value="Exploring">Just Exploring</option>
                            </select>

                            <div className="flex gap-4">
                                <button type="button" onClick={() => setStep(1)} className="border border-[#1A2F42] text-[#5A7A96] px-10 py-4 font-mono text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-colors">← Back</button>
                                <button type="button" onClick={() => setStep(3)} className="bg-white text-background px-10 py-4 font-mono text-[10px] uppercase tracking-widest font-bold hover:bg-accent hover:text-white transition-colors">Next →</button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="absolute inset-0 animate-fade-up">
                            <h2 className="font-heading font-bold text-2xl text-white uppercase tracking-wider mb-8">About You</h2>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <input type="text" placeholder="Full Name" required className="bg-background border border-[#1A2F42] p-5 text-white font-body focus:border-accent outline-none w-full" />
                                <input type="text" placeholder="Company" required className="bg-background border border-[#1A2F42] p-5 text-white font-body focus:border-accent outline-none w-full" />
                            </div>
                            <div className="grid grid-cols-2 gap-4 mb-12">
                                <input type="email" placeholder="Work Email" required className="bg-background border border-[#1A2F42] p-5 text-white font-body focus:border-accent outline-none w-full" />
                                <input type="tel" placeholder="Phone" className="bg-background border border-[#1A2F42] p-5 text-white font-body focus:border-accent outline-none w-full" />
                            </div>

                            <div className="flex gap-4">
                                <button type="button" onClick={() => setStep(2)} className="border border-[#1A2F42] text-[#5A7A96] px-10 py-4 font-mono text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-colors">← Back</button>
                                <button type="submit" className="bg-accent text-white px-10 py-4 font-mono text-[10px] uppercase tracking-widest font-bold hover:bg-[#E07540] transition-colors">Submit Request ↗</button>
                            </div>
                        </div>
                    )}
                </form>
            </div>

        </div>
    )
}
