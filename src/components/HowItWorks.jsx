import React from 'react';
import { FaSearch, FaWhatsapp, FaCheckCircle } from 'react-icons/fa';

const HowItWorks = () => {
    const steps = [
        {
            id: 1,
            title: "Pilih Jasa",
            desc: "Telusuri katalog layanan kami yang lengkap dan pilih yang paling sesuai dengan kebutuhan tugasmu.",
            icon: FaSearch,
            color: "text-indigo-600",
            bg: "bg-indigo-50"
        },
        {
            id: 2,
            title: "Konsultasi WA",
            desc: "Klik tombol order untuk terhubung langsung dengan admin kami via WhatsApp. Diskusi detail & deal!",
            icon: FaWhatsapp,
            color: "text-green-600",
            bg: "bg-green-50"
        },
        {
            id: 3,
            title: "Tugas Beres!",
            desc: "Duduk santai sambil memantau progres. Tugasmu akan kami selesaikan dengan kualitas terbaik.",
            icon: FaCheckCircle,
            color: "text-lime-600",
            bg: "bg-lime-50"
        }
    ];

    return (
        <section className="py-20 bg-white border-y border-slate-100 relative">
            <div className="max-w-7xl mx-auto px-4">

                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-950 mb-4 tracking-tight">
                        Cara <span className="text-indigo-600">Kerja</span>
                    </h2>
                    <p className="text-slate-500 max-w-xl mx-auto">
                        Tiga langkah mudah menuju ketenangan batin tanpa beban tugas.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">

                    {/* Connecting line (hidden on mobile) */}
                    <div className="hidden md:block absolute top-[20%] left-[calc(16.66%)] w-[66.66%] h-0.5 bg-gradient-to-r from-indigo-100 via-slate-200 to-lime-100 -z-10"></div>

                    {steps.map((step) => (
                        <div key={step.id} className="relative flex flex-col items-center text-center group">
                            <div className={`w-24 h-24 rounded-full flex items-center justify-center ${step.bg} ${step.color} mb-6 ring-8 ring-white shadow-sm transition-transform group-hover:-translate-y-2 duration-300`}>
                                <step.icon size={40} />
                            </div>
                            <div className="absolute top-0 right-[calc(50%-48px)] w-8 h-8 rounded-full bg-slate-800 text-white font-bold flex items-center justify-center text-sm shadow-lg border-4 border-white">
                                {step.id}
                            </div>
                            <h3 className="text-2xl font-bold text-indigo-950 mb-3">{step.title}</h3>
                            <p className="text-slate-600 leading-relaxed px-4">{step.desc}</p>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default HowItWorks;
