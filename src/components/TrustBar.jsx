import React from 'react';
import { CheckCircle2, Star, ShieldCheck } from 'lucide-react';

const TrustBar = () => {
    return (
        <div className="w-full border-y border-slate-200 bg-white py-4 relative z-10">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-wrap justify-between items-center gap-4 text-sm md:text-base font-medium text-slate-600">

                    <div className="flex items-center gap-2 group cursor-default">
                        <CheckCircle2 className="text-lime-500 w-5 h-5 group-hover:scale-110 transition-transform" />
                        <span>1,200+ Tugas Selesai</span>
                    </div>

                    <div className="hidden md:block w-px h-6 bg-slate-200"></div>

                    <div className="flex items-center gap-2 group cursor-default">
                        <Star className="text-yellow-400 w-5 h-5 fill-yellow-400 group-hover:scale-110 transition-transform" />
                        <span>Rating 4.9/5</span>
                    </div>

                    <div className="hidden md:block w-px h-6 bg-slate-200"></div>

                    <div className="flex items-center gap-2 group cursor-default">
                        <ShieldCheck className="text-indigo-500 w-5 h-5 group-hover:scale-110 transition-transform" />
                        <span>Privasi 100% Terjaga</span>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default TrustBar;
