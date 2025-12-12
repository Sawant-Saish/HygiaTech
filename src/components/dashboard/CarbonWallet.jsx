import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, ArrowUpRight, ArrowDownLeft, History, Wallet, Sparkles } from 'lucide-react';

const TransactionItem = ({ type, amount, date, desc }) => (
    <div className="flex items-center justify-between p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors rounded-lg">
        <div className="flex items-center gap-4">
            <div className={`p-2 rounded-full ${type === 'credit' ? 'bg-teal-500/20 text-teal-400' : 'bg-violet-500/20 text-violet-400'}`}>
                {type === 'credit' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
            </div>
            <div>
                <p className="text-sm font-bold text-white">{desc}</p>
                <p className="text-xs text-gray-500">{date}</p>
            </div>
        </div>
        <span className={`font-mono font-bold ${type === 'credit' ? 'text-teal-400' : 'text-white'}`}>
            {type === 'credit' ? '+' : '-'}{amount} CP
        </span>
    </div>
);

export default function CarbonWallet({ isOpen, onClose, balance = 125 }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-md">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-full max-w-4xl bg-[#111217] rounded-3xl border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row"
            >
                {/* Left Panel: Card & Balance */}
                <div className="w-full md:w-1/3 p-8 bg-gradient-to-br from-[#1A1B24] to-[#111217] border-r border-white/5 relative overflow-hidden">
                    {/* Decorative Blobs */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div>
                            <h2 className="text-2xl font-display font-bold text-white mb-8 flex items-center gap-2">
                                <Wallet className="w-6 h-6 text-teal-500" /> My Wallet
                            </h2>

                            {/* Glass Card */}
                            <div className="aspect-[1.58] w-full rounded-2xl bg-gradient-to-br from-teal-500/80 to-violet-600/80 p-6 shadow-lg relative overflow-hidden group">
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/20 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700"></div>

                                <div className="relative z-10 h-full flex flex-col justify-between">
                                    <div className="flex justify-between items-start">
                                        <Sparkles className="text-yellow-200 w-6 h-6 animate-pulse" />
                                        <span className="font-mono text-xs text-white/80 border border-white/30 px-2 py-1 rounded-full">PREMIUM MEMBER</span>
                                    </div>
                                    <div>
                                        <p className="text-white/80 text-sm mb-1">Total Balance</p>
                                        <h3 className="text-4xl font-bold text-white font-display tracking-wide">{balance} <span className="text-lg opacity-80">CP</span></h3>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8">
                            <button onClick={onClose} className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 transition-colors">
                                Close Wallet
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Transactions & Actions */}
                <div className="w-full md:w-2/3 p-8 bg-[#111217] flex flex-col h-full overflow-hidden">

                    {/* Tabs / Header */}
                    <div className="flex items-center gap-6 mb-8 border-b border-white/5 pb-4">
                        <button className="text-white font-bold border-b-2 border-teal-500 pb-4 -mb-[17px]">Redeem Store</button>
                        <button className="text-gray-500 hover:text-white transition-colors pb-4">History</button>
                        <button className="text-gray-500 hover:text-white transition-colors pb-4">Analytics</button>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10">
                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Available Vouchers</h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { img: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg', name: 'Amazon Pay', cost: 500, color: 'from-orange-400/20 to-orange-600/5', border: 'border-orange-500/30' },
                                { img: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Uber_Logo_Black.png', name: 'Uber Ride', cost: 250, color: 'from-gray-700/50 to-black', border: 'border-gray-600' },
                                { img: 'https://upload.wikimedia.org/wikipedia/en/thumb/1/12/Swiggy_logo.svg/1200px-Swiggy_logo.svg.png', name: 'Swiggy Food', cost: 300, color: 'from-orange-500/20 to-orange-600/5', border: 'border-orange-500/30' },
                                { img: '', name: 'Donate to NGO', cost: 100, color: 'from-green-500/20 to-teal-500/5', border: 'border-teal-500/30', icon: Sparkles },
                            ].map((item, i) => (
                                <div key={i} className={`p-4 rounded-xl bg-gradient-to-br ${item.color} border ${item.border} hover:scale-[1.02] transition-transform cursor-pointer group relative overflow-hidden`}>
                                    <div className="flex justify-between items-start mb-4">
                                        {item.img ? (
                                            <div className="w-10 h-10 bg-white rounded-full p-1 flex items-center justify-center">
                                                <img src={item.img} alt={item.name} className="w-full h-full object-contain opacity-80" />
                                            </div>
                                        ) : (
                                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white">
                                                <item.icon className="w-5 h-5" />
                                            </div>
                                        )}
                                        <span className={`px-2 py-1 rounded-md bg-black/40 backdrop-blur-sm text-xs font-bold ${balance >= item.cost ? 'text-teal-400' : 'text-gray-500'}`}>
                                            {item.cost} CP
                                        </span>
                                    </div>
                                    <h4 className="font-bold text-white mb-1">{item.name}</h4>
                                    <p className="text-xs text-gray-400">Get a ₹{item.cost / 10} voucher</p>

                                    <button disabled={balance < item.cost} className="mt-4 w-full py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold uppercase disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                                        {balance >= item.cost ? 'Claim Now' : 'Insufficent Pts'}
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/5">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold text-white">Recent Transactions</h3>
                            </div>
                            <div className="space-y-4">
                                <TransactionItem type="credit" amount={5} date="Today, 10:42 AM" desc="Disposal Reward" />
                                <TransactionItem type="credit" amount={5} date="Today, 09:15 AM" desc="Daily Login Bonus" />
                                <TransactionItem type="debit" amount={50} date="Yesterday" desc="Amazon Voucher" />
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div >
        </div >
    );
}
