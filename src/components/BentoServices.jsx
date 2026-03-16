import React from 'react';
import servicesData from '../data/services.json';
import { Calculator, History, Airplay, FlaskConical, FileText, ArrowRight, Palette } from 'lucide-react';

const iconMap = {
    "calculate": Calculator,
    "history": History,
    "slideshow": Airplay,
    "science": FlaskConical,
    "article": FileText,
    "design": Palette
};

const BentoServices = () => {
    const adminNumber = "6285852324696";

    const handleOrder = (serviceName) => {
        const text = `Halo Admin Djokiin Aja, saya mau pesan jasa joki untuk ${serviceName}. Boleh minta info lebih lanjut?`;
        const encodedText = encodeURIComponent(text);
        const waUrl = `https://wa.me/${adminNumber}?text=${encodedText}`;
        window.open(waUrl, "_blank");
    };

    return (
        <section id="layanan" className="py-24 bg-slate-50 relative">
            <div className="max-w-7xl mx-auto px-4">

                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-indigo-950 mb-4 tracking-tight">
                        Pilihan <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-indigo-600">Layanan</span> Kami
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
                        Solusi akademik terlengkap. Pilih layanan yang kamu butuhkan dan biarkan profesional yang bekerja.
                    </p>
                </div>

                {/* Bento Grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 auto-rows-fr">
                    {servicesData.map((service) => {
                        const IconComponent = iconMap[service.icon] || FileText;

                        // All services are now col-span-2 for neatness on lg screens (3 cards per row)
                        // On md screens (2 columns), they take full width if we use col-span-2? 
                        // Let's make them 1 col on md, 2 col on lg (out of 6) -> 3 cards per row.
                        const spanClass = "lg:col-span-2 md:col-span-1";

                        return (
                            <div
                                key={service.id}
                                className={`${spanClass} border border-slate-200 bg-white rounded-[2rem] p-8 flex flex-col justify-between group hover:shadow-[0_20px_50px_-12px_rgba(79,70,229,0.2)] hover:border-indigo-200 transition-all duration-500 relative overflow-hidden`}
                            >
                                {/* Decorative background glow */}
                                <div className="absolute -right-4 -top-4 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-lime-400/10 transition-colors duration-500"></div>

                                <div>
                                    <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                        <IconComponent size={28} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-indigo-950 mb-3 group-hover:text-indigo-600 transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-slate-500 text-sm md:text-base leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-50">
                                    <div>
                                        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Mulai Dari</p>
                                        <p className="text-xl font-bold text-indigo-950">
                                            Rp {(service.basePrice / 1000)}k
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => handleOrder(service.title)}
                                        className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white hover:bg-lime-400 hover:text-indigo-950 transition-all duration-300 shadow-lg shadow-indigo-200 group-hover:shadow-lime-200"
                                    >
                                        <ArrowRight size={24} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default BentoServices;
