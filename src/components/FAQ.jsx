import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
    {
        q: "Apakah data dan identitas saya aman?",
        a: "Sangat aman! Privasi adalah prioritas utama kami. Identitas, sekolah, dan file tugas kamu dijamin 100% rahasia dan akan dihapus setelah pesanan selesai."
    },
    {
        q: "Bagaimana jika tugas yang dikerjakan salah atau kurang tepat?",
        a: "Jangan khawatir, kami menyediakan garansi revisi gratis hingga tugas benar-benar sesuai dengan instruksi awal yang disepakati."
    },
    {
        q: "Metode pembayaran apa saja yang tersedia?",
        a: "Kami menerima pembayaran via Transfer Bank (BCA, Mandiri, BRI), E-Wallet (Gopay, OVO, Dana, ShopeePay), dan QRIS."
    },
    {
        q: "Berapa lama proses pengerjaannya?",
        a: "Tergantung tingkat kesulitan dan paket yang kamu pilih. Kami menyediakan paket Kilat (1 hari), Reguler (3 hari), dan Santai (1 minggu)."
    }
];

const FAQItem = ({ faq, isOpen, onClick }) => {
    return (
        <div className="border border-slate-200 bg-white rounded-2xl overflow-hidden transition-all duration-300">
            <button
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={onClick}
            >
                <span className="font-bold text-indigo-950 text-base md:text-lg">{faq.q}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                    <ChevronDown size={20} />
                </div>
            </button>
            <div
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <p className="text-slate-600 font-inter leading-relaxed">{faq.a}</p>
            </div>
        </div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="py-24 bg-white">
            <div className="max-w-4xl mx-auto px-4">

                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-indigo-950 mb-4 tracking-tight">
                        Pertanyaan yang Sering <span className="text-lime-500">Diajukan</span>
                    </h2>
                    <p className="text-slate-500">
                        Masih ragu? Berikut beberapa jawaban untuk pertanyaan umum dari pelanggan kami.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            faq={faq}
                            isOpen={openIndex === index}
                            onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default FAQ;
