import React, { useState, useEffect } from 'react';
import services from '../data/services.json';

const PriceEstimator = () => {
    const [selectedTask, setSelectedTask] = useState(services[0].id);
    const [difficulty, setDifficulty] = useState(1); // 1 to 3
    const [deadline, setDeadline] = useState(3); // days
    const [estimatedPrice, setEstimatedPrice] = useState(0);

    useEffect(() => {
        const task = services.find(s => s.id === parseInt(selectedTask));
        if (!task) return;

        let base = task.basePrice;

        // Difficulty Multiplier: 1 = 1x, 2 = 1.3x, 3 = 1.8x
        let diffMultiplier = 1;
        if (difficulty == 2) diffMultiplier = 1.3;
        if (difficulty == 3) diffMultiplier = 1.8;

        // Deadline Multiplier: 1 day = 1.5x, 3 days = 1.2x, 7 days = 1x
        let deadlineMultiplier = 1;
        if (deadline == 1) deadlineMultiplier = 1.5;
        if (deadline == 3) deadlineMultiplier = 1.2;

        const total = Math.round(base * diffMultiplier * deadlineMultiplier);
        setEstimatedPrice(total);

    }, [selectedTask, difficulty, deadline]);

    const difficultyLabels = { 1: "Mudah", 2: "Sedang", 3: "Susah" };
    const deadlineOptions = [
        { value: 1, label: "1 Hari (Kilat)" },
        { value: 3, label: "3 Hari (Reguler)" },
        { value: 7, label: "1 Minggu (Santai)" }
    ];

    return (
        <section id="harga" className="py-24 bg-indigo-950 relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute -left-[20%] top-[10%] w-[50%] h-[50%] bg-indigo-600/20 blur-[120px] rounded-full point-events-none"></div>
            <div className="absolute -right-[10%] bottom-[10%] w-[40%] h-[40%] bg-lime-400/10 blur-[120px] rounded-full point-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">

                <div className="flex flex-col lg:flex-row gap-12 items-center">

                    {/* Left: Copy */}
                    <div className="w-full lg:w-5/12 text-center lg:text-left">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
                            Hitung Estimasi Harga Transparan.
                        </h2>
                        <p className="text-indigo-200 text-lg mb-8 leading-relaxed">
                            Atur sendiri kebutuhanmu. Harga fleksibel tergantung pada jenis tugas, tingkat kesulitan, dan kecepatan pengerjaan yang kamu inginkan. Tanpa biaya tersembunyi.
                        </p>
                    </div>

                    {/* Right: Widget */}
                    <div className="w-full lg:w-7/12">
                        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl flex flex-col md:flex-row gap-8 items-center border border-indigo-100">

                            {/* Controls */}
                            <div className="w-full md:w-3/5 space-y-6">

                                {/* Task Select */}
                                <div>
                                    <label className="block text-sm font-semibold text-indigo-950 mb-2">Jenis Tugas</label>
                                    <select
                                        className="w-full border-slate-200 rounded-xl bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500 font-medium text-slate-700 py-3"
                                        value={selectedTask}
                                        onChange={(e) => setSelectedTask(e.target.value)}
                                    >
                                        {services.map(s => (
                                            <option key={s.id} value={s.id}>{s.title}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Difficulty Slider */}
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <label className="text-sm font-semibold text-indigo-950">Tingkat Kesulitan</label>
                                        <span className="text-sm font-bold text-indigo-600">{difficultyLabels[difficulty]}</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="1" max="3" step="1"
                                        value={difficulty}
                                        onChange={(e) => setDifficulty(e.target.value)}
                                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                    />
                                </div>

                                {/* Deadline Select */}
                                <div>
                                    <label className="block text-sm font-semibold text-indigo-950 mb-2">Deadline</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {deadlineOptions.map(opt => (
                                            <button
                                                key={opt.value}
                                                onClick={() => setDeadline(opt.value)}
                                                className={`py-2 px-2 text-xs font-semibold rounded-lg border text-center transition-colors ${deadline === opt.value
                                                    ? 'bg-indigo-600 text-white border-indigo-600'
                                                    : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300'
                                                    }`}
                                            >
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                            </div>

                            {/* Display Result */}
                            <div className="w-full md:w-2/5 p-6 bg-indigo-50 rounded-2xl border border-indigo-100 flex flex-col items-center justify-center text-center">
                                <span className="text-sm font-semibold text-indigo-500 mb-2 uppercase tracking-wider">Estimasi Harga</span>
                                <span className="text-4xl font-extrabold text-indigo-950 mb-4">
                                    Rp {estimatedPrice.toLocaleString('id-ID')}
                                </span>
                                <p className="text-xs text-slate-500 mb-6">
                                    *Harga pasti ditentukan setelah konsultasi WA
                                </p>
                                <button
                                    onClick={() => {
                                        const task = services.find(s => s.id === parseInt(selectedTask));
                                        const text = `Halo Admin Djokiin Aja, saya sudah hitung estimasi untuk ${task.title} (kesulitan: ${difficultyLabels[difficulty]}) sekitar Rp ${estimatedPrice.toLocaleString('id-ID')}. Bisa bantu proses?`;
                                        window.open(`https://wa.me/6285852324696?text=${encodeURIComponent(text)}`, "_blank");
                                    }}
                                    className="w-full py-3 bg-lime-400 hover:bg-lime-500 text-indigo-950 font-bold rounded-xl transition-colors shadow-lg shadow-lime-400/30"
                                >
                                    Konsultasi Sekarang
                                </button>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default PriceEstimator;
