import React from 'react';
import { MessageCircle, Instagram, Twitter, Mail } from 'lucide-react';

const Footer = () => {
    const adminNumber = "6285852324696";

    return (
        <footer className="bg-indigo-950 pt-20 pb-10 relative border-t border-indigo-900">
            <div className="max-w-7xl mx-auto px-4">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    <div className="md:col-span-2">
                        <a href="#" className="flex items-center space-x-2 mb-6">
                            <span className="text-2xl font-bold text-white font-poppins">
                                Djokiin<span className="text-lime-400">Aja</span>
                            </span>
                        </a>
                        <p className="text-indigo-200 font-inter max-w-sm leading-relaxed mb-6">
                            Partner terbaik pelajar untuk menyelesaikan tugas harian, presentasi, hingga makalah. Kami fokus pada kualitas, kecepatan, dan privasi.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-indigo-900 flex items-center justify-center text-indigo-300 hover:bg-lime-400 hover:text-indigo-950 transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-indigo-900 flex items-center justify-center text-indigo-300 hover:bg-lime-400 hover:text-indigo-950 transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-indigo-900 flex items-center justify-center text-indigo-300 hover:bg-lime-400 hover:text-indigo-950 transition-colors">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 tracking-wide">Layanan</h4>
                        <ul className="space-y-4 text-indigo-200 text-sm">
                            <li><a href="#" className="hover:text-lime-400 transition-colors">Tugas Matematika</a></li>
                            <li><a href="#" className="hover:text-lime-400 transition-colors">Makalah & Esai</a></li>
                            <li><a href="#" className="hover:text-lime-400 transition-colors">Presentasi PPT</a></li>
                            <li><a href="#" className="hover:text-lime-400 transition-colors">Fisika & Kimia</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 tracking-wide">Perusahaan</h4>
                        <ul className="space-y-4 text-indigo-200 text-sm">
                            <li><a href="#" className="hover:text-lime-400 transition-colors">Tentang Kami</a></li>
                            <li><a href="#harga" className="hover:text-lime-400 transition-colors">Harga</a></li>
                            <li><a href="#" className="hover:text-lime-400 transition-colors">Syarat & Ketentuan</a></li>
                            <li><a href="#" className="hover:text-lime-400 transition-colors">Kebijakan Privasi</a></li>
                        </ul>
                    </div>

                </div>

                <div className="pt-8 border-t border-indigo-900 flex flex-col md:flex-row items-center justify-between text-indigo-400 text-sm">
                    <p>© {new Date().getFullYear()} Djokiin Aja. All rights reserved.</p>
                    <p className="mt-2 md:mt-0 flex items-center gap-1">
                        Dibuat dengan <span className="text-rose-500">❤</span> untuk Pelajar Indonesia
                    </p>
                </div>

            </div>

            {/* Floating WhatsApp CTA */}
            <a
                href={`https://wa.me/${adminNumber}`}
                target="_blank"
                rel="noreferrer"
                className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-lime-400 hover:bg-lime-500 text-indigo-950 px-5 py-4 rounded-full font-bold shadow-2xl shadow-lime-500/30 hover:shadow-lime-500/50 hover:-translate-y-1 transition-all duration-300 group"
            >
                <span className="hidden md:block">Chat Admin</span>
                <MessageCircle size={24} className="fill-indigo-950 group-hover:animate-pulse" />
            </a>
        </footer>
    );
};

export default Footer;
