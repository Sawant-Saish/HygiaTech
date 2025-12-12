import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Building, GraduationCap, Plane, Stethoscope, Users, MapPin, Home, Briefcase } from 'lucide-react';

const cases = [
    { icon: Building, title: "Shopping Malls", desc: "High-traffic restrooms with automated alerts for janitors." },
    { icon: Briefcase, title: "Corporate Offices", desc: "Sustainable hygiene solutions for modern workplaces." },
    { icon: GraduationCap, title: "Universities", desc: "Campus-wide deployment with student reward integration." },
    { icon: Stethoscope, title: "Hospitals", desc: "Touchless disposal preventing cross-contamination." },
    { icon: Plane, title: "Airports", desc: "Efficient waste management for busy transit hubs." },
    { icon: MapPin, title: "Smart Cities", desc: "IoT-enabled public sanitation infrastructure." },
    { icon: Home, title: "Hostels", desc: "Hygienic living spaces for student accommodation." },
    { icon: Users, title: "Event Venues", desc: "Scalable solutions for stadiums and concert halls." },
];

export default function UseCases() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: containerRef });
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

    return (
        <section id="use-cases" className="py-20 px-6 overflow-hidden bg-white/5">
            <div className="max-w-7xl mx-auto mb-12">
                <h2 className="text-3xl md:text-5xl font-bold font-display">
                    Versatile <span className="text-teal-400">Applications</span>
                </h2>
            </div>

            <div ref={containerRef} className="h-[400px] flex items-center">
                <motion.div style={{ x }} className="flex gap-8 pl-6">
                    {cases.map((c, i) => (
                        <div
                            key={i}
                            className="flex-shrink-0 w-80 p-8 rounded-3xl bg-dark border border-white/10 hover:border-violet-500/50 transition-colors group"
                        >
                            <div className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-tr from-teal-500/10 to-violet-500/10 flex items-center justify-center text-teal-400">
                                <c.icon className="w-8 h-8 group-hover:scale-110 transition-transform" />
                            </div>
                            <h3 className="text-2xl font-bold font-display mb-2">{c.title}</h3>
                            <p className="text-gray-400">{c.desc}</p>
                            <button className="mt-6 text-sm font-bold text-violet-400 hover:text-white transition-colors">
                                Learn More →
                            </button>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
