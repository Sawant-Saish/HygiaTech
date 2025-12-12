import React from 'react';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="relative mt-20 border-t border-white/5 bg-black/20 backdrop-blur-lg">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-bold font-display mb-4">
                            Hygia<span className="text-teal-400">Tech</span>
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Revolutionizing sanitary disposal with smart sensors, real-time monitoring, and sustainable rewards.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold mb-4 text-white">Project</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-teal-400 transition-colors">Documentation</a></li>
                            <li><a href="#" className="hover:text-teal-400 transition-colors">API Reference</a></li>
                            <li><a href="#" className="hover:text-teal-400 transition-colors">Hardware Specs</a></li>
                            <li><a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold mb-4 text-white">Connect</h4>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-teal-400 transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-blue-400 transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-violet-400 transition-colors">
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* CTA */}
                    <div>
                        <h4 className="font-bold mb-4 text-white">Research</h4>
                        <a href="#" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-300 hover:bg-teal-500/20 transition-all group">
                            <FileText className="w-4 h-4" />
                            <span>Download PDF</span>
                        </a>
                        <p className="mt-4 text-xs text-gray-500">
                            * Simulated data for demonstration purposes only.
                        </p>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-gray-500">
                    © {new Date().getFullYear()} HygiaTech Team. All rights reserved. Built with Antigravity.
                </div>
            </div>
        </footer>
    );
}
