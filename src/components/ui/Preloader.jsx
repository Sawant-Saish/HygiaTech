import React from 'react';
import { motion } from 'framer-motion';

export default function Preloader() {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-dark">
            <div className="relative flex flex-col items-center">
                {/* Orb */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: 360,
                        filter: ["blur(10px)", "blur(20px)", "blur(10px)"],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="w-32 h-32 rounded-full bg-gradient-to-br from-teal-500 to-violet-500 opacity-60"
                />

                {/* Inner Core */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                    <div className="w-20 h-20 bg-dark rounded-full flex items-center justify-center border border-white/10 backdrop-blur-md z-10">
                        <span className="text-xl font-bold bg-gradient-to-r from-teal-400 to-violet-400 bg-clip-text text-transparent">HT</span>
                    </div>
                </motion.div>

                {/* Loading Text */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="mt-8 text-sm font-medum text-teal-400/80 tracking-widest uppercase"
                >
                    Initializing Systems...
                </motion.p>
            </div>
        </div>
    );
}
