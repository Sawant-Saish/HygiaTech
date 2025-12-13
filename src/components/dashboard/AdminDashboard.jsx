import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { MapPin, Users, Trash2, TrendingUp, AlertTriangle, Truck } from 'lucide-react';

export default function AdminDashboard() {
    const [societyData, setSocietyData] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    // Poll for updates every 5 seconds or after action
    const fetchData = async () => {
        try {
            // Fallback to localhost:5000 if not defined
            const res = await fetch('/api/localities');
            if (!res.ok) throw new Error("API Connection Failed");

            const data = await res.json();

            // Fetch Users
            const userRes = await fetch('/api/users');
            if (userRes.ok) {
                const userJson = await userRes.json();
                setUsers(userJson);
            }

            // Map DB keys to UI expected keys (visual transformation)
            const mapped = data.map(d => ({
                ...d,
                _id: d._id,
                status: d.currentFill > 90 ? 'Critical' : d.currentFill > 70 ? 'Warning' : 'Optimal',
                disposal: Math.round(d.currentFill * 5) // Mock logic for chart visualization
            }));
            setSocietyData(mapped);
            setLoading(false);
        } catch (err) {
            console.error("Backend Error:", err);
            // Don't break UI on error, just log it. (Ideally show error state)
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 2000); // 2s polling
        return () => clearInterval(interval);
    }, []);

    const handleCollect = async (id) => {
        try {
            const res = await fetch(`/api/collect/${id}`, { method: 'POST' });
            const json = await res.json();

            if (json.success) {
                // Optimistic update or just wait for poll
                alert(`✅ Waste Collected!\n\nPoints Generated: ${json.pointsAdded}\nNew Total: ${json.newTotal}`);
                fetchData();
            } else {
                alert("❌ " + json.message);
            }
        } catch (err) {
            alert("Network Error during collection");
        }
    };

    // Helper to calculate total users/points for Stats cards
    const totalPoints = societyData.reduce((acc, curr) => acc + curr.totalPoints, 0);
    const totalBins = societyData.reduce((acc, curr) => acc + curr.activeBins, 0);

    return (
        <section className="py-24 px-6 min-h-screen bg-[#0a0b10] text-white">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <span className="text-violet-500 font-mono tracking-widest text-sm uppercase">Administrator View</span>
                        <h1 className="text-4xl md:text-5xl font-bold mt-2">Society <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-500">Overview</span></h1>
                    </div>
                    <div className="text-right">
                        <p className="text-gray-400 text-sm">Total Active Bins</p>
                        <p className="text-3xl font-bold font-display">{totalBins}</p>
                    </div>
                </div>

                {/* Global Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: 'Avg Fill Level', value: '42%', icon: Trash2, color: 'text-violet-400', bg: 'bg-violet-500/10' },
                        { label: 'Total Carbon Points', value: totalPoints.toLocaleString(), icon: TrendingUp, color: 'text-teal-400', bg: 'bg-teal-500/10' },
                        { label: 'Monitored Areas', value: societyData.length, icon: MapPin, color: 'text-blue-400', bg: 'bg-blue-500/10' },
                        { label: 'Critical Alerts', value: societyData.filter(s => s.status === 'Critical').length, icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-6 rounded-2xl bg-white/5 border border-white/10"
                        >
                            <div className={`w-12 h-12 rounded-lg ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                            <p className="text-gray-400 text-sm">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Chart */}
                    <div className="col-span-2 p-8 rounded-3xl bg-white/5 border border-white/10">
                        <h3 className="text-xl font-bold mb-8">Disposal Activity by Society</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={societyData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                    <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1A1B24', borderColor: '#333', borderRadius: '8px' }}
                                        itemStyle={{ color: '#fff' }}
                                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    />
                                    <Bar dataKey="disposal" fill="#8A2EFF" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Users List (New) */}
                    <div className="col-span-1 lg:col-span-3 p-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Users className="w-5 h-5 text-teal-400" />
                            Registered Residents
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-gray-400 border-b border-gray-700 text-sm uppercase tracking-wider">
                                        <th className="p-4 rounded-tl-xl bg-black/20">Name</th>
                                        <th className="p-4 bg-black/20">Bin ID</th>
                                        <th className="p-4 bg-black/20">Locality</th>
                                        <th className="p-4 rounded-tr-xl bg-black/20 text-right">Carbon Pts</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {users.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="p-8 text-center text-gray-500">No users registered yet.</td>
                                        </tr>
                                    ) : (
                                        users.map((u, i) => (
                                            <tr key={u._id} className="border-b border-gray-800 hover:bg-white/5 transition-colors">
                                                <td className="p-4 font-medium">{u.name}</td>
                                                <td className="p-4 font-mono text-xs text-violet-300">{u.binId}</td>
                                                <td className="p-4 text-gray-400">{u.locality}</td>
                                                <td className="p-4 text-right font-bold text-teal-400">{u.carbonPoints}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* List */}
                    <div className="col-span-1 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Breakdown moved here or kept as separate check? 
                            Keeping original "List" but full width for better visibility based on request "in locality show bin no and name"
                        */}
                        <div className="col-span-2 p-8 rounded-3xl bg-white/5 border border-white/10 overflow-y-auto max-h-[500px]">
                            <h3 className="text-xl font-bold mb-6 flex justify-between items-center">
                                Live Status
                                <button onClick={fetchData} className="text-xs text-teal-400 hover:underline">Refresh</button>
                            </h3>
                            <div className="space-y-4">
                                {societyData.map((s, i) => (
                                    <div key={i} className="p-4 rounded-xl bg-black/20 hover:bg-white/5 transition-colors border border-transparent hover:border-white/10 group">
                                        <div className="flex items-center justify-between mb-2">
                                            <div>
                                                <h4 className="font-bold text-white">{s.name}</h4>
                                                <p className="text-xs text-gray-500">{s.activeBins} Active Bins</p>
                                            </div>
                                            <div className="text-right">
                                                <div className="flex items-end flex-col">
                                                    <span className={`text-xs font-bold px-2 py-1 rounded-full mb-1 ${s.status === 'Optimal' ? 'bg-green-500/20 text-green-400' :
                                                        s.status === 'Warning' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                                                        }`}>
                                                        {s.status}
                                                    </span>
                                                    <span className="text-xs text-gray-400">{s.totalPoints.toLocaleString()} Pts</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Fill Bar */}
                                        <div className="w-full bg-gray-800 rounded-full h-2 mb-3">
                                            <div
                                                className={`h-2 rounded-full transition-all duration-1000 ${s.currentFill > 80 ? 'bg-red-500' : 'bg-teal-500'}`}
                                                style={{ width: `${s.currentFill}%` }}
                                            ></div>
                                        </div>

                                        <div className="flex justify-between items-center">
                                            <span className="text-xs text-gray-500">Fill: {Math.round(s.currentFill)}%</span>
                                            <button
                                                onClick={() => handleCollect(s._id)}
                                                className="px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold flex items-center gap-1 opacity-100 transition-opacity"
                                                title="Collect Waste & Convert to Points"
                                            >
                                                <Truck className="w-3 h-3" /> Collect
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {societyData.length === 0 && !loading && (
                                    <div className="py-8 text-center text-gray-500">
                                        <p>Connecting to Backend...</p>
                                        <p className="text-xs mt-2 opacity-50">(Is MongoDB running?)</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
