import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Wind, Award, Wifi, Bell, Scale } from 'lucide-react';

const features = [
    { icon: Zap, title: "Touchless Lid", desc: "Ultrasonic + Servo automation for zero-contact disposal." },
    { icon: Wind, title: "Odour Control", desc: "MQ-135 sensor triggers carbon filter & blower fans." },
    { icon: Scale, title: "Smart Detection", desc: "IR & Load Cells track fill levels and pad counts." },
    { icon: Wifi, title: "IoT Connectivity", desc: "ESP32 pushes telemetry to cloud dashboard in real-time." },
    { icon: Bell, title: "Auto Alerts", desc: "Schedule cleaning when bins reach 80% capacity." },
    { icon: Award, title: "Carbon Points", desc: "Earn rewards for responsible disposal habits." },
];

export default function Solution() {
    return (
        <section id="solution" className="py-20 px-6 bg-white/5 relative overflow-hidden">
            {/* Background Blobs just for this section */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
                        The <span className="text-teal-400">Solution</span>
                    </h2>
                    <p className="text-gray-400">Integrated hardware and software working in harmony.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="group p-8 rounded-2xl bg-dark/50 border border-white/5 hover:border-teal-500/30 transition-all hover:-translate-y-2 cursor-pointer"
                        >
                            <div className="w-12 h-12 mb-6 rounded-xl bg-gradient-to-br from-teal-500/20 to-violet-500/20 flex items-center justify-center text-teal-300 group-hover:scale-110 transition-transform">
                                <f.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal-400 transition-colors">{f.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
