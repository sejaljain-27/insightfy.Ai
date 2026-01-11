import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PageTransition } from '../components/ui/PageTransition';
import { AnimatedText } from '../components/ui/AnimatedText';
import { usePlatform } from '../context/PlatformContext';
import { Sparkles, Video, Clock, Type, ThumbsUp, Hash } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContentBrain() {
    const { currentData, colors } = usePlatform();
    const recommendation = currentData.brain;

    const [isGenerating, setIsGenerating] = React.useState(false);
    const [isGenerated, setIsGenerated] = React.useState(false);

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            setIsGenerated(true);
            setTimeout(() => setIsGenerated(false), 3000);
        }, 2000);
    };

    return (
        <PageTransition>
            <header className="mb-8">
                <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                    AI Content Brain <Sparkles className="text-primary w-6 h-6 animate-pulse" />
                </h1>
                <p className="text-gray-400">Generative insights for <span className={`text-transparent bg-clip-text bg-gradient-to-r ${colors}`}>{currentData.label}</span>.</p>
            </header>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentData.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                >
                    {/* Main Recommendation Card */}
                    <Card className={`lg:col-span-1 border-primary/30 relative overflow-visible`}>
                        <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-20 bg-gradient-to-r ${colors}`} />

                        <div className="flex items-center gap-2 mb-6 text-primary">
                            <Sparkles className="w-5 h-5" />
                            <span className="font-bold tracking-wider text-sm uppercase">Next Best Post</span>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-gray-400 text-sm mb-1">Recommended Format</h3>
                                <div className="flex items-center gap-3 text-2xl font-bold">
                                    <div className={`p-2 rounded-lg bg-gradient-to-r ${colors} text-white`}>
                                        <Video className="w-6 h-6" />
                                    </div>
                                    {recommendation.format}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                    <Clock className="w-5 h-5 text-blue-400 mb-2" />
                                    <h4 className="text-gray-400 text-xs uppercase font-bold mb-1">Duration</h4>
                                    <p className="font-medium text-lg">{recommendation.duration}</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                    <Type className="w-5 h-5 text-purple-400 mb-2" />
                                    <h4 className="text-gray-400 text-xs uppercase font-bold mb-1">Caption Style</h4>
                                    <p className="font-medium text-lg">{recommendation.captionStyle}</p>
                                </div>
                            </div>

                            <div className={`bg-gradient-to-r ${colors} bg-opacity-10 p-4 rounded-xl border-l-4 border-white`}>
                                <h4 className="font-bold text-sm mb-2 text-white">Why this works?</h4>
                                <div className="text-sm text-gray-100 leading-relaxed">
                                    <AnimatedText text={recommendation.reason} delay={0.5} />
                                </div>
                            </div>

                            <Button
                                onClick={handleGenerate}
                                disabled={isGenerating}
                                className={`w-full py-4 text-lg group relative overflow-hidden bg-gradient-to-r ${colors}`}
                            >
                                {isGenerating ? (
                                    <span className="flex items-center gap-2 text-white">
                                        <Sparkles className="w-5 h-5 animate-spin" /> Generating...
                                    </span>
                                ) : isGenerated ? (
                                    <span className="flex items-center gap-2 text-white font-bold">
                                        Generated Successfully!
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-2 text-white">
                                        <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                        Generate Script & Assets
                                    </span>
                                )}
                            </Button>

                            <AnimatePresence>
                                {isGenerated && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="mt-4 p-4 bg-white/5 rounded-xl border border-white/10 overflow-hidden"
                                    >
                                        <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Generated {currentData.label} Script</h4>
                                        <p className="text-sm text-gray-300 font-mono">
                                            "[Hook]: Stop scrolling if you want to grow on {currentData.label}. 🛑
                                            Here is the secret strategy used by top creators..."
                                        </p>
                                        <div className="mt-3 flex gap-2">
                                            <button className="text-xs bg-white text-black px-2 py-1 rounded font-bold hover:bg-gray-200 transition-colors">
                                                Copy Script
                                            </button>
                                            <button className="text-xs bg-white/10 text-white px-2 py-1 rounded hover:bg-white/20 transition-colors">
                                                Download Assets
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </Card>

                    {/* Supporting Insights */}
                    <div className="space-y-6">
                        <Card delay={0.2}>
                            <h3 className="font-bold mb-4">Optimized Hashtags</h3>
                            <div className="flex flex-wrap gap-2">
                                {recommendation.hashtags.map((tag, i) => (
                                    <span key={i} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-sm hover:bg-white/10 transition-colors cursor-pointer text-gray-300">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </Card>

                        <Card delay={0.3} className={`bg-gradient-to-br ${colors} bg-opacity-20 border-none`}>
                            <div className="absolute inset-0 bg-black/60" />
                            <div className="relative z-10 flex items-start gap-4">
                                <div className="p-3 bg-white/10 rounded-full text-white">
                                    <ThumbsUp className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1 text-white">High Confidence: {recommendation.confidence}</h3>
                                    <p className="text-sm text-gray-300">
                                        Our models predict a high probability of outperforming your average {currentData.label} engagement with this strategy.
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
