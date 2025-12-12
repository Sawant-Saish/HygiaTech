import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Code, Database, Server, Wind, Wifi } from 'lucide-react';

const hardware = [
    { name: "ESP32", icon: Cpu, desc: "Wi-Fi Telemetry & Control" },
    { name: "HC-SR04", icon: Wifi, desc: "Ultrasonic Lid Activation" },
    { name: "MQ-135", icon: Wind, desc: "Air Quality / Odour Sensor" },
    { name: "Load Cell", icon: Database, desc: "Weight & Fill Detection" },
    { name: "Servo", icon: Cpu, desc: "Precision Lid Motor" },
];

const software = [
    { name: "React", icon: Code, desc: "Interactive SPA UI" },
    { name: "Node.js", icon: Server, desc: "Backend API Runtime" },
    { name: "MongoDB", icon: Database, desc: "NoSQL Data Storage" },
    { name: "Tailwind", icon: Code, desc: "Atomic CSS Styling" },
];

const TechCard = ({ tech, index }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.05 }}
        className="group relative flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-500/50 hover:bg-teal-500/10 transition-all cursor-default"
    >
        <tech.icon className="w-10 h-10 mb-4 text-gray-400 group-hover:text-teal-400 transition-colors" />
        <span className="font-bold text-white text-sm">{tech.name}</span>

        {/* Tooltip */}
        <div className="absolute inset-0 flex items-center justify-center bg-dark/90 backdrop-blur-md rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity p-4 text-center">
            <p className="text-xs text-teal-300 font-medium">{tech.desc}</p>
        </div>
    </motion.div>
);

export default function TechStack() {
    return (
        <section id="tech" className="py-20 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold font-display text-center mb-16">
                    Technology <span className="text-teal-400">Stack</span>
                </h2>

                <div className="mb-12">
                    <h3 className="text-xl font-semibold mb-6 text-center text-gray-400 uppercase tracking-widest">Hardware</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {hardware.map((t, i) => <TechCard key={i} tech={t} index={i} />)}
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-semibold mb-6 text-center text-gray-400 uppercase tracking-widest">Software</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {software.map((t, i) => <TechCard key={i + 10} tech={t} index={i} />)}
                    </div>
                </div>
            </div>
        </section>
    );
}
