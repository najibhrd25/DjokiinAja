import React from 'react';
import { ShieldCheck, TrendingUp, Users, DollarSign } from 'lucide-react';

const TrustProof = () => {
    const stats = [
        {
            id: 1,
            label: "Tugas Selesai",
            value: "1,200+",
            icon: ShieldCheck,
            color: "text-indigo-600",
            bg: "bg-indigo-50"
        },
        {
            id: 2,
            label: "Tingkat Keberhasilan",
            value: "100%",
            icon: TrendingUp,
            iconColor: "#84cc16",
            color: "text-lime-600",
            bg: "bg-lime-50"
        },
        {
            id: 3,
            label: "Pelanggan Puas",
            value: "500+",
            icon: Users,
            color: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            id: 4,
            label: "Transaksi Aman",
            value: "Terverifikasi",
            icon: DollarSign,
            color: "text-amber-600",
            bg: "bg-amber-50"
        }
    ];

    return (
        <section className="py-20 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-black text-indigo-950 mb-4">
                        Transparansi & <span className="text-indigo-600">Kepercayaan</span>
                    </h2>
                    <p className="text-slate-500 max-w-xl mx-auto">
                        Kami mengutamakan kejujuran dan hasil nyata. Berikut adalah rangkuman perjalanan kami membantu pelajar.
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                    {stats.map((stat) => (
                        <div key={stat.id} className="p-4 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:border-indigo-100 transition-all duration-300 group text-center">
                            <div className={`w-10 h-10 md:w-14 md:h-14 mx-auto ${stat.bg} ${stat.color} rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform`}>
                                <stat.icon size={24} className="md:w-[28px] md:h-[28px]" />
                            </div>
                            <h4 className="text-xl md:text-3xl font-black text-indigo-950 mb-1 break-words">{stat.value}</h4>
                            <p className="text-[10px] md:text-sm font-semibold text-slate-400 uppercase tracking-wider line-clamp-1">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Proof of Transfer Placeholder / Call to Action */}
                <div className="mt-16 bg-indigo-950 rounded-[3rem] p-8 md:p-12 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-lime-400/10 blur-[80px] rounded-full"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/10 blur-[80px] rounded-full"></div>

                    <div className="relative z-10">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Ingin Lihat Bukti Hasil Tugas & Transfer?</h3>
                        <p className="text-indigo-200 mb-8 max-w-2xl mx-auto">
                            Demi menjaga privasi klien, bukti transfer dan hasil pengerjaan kami tampilkan secara terbatas. Chat admin untuk melihat portfolio testimoni terbaru!
                        </p>
                        <button
                            onClick={() => window.open('https://wa.me/6285852324696', '_blank')}
                            className="bg-lime-400 hover:bg-lime-500 text-indigo-950 font-bold py-4 px-10 rounded-full transition-all shadow-lg shadow-lime-400/20"
                        >
                            Hubungi Admin Untuk Portofolio
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrustProof;
