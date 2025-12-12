import React, { useState, useEffect } from 'react';
import { Menu, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Start', href: '#problem' },
    { name: 'Solution', href: '#solution' },
    { name: 'Tech', href: '#tech' },
    { name: 'Dashboard', href: '#dashboard' },
    { name: 'Team', href: '#team' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
            <div className={`mx-auto max-w-7xl px-6 rounded-2xl transition-all duration-300 ${scrolled ? 'bg-white/10 backdrop-blur-md shadow-lg border border-white/20' : 'bg-transparent'
                }`}>
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2 group">
                        <div className="relative p-2 rounded-xl bg-gradient-to-br from-teal-500/20 to-violet-500/20 border border-teal-500/30 group-hover:border-teal-400 transition-colors">
                            <Trash2 className="w-6 h-6 text-teal-400 group-hover:rotate-12 transition-transform" />
                        </div>
                        <span className="text-xl font-bold font-display tracking-tight">
                            Hygia<span className="text-teal-400">Tech</span>
                        </span>
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-gray-300 hover:text-teal-400 transition-colors relative group"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal-400 transition-all group-hover:w-full" />
                            </a>
                        ))}
                        <button className="px-5 py-2 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 text-white text-sm font-bold hover:shadow-[0_0_20px_rgba(0,209,160,0.4)] transition-all transform hover:-translate-y-0.5">
                            Live Demo
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden p-2 text-gray-300" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-20 left-4 right-4 p-4 rounded-2xl bg-dark/95 backdrop-blur-xl border border-white/10 shadow-2xl md:hidden"
                    >
                        <div className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-lg font-medium text-gray-200 hover:text-teal-400"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
