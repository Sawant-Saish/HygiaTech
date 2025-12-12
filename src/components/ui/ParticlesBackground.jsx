import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Generate static random positions for CSS particles
const generateParticles = (count) => {
    return Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1,
        duration: Math.random() * 20 + 10,
        delay: Math.random() * 5
    }));
};

export default function ParticlesBackground() {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        setParticles(generateParticles(30));
    }, []);

    return (
        <div className="fixed inset-0 z-[-1] bg-dark overflow-hidden pointer-events-none">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-dark via-[#1a1b26] to-dark opacity-80"></div>

            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-teal-500/20"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: p.size,
                        height: p.size,
                    }}
                    animate={{
                        y: [0, -100, 0],
                        x: [0, 50, 0],
                        opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        ease: "linear",
                        delay: p.delay
                    }}
                />
            ))}
        </div>
    );
}
