import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { PageTransition } from '../components/ui/PageTransition';
import { usePlatform } from '../context/PlatformContext';
import { Zap, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ViralDetector() {
    const { currentData, colors } = usePlatform();
    const [checklist, setChecklist] = useState(currentData.viralFactors);

    // Update checklist when platform changes
    useEffect(() => {
        setChecklist(currentData.viralFactors);
    }, [currentData]);

    const toggleItem = (id) => {
        setChecklist(checklist.map(item =>
            item.id === id ? { ...item, status: item.status === 'checked' ? 'unchecked' : 'checked' } : item
        ));
    };

    const viralScore = Math.round((checklist.filter(i => i.status === 'checked').length / checklist.length) * 100);

    return (
        <PageTransition>
            <header className="mb-8">
                <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                    Viral Pattern Detector <Zap className="text-yellow-400 w-6 h-6 fill-yellow-400" />
                </h1>
                <p className="text-gray-400">Analyze your content against proven viral drivers for <span className="text-white font-bold">{currentData.label}</span>.</p>
            </header>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentData.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                    <Card className="lg:col-span-2">
                        <h3 className="text-xl font-bold mb-6">Viral Checklist</h3>
                        <div className="space-y-4">
                            {checklist.map((item) => (
                                <div
                                    key={item.id}
                                    onClick={() => toggleItem(item.id)}
                                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 cursor-pointer hover:bg-white/10 transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2 rounded-full ${item.status === 'checked' ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'
                                            }`}>
                                            {item.status === 'checked' ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                                        </div>
                                        <span className={`font-medium ${item.status === 'checked' ? 'text-white' : 'text-gray-400'}`}>
                                            {item.label}
                                        </span>
                                    </div>
                                    {item.status === 'checked' && (
                                        <span className="text-xs font-bold text-green-400 bg-green-500/10 px-2 py-1 rounded">MATCH</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </Card>

                    <div className="space-y-6">
                        <Card className={`text-center relative overflow-hidden bg-gradient-to-b ${colors} bg-opacity-10 border-none`}>
                            <div className="absolute inset-0 bg-black/60" />
                            <div className="relative z-10">
                                <h3 className="text-gray-300 font-medium mb-2">Viral Probability</h3>
                                <div className="text-6xl font-bold text-white mb-2">{viralScore}%</div>
                                <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden mb-4">
                                    <motion.div
                                        className="h-full bg-white"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${viralScore}%` }}
                                        transition={{ duration: 1 }}
                                    />
                                </div>
                                <p className="text-sm text-gray-300">
                                    {viralScore > 80 ? "This post has extremely high viral potential!" : "Optimize a few more factors to increase reach."}
                                </p>
                            </div>
                        </Card>

                        <Card>
                            <div className="flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="font-bold text-sm mb-1">Pro Tip</h4>
                                    <p className="text-xs text-gray-400 leading-relaxed">
                                        Algorithms on {currentData.label} are currently prioritizing {currentData.brain.format.toLowerCase()}s. Ensure your first 3 seconds are visually gripping.
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </motion.div>
            </AnimatePresence>
        </PageTransition>
    );
}
