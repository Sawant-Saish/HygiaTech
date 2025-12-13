import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Wind, Activity, Coins, Wallet } from 'lucide-react';
import CarbonWallet from './CarbonWallet';

const generateInitialData = () => {
    const data = [];
    let odour = 20;
    let fill = 45;
    for (let i = 0; i < 20; i++) {
        odour = Math.max(0, Math.min(100, odour + (Math.random() * 6 - 3)));
        fill = Math.max(0, Math.min(100, fill + (Math.random() * 2 - 0.5)));
        data.push({ time: i, odour: Math.round(odour), fill: Math.round(fill) });
    }
    return data;
};

const StatCard = ({ icon: Icon, label, value, unit, color, onClick }) => (
    <motion.div
        whileHover={{ scale: 1.02 }}
        onClick={onClick}
        className={`p-6 rounded-2xl bg-dark border border-white/10 relative overflow-hidden ${onClick ? 'cursor-pointer hover:border-teal-500/50' : ''}`}
    >
        <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 ${color === 'teal' ? 'bg-teal-500' : 'bg-violet-500'}`} />
        <div className="flex items-center gap-4 mb-2">
            <div className={`p-2 rounded-lg ${color === 'teal' ? 'bg-teal-500/20 text-teal-400' : 'bg-violet-500/20 text-violet-400'}`}>
                <Icon className="w-5 h-5" />
            </div>
            <span className="text-gray-400 text-sm font-medium">{label}</span>
        </div>
        <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold font-display">{value}</span>
            <span className="text-xs text-gray-500">{unit}</span>
        </div>
    </motion.div>
);

export default function Dashboard({ user }) {
    const [data, setData] = useState(generateInitialData());
    const [padCount, setPadCount] = useState(23);
    const [points, setPoints] = useState(user?.carbonPoints || 0);
    const [lidOpen, setLidOpen] = useState(false);
    const [showWallet, setShowWallet] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setData(prev => {
                const last = prev[prev.length - 1];
                const newOdour = Math.max(0, Math.min(100, last.odour + (Math.random() * 6 - 3)));
                const newFill = Math.max(0, Math.min(100, last.fill + (Math.random() * 2 - 0.5)));
                const newData = [...prev.slice(1), {
                    time: last.time + 1,
                    odour: Math.round(newOdour),
                    fill: Math.round(newFill)
                }];
                return newData;
            });
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    const handleSimulateDisposal = async () => {
        setLidOpen(true);

        try {
            if (!user?._id) {
                // Mock behavior if no user (e.g. demo mode)
                setTimeout(() => {
                    setPadCount(p => p + 1);
                    setPoints(p => p + 5);
                    setLidOpen(false);
                }, 3000);
                return;
            }

            const res = await fetch('/api/dispose', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user._id })
            });
            const json = await res.json();

            setTimeout(() => {
                if (json.success) {
                    setPoints(json.newTotal);
                    setPadCount(p => p + 1);
                }
                setLidOpen(false);
            }, 3000); // Keep the 3s animation delay for effect

        } catch (err) {
            console.error("Disposal Error", err);
            setLidOpen(false);
        }
    };

    const currentStatus = data[data.length - 1];

    return (
        <section id="dashboard" className="py-20 px-6 bg-black/30 backdrop-blur-md relative">
            <CarbonWallet isOpen={showWallet} onClose={() => setShowWallet(false)} balance={points} />

            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold font-display mb-2">Live <span className="text-teal-400">Dashboard</span></h2>
                        <p className="text-gray-400 text-sm font-mono">BIN-ID: {user?.binId || '1SI-BLOCK-A-01'} • UPTIME: 14D 2H</p>
                    </div>
                </div>

                {/* Enhanced Disposal Zone */}
                <div className="mb-12 p-8 rounded-3xl bg-gradient-to-r from-[#1A1B24] to-[#111217] border border-white/10 relative overflow-hidden flex flex-col items-center justify-center text-center">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>

                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold text-white mb-6">Smart Disposal Interface</h3>

                        <div className="relative inline-block group">
                            <div className={`absolute inset-0 bg-teal-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity ${lidOpen ? 'animate-pulse' : ''}`}></div>
                            <button
                                onClick={handleSimulateDisposal}
                                disabled={lidOpen}
                                className={`
                                    relative w-64 h-64 rounded-full border-4 flex flex-col items-center justify-center transition-all
                                    ${lidOpen
                                        ? 'border-yellow-400 bg-yellow-500/10'
                                        : 'border-teal-500 bg-teal-500/10 hover:bg-teal-500/20 hover:scale-105'
                                    }
                                `}
                            >
                                <AnimatePresence mode="wait">
                                    {lidOpen ? (
                                        <motion.div
                                            key="processing"
                                            initial={{ scale: 0.5, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            className="text-center"
                                        >
                                            <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                            <span className="text-yellow-400 font-bold block">DISPOSING...</span>
                                            <span className="text-xs text-yellow-200">+5 CP Processing</span>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="idle"
                                            initial={{ scale: 0.5, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            className="text-center"
                                        >
                                            <Trash2 className="w-16 h-16 text-teal-400 mb-4 mx-auto" />
                                            <span className="text-white font-bold text-xl block">DISPOSE PAD</span>
                                            <span className="text-sm text-teal-300">Tap to Open Lid</span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </button>
                        </div>
                        <p className="mt-6 text-gray-400 text-sm max-w-md mx-auto">
                            Secure, touchless disposal powered by ultrasonic sensors.
                            Earn Carbon Points instantly for every verified disposal.
                        </p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <StatCard icon={Trash2} label="Pads Disposed" value={padCount} unit="units" color="teal" />
                    <StatCard icon={Activity} label="Fill Level" value={currentStatus.fill} unit="%" color="violet" />
                    <StatCard icon={Wind} label="Odour Index" value={currentStatus.odour} unit="AQI" color="teal" />
                    <StatCard
                        icon={Wallet}
                        label="My Wallet"
                        value={points}
                        unit="CP"
                        color="violet"
                        onClick={() => setShowWallet(true)}
                    />
                </div>

                {/* Main Chart */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="col-span-2 p-6 rounded-2xl bg-dark border border-white/10 h-[400px]">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <Activity className="w-4 h-4 text-teal-400" />
                            Real-time Telemetry
                        </h3>
                        <ResponsiveContainer width="100%" height="85%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorOdour" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8A2EFF" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#8A2EFF" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorFill" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00D1A0" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#00D1A0" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="time" hide />
                                <YAxis stroke="#444" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#111217', borderColor: '#333' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="odour" stroke="#8A2EFF" fillOpacity={1} fill="url(#colorOdour)" name="Odour" strokeWidth={2} />
                                <Area type="monotone" dataKey="fill" stroke="#00D1A0" fillOpacity={1} fill="url(#colorFill)" name="Fill %" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Alert / Log Panel */}
                    <div className="col-span-1 p-6 rounded-2xl bg-dark border border-white/10 h-[400px] overflow-y-auto">
                        <h3 className="text-lg font-bold mb-6">Activity Log</h3>
                        <div className="space-y-4">
                            {/* Simulated logs */}
                            <div className="flex gap-3 text-sm">
                                <span className="text-gray-500 font-mono text-xs">10:42:05</span>
                                <span className="text-teal-400">System check passed</span>
                            </div>
                            {lidOpen && (
                                <div className="flex gap-3 text-sm animate-pulse">
                                    <span className="text-gray-500 font-mono text-xs">Now</span>
                                    <span className="text-yellow-400">Processing Disposal...</span>
                                </div>
                            )}
                            {currentStatus.odour > 50 && (
                                <div className="flex gap-3 text-sm">
                                    <span className="text-gray-500 font-mono text-xs">Warning</span>
                                    <span className="text-red-400">High odour detected! Fan active.</span>
                                </div>
                            )}
                            <div className="flex gap-3 text-sm">
                                <span className="text-gray-500 font-mono text-xs">10:30:00</span>
                                <span className="text-gray-300">New disposal event recorded</span>
                            </div>
                            <div className="flex gap-3 text-sm">
                                <span className="text-gray-500 font-mono text-xs">09:15:22</span>
                                <span className="text-gray-300">Bin emptied by staff #42</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
