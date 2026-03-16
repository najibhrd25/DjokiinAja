import React, { useState } from 'react';
import { Star, Quote, X } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: "Mahasiswa",
        school: "Universitas Negeri Malang (UM)",
        text: "Terimakasih banyak min, cinta joki nya mimin, aku mau joki disini terus 😔💗",
        rating: 5,
        avatarColor: "bg-blue-100 text-blue-600"
    },
    {
        id: 2,
        name: "Mahasiswa",
        school: "UPN Veterans",
        text: "Terimakasih banyak kak, next pasti order lagi🙏🏻",
        rating: 5,
        avatarColor: "bg-indigo-100 text-indigo-600"
    },
    {
        id: 3,
        name: "Pelajar",
        school: "SMK 6 Surabaya",
        text: "Kak makasi bgt, jadi ga bingung kalo ada tugas deadline mepet",
        rating: 5,
        avatarColor: "bg-lime-100 text-lime-600"
    }
];

const testimonialImages = [
    "/testimonials/WhatsApp Image 2026-03-16 at 14.22.11.jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 14.22.12 (1).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 14.22.12 (2).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 14.22.12.jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 14.22.13 (1).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 14.22.13.jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.03 (1).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.03.jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.04 (1).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.04 (2).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.04.jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.05 (1).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.05 (2).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.05.jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.06 (1).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.06 (2).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.06.jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.07 (1).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.07.jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.08 (1).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.08 (2).jpeg",
    "/testimonials/WhatsApp Image 2026-03-16 at 15.15.08.jpeg"
];

const Testimonials = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <section id="testimoni" className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">

                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100/50 text-indigo-700 font-medium text-sm mb-4">
                        <Star size={16} className="fill-indigo-500 text-indigo-500" />
                        Terpercaya oleh 1,200+ Siswa
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-indigo-950 tracking-tight mb-4">
                        Apa Kata <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-lime-500">Mereka?</span>
                    </h2>
                    <p className="text-slate-500 max-w-xl mx-auto">
                        Kepuasan pelanggan adalah prioritas utama kami. Berikut adalah testimoni jujur dari mereka yang telah menggunakan jasa kami.
                    </p>
                </div>

                {/* Text Testimonials */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {testimonials.map((t) => (
                        <div key={t.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
                            <div className="flex items-center gap-1 mb-6 transition-transform group-hover:scale-105">
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            <div className="relative mb-8">
                                <Quote size={48} className="absolute -top-4 -left-4 text-indigo-50 opacity-50 -z-0" />
                                <p className="text-slate-600 font-medium leading-relaxed relative z-10 italic">"{t.text}"</p>
                            </div>

                            <div className="flex items-center gap-4 mt-auto">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner ${t.avatarColor}`}>
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-indigo-950">{t.name}</p>
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{t.school}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Photo Evidence Gallery - Full Horizontal Scroll */}
                <div className="mt-16">
                    <h3 className="text-2xl font-bold text-indigo-950 mb-8 text-center">Bukti Chat & Pengerjaan</h3>
                    <div className="flex overflow-x-auto pb-8 gap-4 snap-x scrollbar-hide">
                        {testimonialImages.map((img, index) => (
                            <div
                                key={index}
                                onClick={() => setSelectedImage(img)}
                                className="min-w-[200px] md:min-w-[240px] aspect-[3/4] rounded-2xl overflow-hidden border-2 border-white shadow-md cursor-zoom-in hover:scale-105 transition-all duration-300 relative group snap-center"
                            >
                                <img src={img} alt={`Testimoni ${index + 1}`} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-indigo-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span className="text-white font-bold text-sm">Lihat Detail</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Lightbox / Pop-up */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[100] bg-indigo-950/90 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors"
                    >
                        <X size={24} />
                    </button>
                    <img
                        src={selectedImage}
                        alt="Preview Testimoni"
                        className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl animate-in zoom-in-95 duration-300"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </section>
    );
};

export default Testimonials;
