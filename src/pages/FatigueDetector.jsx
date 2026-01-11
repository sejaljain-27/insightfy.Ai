import React from 'react';
import { Card } from '../components/ui/Card';
import { PageTransition } from '../components/ui/PageTransition';
import { usePlatform } from '../context/PlatformContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FatigueDetector() {
    const { currentData, colors } = usePlatform();
    const fatigue = currentData.fatigue;

    // Generate decline data dynamically based on fatigue level
    const declineData = Array.from({ length: 7 }, (_, i) => ({
        day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
        engagement: fatigue.status === 'Healthy' ? 80 + Math.random() * 20 : 100 - (i * fatigue.decline)
    }));

    return (
        <PageTransition>
            <header className="mb-8">
                <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                    Content Fatigue Detector <RefreshCw className="text-orange-400 w-6 h-6" />
                </h1>
                <p className="text-gray-400">Monitor audience saturation on <span className="font-bold text-white">{currentData.label}</span>.</p>
            </header>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentData.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    <Card className={`border-l-4 ${fatigue.status === 'Healthy' ? 'border-green-500' : 'border-red-500'}`}>
                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <h3 className="text-gray-400 font-medium mb-1">Status</h3>
                                <div className={`text-2xl font-bold flex items-center gap-2 ${fatigue.status === 'Healthy' ? 'text-green-400' : 'text-red-400'}`}>
                                    {fatigue.status === 'Healthy' ? <CheckCircle2 className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
                                    {fatigue.status}
                                </div>
                            </div>
                            <div className="text-right">
                                <h3 className="text-gray-400 font-medium mb-1">Est. Decline</h3>
                                <p className="text-2xl font-bold text-white">{fatigue.decline > 0 ? `-${fatigue.decline}%` : 'Stable'}</p>
                            </div>
                        </div>

                        <div className="p-4 bg-white/5 rounded-xl">
                            <h4 className="font-bold mb-2 text-sm text-gray-300">Analysis</h4>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {fatigue.message}. {fatigue.suggestion}
                            </p>
                        </div>
                    </Card>

                    <Card>
                        <h3 className="font-bold mb-4">Engagement Integrity</h3>
                        <div className="h-[200px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={declineData}>
                                    <defs>
                                        <linearGradient id="colorDecline" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={fatigue.status === 'Healthy' ? '#4ade80' : '#f87171'} stopOpacity={0.3} />
                                            <stop offset="95%" stopColor={fatigue.status === 'Healthy' ? '#4ade80' : '#f87171'} stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="day" axisLine={false} tickLine={false} stroke="#6b7280" tick={{ fontSize: 12 }} />
                                    <YAxis hide />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#121214', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="engagement"
                                        stroke={fatigue.status === 'Healthy' ? '#4ade80' : '#f87171'}
                                        strokeWidth={2}
                                        fill="url(#colorDecline)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </motion.div>
            </AnimatePresence>
        </PageTransition>
    );
}
