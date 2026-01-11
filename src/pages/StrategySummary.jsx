import React from 'react';
import { Card } from '../components/ui/Card';
import { PageTransition } from '../components/ui/PageTransition';
import { usePlatform } from '../context/PlatformContext';
import { CheckCircle, Calendar, Clock, BarChart4, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StrategySummary() {
    const { currentData, colors } = usePlatform();

    // Dynamically generate strategy points
    const strategies = [
        {
            icon: <BarChart4 className="w-5 h-5 text-blue-400" />,
            title: "Content Mix",
            desc: `Prioritize ${currentData.brain.format}s (60%) vs Static Posts (40%) to maximize algorithmic favorability on ${currentData.label}.`
        },
        {
            icon: <Clock className="w-5 h-5 text-purple-400" />,
            title: "Posting Schedule",
            desc: `Your prime window is ${currentData.postingTimes.reduce((prev, current) => (prev.reach > current.reach) ? prev : current).label}. Aim for 3-4 posts/week.`
        },
        {
            icon: <TrendingUp className="w-5 h-5 text-green-400" />,
            title: "Growth Lever",
            desc: `Focus on ${currentData.viralFactors[0].label} to increase top-of-funnel reach by ~15%.`
        }
    ];

    return (
        <PageTransition>
            <header className="mb-8">
                <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                    Weekly Strategy <CheckCircle className="text-green-500 w-6 h-6" />
                </h1>
                <p className="text-gray-400">Your actionable roadmap for <span className="text-white font-bold">{currentData.label}</span> dominance.</p>
            </header>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentData.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
                >
                    {strategies.map((item, index) => (
                        <Card key={index} delay={index * 0.1} className="hover:border-primary/50 transition-colors">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                                    {item.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </motion.div>
            </AnimatePresence>

            <Card className={`text-center bg-gradient-to-r ${colors} bg-opacity-10 border-none relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/60" />
                <div className="relative z-10 py-4">
                    <h2 className="text-2xl font-bold text-white mb-2">Projected Growth</h2>
                    <p className="text-gray-300 mb-6">Implementing this strategy could yield:</p>

                    <div className="flex justify-center gap-8 md:gap-16">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white">+12%</div>
                            <div className="text-xs text-gray-400 uppercase tracking-wider mt-1">Followers</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white">+24%</div>
                            <div className="text-xs text-gray-400 uppercase tracking-wider mt-1">Engagement</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white">+8.5%</div>
                            <div className="text-xs text-gray-400 uppercase tracking-wider mt-1">Sales/Conv.</div>
                        </div>
                    </div>
                </div>
            </Card>
        </PageTransition>
    );
}
