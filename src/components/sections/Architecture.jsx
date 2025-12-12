import React from 'react';
import { motion } from 'framer-motion';

const FlowArrow = ({ from, to }) => (
    <motion.path
        d={`M${from} L${to}`}
        stroke="url(#gradient)"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop", repeatDelay: 0.5 }}
    />
);

export default function Architecture() {
    return (
        <section className="py-20 px-6 bg-black/40">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-3xl md:text-5xl font-bold font-display mb-16">System <span className="text-violet-400">Architecture</span></h2>

                <div className="relative p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden">
                    {/* SVG Diagram */}
                    <svg viewBox="0 0 800 300" className="w-full h-auto">
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#00D1A0" />
                                <stop offset="100%" stopColor="#8A2EFF" />
                            </linearGradient>
                        </defs>

                        {/* Nodes */}
                        <g transform="translate(50, 100)">
                            <rect x="0" y="0" width="100" height="60" rx="10" fill="#1A1B21" stroke="#00D1A0" strokeWidth="2" />
                            <text x="50" y="35" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Sensors</text>
                        </g>

                        <g transform="translate(200, 100)">
                            <rect x="0" y="0" width="100" height="60" rx="10" fill="#1A1B21" stroke="#00D1A0" strokeWidth="2" />
                            <text x="50" y="35" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">ESP32</text>
                        </g>

                        <g transform="translate(350, 100)">
                            <rect x="0" y="0" width="100" height="60" rx="10" fill="#1A1B21" stroke="#8A2EFF" strokeWidth="2" />
                            <text x="50" y="35" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Node.js API</text>
                        </g>

                        <g transform="translate(500, 100)">
                            <rect x="0" y="0" width="100" height="60" rx="10" fill="#1A1B21" stroke="#8A2EFF" strokeWidth="2" />
                            <text x="50" y="35" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">MongoDB</text>
                        </g>

                        <g transform="translate(650, 50)">
                            <rect x="0" y="0" width="100" height="60" rx="10" fill="#1A1B21" stroke="#fff" strokeWidth="2" />
                            <text x="50" y="35" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Dashboard</text>
                        </g>

                        <g transform="translate(650, 150)">
                            <rect x="0" y="0" width="100" height="60" rx="10" fill="#1A1B21" stroke="#FBBF24" strokeWidth="2" />
                            <text x="50" y="35" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">Rewards</text>
                        </g>

                        {/* Connections (Animated) */}
                        {/* Sensors -> ESP32 */}
                        <FlowArrow from="150,130" to="200,130" />
                        {/* ESP32 -> API */}
                        <FlowArrow from="300,130" to="350,130" />
                        {/* API -> MongoDB */}
                        <FlowArrow from="450,130" to="500,130" />
                        {/* Apps */}
                        <path d="M400,100 L400,80 L650,80" stroke="#555" strokeWidth="1" fill="none" strokeDasharray="5,5" />
                        <path d="M400,160 L400,180 L650,180" stroke="#555" strokeWidth="1" fill="none" strokeDasharray="5,5" />

                    </svg>

                    <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4 text-xs text-gray-400 text-center">
                        <div className="p-2 border rounded border-teal-500/20">Dispose</div>
                        <div className="p-2 border rounded border-teal-500/20">Detect</div>
                        <div className="p-2 border rounded border-violet-500/20">Upload</div>
                        <div className="p-2 border rounded border-white/20">Monitor</div>
                        <div className="p-2 border rounded border-yellow-500/20">Reward</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
