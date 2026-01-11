import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { PageTransition } from '../components/ui/PageTransition';
import { usePlatform } from '../context/PlatformContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Clock, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PostingSimulator() {
    const { currentData, colors } = usePlatform();
    const [selectedTime, setSelectedTime] = useState(null);

    // Reset selection when platform changes, default to middle option (usually afternoon)
    useEffect(() => {
        if (currentData.postingTimes && currentData.postingTimes.length > 0) {
            setSelectedTime(currentData.postingTimes[1].label);
        }
    }, [currentData]);

    if (!selectedTime) return null; // Avoid render before effect

    // Find custom color based on platform
    const activeColor = currentData.label === 'Instagram' ? '#ec4899' : currentData.label === 'Facebook' ? '#3b82f6' : '#ef4444';

    return (
        <PageTransition>
            <header className="mb-8">
                <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                    Smart Posting Time Simulator <Clock className="w-6 h-6" style={{ color: activeColor }} />
                </h1>
                <p className="text-gray-400">Predict the perfect moment to drop your content on <span className="text-white font-bold">{currentData.label}</span>.</p>
            </header>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentData.label}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                    {/* Controls */}
                    <Card className="h-fit">
                        <h3 className="font-bold mb-4">Simulation Controls</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">When do you want to post?</label>
                                <div className="space-y-2">
                                    {currentData.postingTimes.map((option) => (
                                        <div
                                            key={option.label}
                                            onClick={() => setSelectedTime(option.label)}
                                            className={`p-3 rounded-lg border cursor-pointer flex items-center justify-between transition-all ${selectedTime === option.label
                                                ? `bg-white/10 border-white/20 text-white shadow-lg`
                                                : 'bg-white/5 border-transparent text-gray-400 hover:bg-white/10'
                                                }`}
                                            style={selectedTime === option.label ? { borderColor: activeColor } : {}}
                                        >
                                            <span className="text-sm font-medium">{option.label}</span>
                                            {selectedTime === option.label && <motion.div layoutId="check" className="w-2 h-2 rounded-full" style={{ backgroundColor: activeColor }} />}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-white/10">
                                <p className="text-xs text-gray-500 mb-2">Estimated Audience Online</p>
                                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                                    <motion.div
                                        className="h-full"
                                        style={{ backgroundColor: activeColor }}
                                        initial={{ width: 0 }}
                                        animate={{ width: selectedTime.includes('Evening') || selectedTime.includes('Night') ? '85%' : selectedTime.includes('Morning') ? '45%' : '60%' }}
                                        transition={{ duration: 1, ease: 'easeOut' }}
                                    />
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Visualization */}
                    <Card className="lg:col-span-2" delay={0.2}>
                        <div className="mb-6">
                            <h2 className="text-xl font-bold">Projected Reach Analysis</h2>
                            <p className="text-sm text-gray-400">Reach potential based on {currentData.label} follower activity.</p>
                        </div>

                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={currentData.postingTimes} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="time" axisLine={false} tickLine={false} stroke="#9ca3af" />
                                    <YAxis axisLine={false} tickLine={false} stroke="#9ca3af" />
                                    <Tooltip
                                        cursor={{ fill: 'white', opacity: 0.05 }}
                                        contentStyle={{ backgroundColor: '#121214', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Bar
                                        dataKey="reach"
                                        radius={[8, 8, 0, 0]}
                                        onClick={(data) => setSelectedTime(data.label)}
                                        className="cursor-pointer"
                                    >
                                        {currentData.postingTimes.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.label === selectedTime ? activeColor : '#ffffff20'}
                                                className="transition-all duration-300 hover:opacity-80 cursor-pointer"
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedTime}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl flex items-start gap-3"
                            >
                                <div className="p-2 bg-white/10 rounded-full" style={{ color: activeColor }}>
                                    <ArrowUp className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-bold text-white">Prediction</p>
                                    <p className="text-sm text-gray-400">
                                        Posting at <span className="text-white font-bold">{selectedTime}</span> on {currentData.label} could reach ~{(currentData.postingTimes.find(t => t.label === selectedTime)?.reach || 0).toLocaleString()} users.
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </Card>
                </motion.div>
            </AnimatePresence>
        </PageTransition>
    );
}
