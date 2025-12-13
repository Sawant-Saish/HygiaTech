import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Lock, ArrowRight } from 'lucide-react';

export default function DustbinLogin({ isOpen, onClose, onLogin, isLocked }) {
    const [step, setStep] = useState('lid'); // lid, role, form, success
    const [role, setRole] = useState(null); // 'user' | 'admin'
    const [formData, setFormData] = useState({ name: '', locality: '', secret: '' });
    const [generatedId, setGeneratedId] = useState('');

    const handleLidClick = () => {
        setStep('role');
    };

    const handleRoleSelect = (selectedRole) => {
        setRole(selectedRole);
        setStep('form');
    };

    const generateBinId = (locality) => {
        const code = locality.substring(0, 3).toUpperCase();
        const num = Math.floor(Math.random() * 900) + 100;
        return `BIN-${code}-${num}`;
    };

    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isRegistering, setIsRegistering] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const payload = {
                name: formData.name,
                locality: formData.locality,
                role: role,
                secretCode: role === 'admin' ? formData.secret : undefined
            };

            const endpoint = isRegistering ? 'http://localhost:5000/api/register' : 'http://localhost:5000/api/login';

            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Login failed');
            }

            // Success
            setStep('success');
            if (role === 'user') {
                setGeneratedId(data.binId); // Use ID from server
            }

            setTimeout(() => {
                onLogin(role, data);
                setStep('lid');
                setFormData({ name: '', locality: '', secret: '' });
                setRole(null);
                setIsLoading(false);
            }, 2000);

        } catch (err) {
            console.error("Login Error:", err);
            setError(err.message);
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md">
            <div className="relative w-full max-w-md p-8">
                {!isLocked && (
                    <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white z-50">
                        <X />
                    </button>
                )}

                <AnimatePresence mode="wait">
                    {step === 'lid' && (
                        <motion.div
                            key="lid"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 1.1, opacity: 0 }}
                            className="flex flex-col items-center cursor-pointer group"
                            onClick={handleLidClick}
                        >
                            <div className="relative w-48 h-64">
                                <motion.div
                                    className="absolute bottom-0 w-48 h-56 bg-gradient-to-br from-gray-200 to-gray-400 rounded-b-3xl shadow-2xl"
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <div className="absolute inset-x-4 top-4 bottom-4 border-2 border-white/20 rounded-b-2xl border-t-0"></div>
                                </motion.div>

                                <motion.div
                                    className="absolute top-0 w-52 -left-2 h-12 bg-teal-500 rounded-full shadow-lg z-10 origin-bottom"
                                    animate={{ rotateX: 0 }}
                                    whileHover={{ rotateX: -20, translateY: -10 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-1 bg-white/30 rounded-full"></div>
                                </motion.div>

                                <motion.div
                                    className="absolute -top-12 left-1/2 -translate-x-1/2 text-teal-400 font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ repeat: Infinity }}
                                >
                                    Tap Lid to Login
                                </motion.div>
                            </div>
                        </motion.div>
                    )}

                    {step === 'role' && (
                        <motion.div
                            key="role"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            className="bg-dark border border-white/10 rounded-2xl p-8 shadow-2xl text-center"
                        >
                            <h3 className="text-2xl font-bold font-display text-white mb-8">Select Identity</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <button onClick={() => handleRoleSelect('user')} className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-teal-500/50 hover:bg-teal-500/10 transition-all group">
                                    <div className="w-12 h-12 rounded-full bg-teal-500/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                        <User className="w-6 h-6 text-teal-400" />
                                    </div>
                                    <span className="font-bold text-white">Resident</span>
                                </button>
                                <button onClick={() => handleRoleSelect('admin')} className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/50 hover:bg-violet-500/10 transition-all group">
                                    <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                        <Lock className="w-6 h-6 text-violet-400" />
                                    </div>
                                    <span className="font-bold text-white">Admin</span>
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 'form' && (
                        <motion.div
                            key="form"
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -50, opacity: 0 }}
                            className="bg-dark border border-white/10 rounded-2xl p-8 shadow-2xl"
                        >
                            <h3 className="text-2xl font-bold font-display text-white mb-2 text-center">
                                {role === 'admin' ? 'Admin Access' : (isRegistering ? 'New Resident Registration' : 'Resident Login')}
                            </h3>
                            <p className="text-gray-400 text-sm text-center mb-6">
                                {role === 'admin' ? 'Enter verification code' : (isRegistering ? 'Create your Bin ID to stat' : 'Enter details to access bin')}
                            </p>

                            {error && (
                                <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                {role === 'user' ? (
                                    <>
                                        <div className="space-y-2">
                                            <input
                                                type="text"
                                                placeholder="Your Name"
                                                className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-teal-500 transition-colors"
                                                required
                                                value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            />
                                            <input
                                                type="text"
                                                placeholder="Locality / Society Name"
                                                className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-teal-500 transition-colors"
                                                required
                                                value={formData.locality}
                                                onChange={e => setFormData({ ...formData, locality: e.target.value })}
                                            />
                                        </div>
                                    </>
                                ) : (
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                                        <input
                                            type="password"
                                            placeholder="Secret Code (admin123)"
                                            className="w-full bg-white/5 border border-white/10 rounded-lg py-3 pl-10 text-white focus:outline-none focus:border-violet-500 transition-colors"
                                            required
                                            value={formData.secret}
                                            onChange={e => setFormData({ ...formData, secret: e.target.value })}
                                        />
                                    </div>
                                )}

                                <button type="submit" disabled={isLoading} className={`w-full py-3 rounded-lg text-white font-bold flex items-center justify-center gap-2 transition-colors ${role === 'admin' ? 'bg-violet-600 hover:bg-violet-500' : 'bg-teal-500 hover:bg-teal-400'} ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}>
                                    {isLoading ? (
                                        <span>Processing...</span>
                                    ) : (
                                        <>
                                            <span>{role === 'admin' ? 'Verify & Login' : (isRegistering ? 'Register & Generate ID' : 'Login')}</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </>
                                    )}
                                </button>

                                {role === 'user' && (
                                    <button
                                        type="button"
                                        onClick={() => { setIsRegistering(!isRegistering); setError(''); }}
                                        className="w-full text-xs text-teal-400 hover:text-teal-300 underline mt-2"
                                    >
                                        {isRegistering ? "Already have an account? Login" : "Don't have a Bin ID? Register"}
                                    </button>
                                )}
                            </form>
                            <button onClick={() => setStep('role')} className="w-full mt-4 text-sm text-gray-500 hover:text-white">
                                ← Back to Role Selection
                            </button>
                        </motion.div>
                    )}

                    {step === 'success' && (
                        <motion.div
                            key="success"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex flex-col items-center text-center"
                        >
                            {role === 'user' ? (
                                <>
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        type="spring"
                                        className="w-20 h-20 bg-teal-500/20 rounded-full flex items-center justify-center border border-teal-500 mb-4"
                                    >
                                        <User className="w-10 h-10 text-teal-400" />
                                    </motion.div>
                                    <h3 className="text-xl font-bold text-white mb-1">Welcome, {formData.name}!</h3>
                                    <p className="text-gray-400 mb-4">Your Dustbin ID is Ready</p>
                                    <div className="bg-white/10 px-6 py-3 rounded-lg border border-teal-500/30 mb-2">
                                        <span className="font-mono text-2xl font-bold text-teal-400 tracking-wider">
                                            {generatedId || generateBinId(formData.locality)}
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-500">Redirecting to Dashboard...</p>
                                </>
                            ) : (
                                <>
                                    <div className="w-20 h-20 bg-violet-500/20 rounded-full flex items-center justify-center border border-violet-500 mb-4 animate-pulse">
                                        <Lock className="w-10 h-10 text-violet-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white">Admin Authenticated</h3>
                                    <p className="text-gray-400">Loading Global Dashboard...</p>
                                </>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
