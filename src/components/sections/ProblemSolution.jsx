import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle } from 'lucide-react';

const problemBullets = [
    "Traditional bins overflow and cause hygiene hazards.",
    "Unpleasant odours affect public washroom experience.",
    "Lack of real-time tracking for cleaning staff.",
    "No data on daily disposal patterns or fill levels.",
    "Manual checks are inefficient and resource-heavy."
];

const AbstractTypewriter = ({ text }) => {
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setDisplayedText(text.slice(0, index + 1));
            index++;
            if (index > text.length) clearInterval(interval);
        }, 30);
        return () => clearInterval(interval);
    }, [text]);

    return (
        <p className="text-lg md:text-xl text-gray-300 font-mono leading-relaxed border-l-4 border-teal-500 pl-6 py-2 bg-gradient-to-r from-teal-500/5 to-transparent">
            {displayedText}
            <span className="animate-pulse text-teal-400">|</span>
        </p>
    );
};

export default function ProblemSolution() {
    return (
        <section id="problem" className="py-20 px-6 bg-black/20 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                {/* Abstract */}
                <div className="order-2 md:order-1">
                    <h2 className="text-3xl font-bold font-display mb-8">
                        <span className="text-teal-400">01.</span> Abstract
                    </h2>
                    <AbstractTypewriter text="This smart sanitary-pad disposal prototype integrates sensors and automation to create a touchless, odour-controlled disposal system with real-time monitoring and a Carbon Points reward mechanism." />
                </div>

                {/* Problem Statement */}
                <div className="order-1 md:order-2">
                    <h2 className="text-3xl font-bold font-display mb-8">
                        <span className="text-violet-400">02.</span> The Challenge
                    </h2>
                    <div className="space-y-4">
                        {problemBullets.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                            >
                                <div className="p-2 rounded-full bg-red-500/20 text-red-400 mt-1">
                                    <AlertTriangle className="w-4 h-4" />
                                </div>
                                <p className="text-gray-300">{item}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
