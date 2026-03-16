import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const Hero = () => {
    const adminNumber = "6285852324696";

    const handleChat = () => {
        window.open(`https://wa.me/${adminNumber}`, "_blank");
    };

    return (
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 overflow-hidden relative">
            {/* Background Blobs */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/20 blur-[100px] rounded-full -z-10 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
                {/* Left Column: Text Content */}
                <div className="w-full md:w-1/2 space-y-6 text-center md:text-left relative">
                    {/* Mobile-only Top Logo Branding + Badges */}
                    <div className="md:hidden flex flex-col items-center mb-8 relative">
                        {/* Floating elements for Mobile */}
                        <div className="absolute -left-4 top-0 bg-white/95 backdrop-blur px-2 py-1 rounded-lg shadow-lg border border-white/50 flex items-center gap-1.5 animate-bounce">
                            <div className="w-5 h-5 rounded-full bg-lime-400 flex items-center justify-center text-indigo-950 font-bold text-[8px]">✓</div>
                            <p className="text-[8px] font-bold text-indigo-950">A+ Solution</p>
                        </div>
                        <div className="absolute -right-4 bottom-0 bg-white/95 backdrop-blur px-2 py-1 rounded-lg shadow-lg border border-white/50 flex items-center gap-1.5">
                            <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-[8px]">🎓</div>
                            <p className="text-[8px] font-bold text-indigo-950">Trusted</p>
                        </div>

                        <img src="/Logo.jpeg" alt="Logo" className="w-20 h-20 rounded-2xl shadow-xl mb-4 border-2 border-white" />
                        <span className="text-xl font-black text-indigo-950 font-poppins">
                            Djokiin<span className="text-lime-500">Aja</span>
                        </span>
                    </div>

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lime-400/10 text-lime-600 border border-lime-400/20 font-bold text-xs md:text-sm">
                        <Sparkles size={16} />
                        Solusi Cepat & Terpercaya
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black text-indigo-950 leading-tight">
                        Tugas Numpuk? <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-800">
                            Djokiin Aja.
                        </span>
                    </h1>

                    <p className="text-base md:text-lg text-slate-600 font-inter max-w-lg mx-auto md:mx-0 leading-relaxed">
                        Fokus belajar materinya, biarkan kami yang beresin tugas harian, makalah, hingga presentasi kamu. Aman, cepat, dan privasi 100% terjaga.
                    </p>

                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
                        <button
                            onClick={handleChat}
                            className="w-full md:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-indigo-600/30 group"
                        >
                            Order Sekarang
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <a href="#layanan" className="w-full md:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-indigo-950 border border-slate-200 px-8 py-4 rounded-full font-bold transition-all hover:border-indigo-200 shadow-sm">
                            Lihat Layanan
                        </a>
                    </div>
                </div>

                {/* Right Column: Illustration with Logo (Hidden on mobile) */}
                <div className="hidden md:flex w-full md:w-1/2 relative group">
                    <div className="aspect-square max-w-[500px] mx-auto relative rounded-[3rem] bg-white border border-slate-100 shadow-2xl overflow-hidden flex items-center justify-center p-8">
                        {/* Background Patterns */}
                        <div className="absolute inset-0 bg-[url('https://patterns.dev/img/grid.svg')] opacity-10"></div>

                        {/* Logo with blurred shadow */}
                        <div className="relative z-10 w-full h-full flex items-center justify-center">
                            <div className="absolute w-40 h-40 bg-indigo-600/30 blur-3xl opacity-50 rounded-full animate-pulse"></div>
                            <img
                                src="/Logo.jpeg"
                                alt="Djokiin Aja Logo"
                                className="w-64 h-64 object-cover rounded-3xl shadow-2xl relative z-10 transform scale-100 group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>

                        {/* Floating elements - Shrunk */}
                        <div className="absolute z-20 bottom-8 left-8 bg-white/95 backdrop-blur p-3 rounded-2xl shadow-xl border border-white/50 flex items-center gap-3 animate-bounce">
                            <div className="w-8 h-8 rounded-full bg-lime-400 flex items-center justify-center text-indigo-950 font-bold text-xs">✓</div>
                            <p className="text-xs font-bold text-indigo-950">A+ Solution</p>
                        </div>

                        <div className="absolute z-20 top-8 right-8 bg-white/95 backdrop-blur p-3 rounded-2xl shadow-xl border border-white/50 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">🎓</div>
                            <p className="text-xs font-bold text-indigo-950">Trusted</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
