import React from 'react';
import { Card } from '../components/ui/Card';
import { PageTransition } from '../components/ui/PageTransition';
import { useAuth } from '../context/AuthContext';
import { usePlatform } from '../context/PlatformContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Activity, BarChart3, Users, Instagram, Facebook, Youtube, MousePointerClick } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { VapourTextEffect } from '../components/ui/VapourTextEffect';

const PlatformIcon = ({ name, className }) => {
    if (name === 'Instagram') return <Instagram className={className} />;
    if (name === 'Facebook') return <Facebook className={className} />;
    if (name === 'Youtube') return <Youtube className={className} />;
    return <Activity className={className} />;
};

export default function Dashboard() {
    const { user } = useAuth();
    const { platform, setPlatform, currentData } = usePlatform();

    return (
        <PageTransition>
            <div className="mb-8">
                {/* Hero Animation */}
                <VapourTextEffect className="rounded-2xl border border-white/10 mb-6 shadow-2xl" />

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold">
                            {user?.role === 'Business' ? 'Business Intelligence' : 'Creator Dashboard'}
                        </h2>
                        <p className="text-gray-400 text-sm">
                            Cross-platform analysis for <span className="text-primary font-bold">{user?.name}</span>.
                        </p>
                    </div>

                    {/* Platform Selector */}
                    <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                        {['instagram', 'facebook', 'youtube'].map((p) => (
                            <button
                                key={p}
                                onClick={() => setPlatform(p)}
                                className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all ${platform === p
                                    ? `bg-gradient-to-r ${currentData.color} text-white shadow-lg`
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <PlatformIcon name={p.charAt(0).toUpperCase() + p.slice(1)} className="w-4 h-4" />
                                <span className="capitalize hidden sm:inline">{p}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={platform}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    {/* KPI Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {currentData.kpi.map((kpi, index) => (
                            <Card key={index} delay={index * 0.1} className="relative overflow-hidden group">
                                <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity bg-gradient-to-br ${currentData.color} rounded-bl-2xl rounded-tr-xl`}>
                                    <PlatformIcon name={currentData.label} className="w-6 h-6 text-white" />
                                </div>

                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-2 bg-white/5 rounded-lg">
                                        {index === 0 && <Users className="text-blue-400" />}
                                        {index === 1 && <Activity className="text-green-400" />}
                                        {index === 2 && <MousePointerClick className="text-purple-400" />}
                                        {index === 3 && <TrendingUp className="text-pink-400" />}
                                    </div>
                                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${kpi.trend === 'up' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                                        }`}>
                                        {kpi.change}
                                    </span>
                                </div>
                                <h3 className="text-gray-400 text-sm font-medium">{kpi.label}</h3>
                                <p className="text-2xl font-bold mt-1">{kpi.value}</p>
                            </Card>
                        ))}
                    </div>

                    {/* Main Chart Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <Card className="lg:col-span-2 min-h-[400px]" delay={0.4}>
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h2 className="text-xl font-bold capitalize">{platform} Engagement</h2>
                                    <p className="text-sm text-gray-400">Daily interaction metrics for the last 7 days</p>
                                </div>
                                <div className={`bg-gradient-to-r ${currentData.color} text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-lg shadow-purple-500/20`}>
                                    <TrendingUp className="w-3 h-3" />
                                    Dynamic Data
                                </div>
                            </div>

                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={currentData.engagementTrend}>
                                        <defs>
                                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#fff" stopOpacity={0.1} />
                                                <stop offset="95%" stopColor="#fff" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                        <XAxis
                                            dataKey="name"
                                            stroke="#6b7280"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fontSize: 12 }}
                                            dy={10}
                                        />
                                        <YAxis
                                            stroke="#6b7280"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fontSize: 12 }}
                                            tickFormatter={(value) => `${value / 1000}k`}
                                        />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#121214', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                            itemStyle={{ color: '#fff' }}
                                            cursor={{ stroke: 'rgba(255,255,255,0.1)' }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="value"
                                            stroke="#fff"
                                            strokeWidth={2}
                                            fillOpacity={1}
                                            fill="url(#colorValue)"
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>

                        {/* Recent Activity / Platform Insight */}
                        <div className="space-y-6">
                            <Card delay={0.5} className={`bg-gradient-to-br ${currentData.color} border-none relative overflow-hidden bg-opacity-10`}>
                                <div className="absolute inset-0 bg-black/40" />
                                <div className="relative z-10">
                                    <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                                        <PlatformIcon name={currentData.label} className="w-5 h-5" />
                                        AI Insight
                                    </h3>
                                    <p className="text-gray-100/90 text-sm mb-4 leading-relaxed">
                                        "{currentData.insight}"
                                    </p>
                                    <button className="text-xs bg-white text-black px-3 py-2 rounded-lg font-bold hover:bg-white/90 transition-colors">
                                        View Strategy
                                    </button>
                                </div>
                            </Card>

                            <Card delay={0.6}>
                                <h3 className="text-lg font-bold mb-4">Platform Updates</h3>
                                <div className="space-y-4">
                                    {[
                                        { text: `Engagement spike detected on ${currentData.label}`, time: '2m ago', color: 'text-green-400' },
                                        { text: 'New optimal posting time calculated', time: '15m ago', color: 'text-blue-400' },
                                        { text: 'Audience retention analysis complete', time: '1h ago', color: 'text-purple-400' }
                                    ].map((update, i) => (
                                        <div key={i} className="flex items-center gap-3 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                                <Activity className={`w-4 h-4 ${update.color}`} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-200">{update.text}</p>
                                                <p className="text-xs text-gray-500">{update.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </PageTransition>
    );
}
