import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

const teamMembers = [
    {
        name: "Saish Sawant",
        role: "Team Leader",
        usn: "1SI24CS149",
        college: "SIT Tumkur",
        email: "saish.sawant@example.com",
        phone: "+91 98765 43210",
        bio: "Full-stack developer and IoT enthusiast passionate about sustainable tech solutions."
    },
    {
        name: "Team Member 2",
        role: "Hardware Specialist",
        usn: "1SI24CSXXX",
        college: "SIT Tumkur",
        email: "member2@example.com",
        phone: "+91 98765 43211",
        bio: "Expert in embedded systems, ESP32 integration, and sensor calibration."
    },
    {
        name: "Team Member 3",
        role: "Frontend Developer",
        usn: "1SI24CSYYY",
        college: "SIT Tumkur",
        email: "member3@example.com",
        phone: "+91 98765 43212",
        bio: "UI/UX designer focusing on accessible and futuristic web interfaces."
    },
    {
        name: "Team Member 4",
        role: "Backend Engineer",
        usn: "1SI24CSZZZ",
        college: "SIT Tumkur",
        email: "member4@example.com",
        phone: "+91 98765 43213",
        bio: "Cloud architect managing database scalability and reward algorithms."
    }
];

const Card = ({ member, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -10 }}
            className="relative group p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-teal-500/50 hover:bg-white/10 transition-all duration-300"
        >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/10 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-tr from-teal-400 to-violet-500 p-[2px]">
                    <div className="w-full h-full rounded-full bg-dark overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                </div>

                <h3 className="text-xl font-bold font-display text-white">{member.name}</h3>
                <p className="text-teal-400 text-sm font-medium mb-2">{member.role}</p>
                <p className="text-gray-400 text-xs mb-4">{member.usn} | {member.college}</p>

                <div className="flex justify-center gap-3 mb-4">
                    <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>
                    <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors"><Linkedin className="w-4 h-4" /></a>
                    <a href={`mailto:${member.email}`} className="text-gray-400 hover:text-teal-400 transition-colors"><Mail className="w-4 h-4" /></a>
                </div>

                <div className="pt-4 border-t border-white/10 text-xs text-gray-500 text-left">
                    <p className="line-clamp-2 hover:line-clamp-none transition-all">{member.bio}</p>
                    <div className="mt-2 flex items-center gap-1 text-gray-400">
                        <Phone className="w-3 h-3" /> {member.phone}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default function TeamGrid() {
    return (
        <section id="team" className="py-20 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold font-display mb-4"
                    >
                        Meet the <span className="text-teal-400">Innovators</span>
                    </motion.h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        The minds behind HygiaTech, committed to sustainable hygiene solutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teamMembers.map((member, i) => (
                        <Card key={i} member={member} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
