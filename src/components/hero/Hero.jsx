import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// CSS/SVG Replacement for 3D Bin
const CssBin = () => (
    <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative w-64 h-80 mx-auto"
    >
        {/* Lid */}
        <motion.div
            animate={{ rotateX: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-r from-gray-200 to-white rounded-t-[50px] z-20 shadow-lg origin-bottom border-b-4 border-gray-300"
        >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-2 bg-teal-400 rounded-full shadow-[0_0_10px_rgba(45,212,191,0.5)]"></div>
        </motion.div>

        {/* Body */}
        <div className="absolute top-8 left-2 right-2 bottom-0 bg-gradient-to-b from-gray-100 to-gray-300 rounded-b-[40px] shadow-2xl overflow-hidden border border-white/50">
            {/* Sensor UI */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1 bg-black/10 rounded-full backdrop-blur-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-mono text-gray-600">ACTIVE</span>
            </div>

            {/* Inner fill level indicator */}
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-teal-500/10 skew-y-6 transform origin-bottom-left"></div>
        </div>

        {/* Floating Particles */}
        <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -right-8 top-20 w-16 h-16 bg-violet-500/20 rounded-full blur-xl"
        />
        <motion.div
            animate={{ y: [10, -10, 10] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -left-8 bottom-20 w-24 h-24 bg-teal-500/20 rounded-full blur-xl"
        />
    </motion.div>
);

export default function Hero() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);

    return (
        <section id="hero" className="relative min-h-screen flex flex-col md:flex-row items-center justify-center overflow-hidden px-6 pt-20">

            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10 items-center">

                {/* Text Col */}
                <motion.div
                    style={{ y: y1 }}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-left"
                >
                    <div className="inline-block px-4 py-1 mb-6 rounded-full border border-teal-500/30 bg-teal-500/10 backdrop-blur-md">
                        <span className="text-teal-400 text-sm font-semibold tracking-wider uppercase">Next Gen Hygiene</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold font-display leading-[1.1] mb-6">
                        Hygia<span className="bg-gradient-to-r from-teal-400 to-violet-500 bg-clip-text text-transparent">Tech</span> <br />
                        <span className="text-white text-4xl md:text-6xl">Smart. Touchless.</span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-8 max-w-lg leading-relaxed">
                        A hygienic, sustainable sanitary pad disposal experience with real-time monitoring and Carbon Points rewards.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="px-8 py-4 rounded-full bg-teal-500 text-white font-bold text-lg hover:bg-teal-400 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(0,209,160,0.4)] flex items-center justify-center gap-2 group">
                            <span>Try Dashboard Demo</span>
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </button>
                        <button className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/5 backdrop-blur-md transition-all text-white font-semibold flex items-center justify-center">
                            Get App Prototype
                        </button>
                    </div>
                </motion.div>

                {/* CSS Interactive Zone */}
                <div className="h-[400px] w-full flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/20 to-violet-500/20 rounded-full blur-[100px] opacity-30"></div>
                    <CssBin />
                </div>
            </div>
        </section>
    );
}
