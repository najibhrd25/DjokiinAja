import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Layanan', href: '#layanan' },
        { name: 'Harga', href: '#harga' },
        { name: 'Testimoni', href: '#testimoni' },
    ];

    return (
        <nav className="fixed w-full z-[60] top-0 start-0 border-b border-indigo-900/50 bg-indigo-950/80 backdrop-blur-lg">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4 px-6">
                <a href="#" className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span className="self-center text-2xl font-black whitespace-nowrap text-white font-poppins tracking-tighter">
                        Djokiin<span className="text-lime-400">Aja</span>
                    </span>
                </a>

                <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse items-center">
                    <button
                        onClick={() => window.open('https://wa.me/6285852324696', '_blank')}
                        type="button"
                        className="hidden md:block text-white bg-indigo-600 hover:bg-indigo-500 focus:ring-4 focus:outline-none focus:ring-indigo-300 font-bold rounded-full text-sm px-8 py-2.5 text-center transition-all duration-300 shadow-lg shadow-indigo-500/20"
                    >
                        Chat Admin
                    </button>

                    {/* Hamburger Button */}
                    <button
                        onClick={toggleMenu}
                        className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-indigo-200 rounded-lg md:hidden hover:bg-indigo-800 focus:outline-none transition-colors"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                <div className={`${isOpen ? 'block' : 'hidden'} items-center justify-between w-full md:flex md:w-auto md:order-1 transition-all duration-300`} id="navbar-sticky">
                    <ul className="flex flex-col p-4 md:p-0 mt-4 font-bold border border-indigo-800 rounded-2xl bg-indigo-900/50 md:bg-transparent md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 text-slate-200 font-inter">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block py-3 px-4 rounded-xl hover:bg-indigo-800 md:hover:bg-transparent md:hover:text-lime-400 md:p-0 transition-all text-sm md:text-base"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                        {/* Mobile-only CTA */}
                        <li className="mt-4 md:hidden">
                            <button
                                onClick={() => {
                                    window.open('https://wa.me/6285852324696', '_blank');
                                    setIsOpen(false);
                                }}
                                className="w-full text-white bg-indigo-600 hover:bg-indigo-500 font-bold rounded-xl text-sm px-6 py-3 text-center transition-all"
                            >
                                Chat Admin
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
