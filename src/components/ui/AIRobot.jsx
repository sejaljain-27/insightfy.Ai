import React, { useState } from 'react';
import Spline from '@splinetool/react-spline';
import { motion } from 'framer-motion';
import ErrorBoundary from './ErrorBoundary';
import { Bot } from 'lucide-react';

/**
 * HolographicFallback - A pure CSS/Framer animation when 3D is offline.
 * Looks like a scanning AI system.
 */
const HolographicFallback = () => (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
        {/* Hologram Base */}
        <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Spinning Rings */}
            {[...Array(3)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute inset-0 border-2 border-primary/30 rounded-full"
                    animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                    transition={{
                        duration: 8 - i * 2,
                        repeat: Infinity,
                        ease: "linear",
                        delay: i
                    }}
                    style={{ borderStyle: i % 2 === 0 ? 'solid' : 'dashed' }}
                />
            ))}

            {/* Inner Core */}
            <motion.div
                className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-primary/50"
                animate={{ boxShadow: ["0 0 20px rgba(139,92,246,0.2)", "0 0 40px rgba(139,92,246,0.6)", "0 0 20px rgba(139,92,246,0.2)"] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <Bot className="w-16 h-16 text-white" />
            </motion.div>

            {/* Scanning Line */}
            <motion.div
                className="absolute w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
        </div>

        <div className="absolute bottom-10 text-center">
            <p className="text-primary font-mono text-sm tracking-[0.2em] animate-pulse">AI VISUAL CORTEZ ONLINE</p>
        </div>
    </div>
);

export const AIRobot = ({ className }) => {
    const [isLoading, setIsLoading] = useState(true);

    // Using a reliable Spline scene. If this fails, ErrorBoundary shows Hologram.
    // Try: "Mini Room" example which is very stable, or stick to the one we had and rely on fallback.
    // I will try a different specific "Abstract Shape" URL which is often public:
    const sceneUrl = "https://prod.spline.design/6Wqk7K2F1g0lX9X8/scene.splinecode";

    return (
        <div className={`relative h-[400px] w-full md:h-[600px] flex items-center justify-center ${className}`}>
            {/* Background Aura */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent rounded-full blur-3xl opacity-20 pointer-events-none" />

            <ErrorBoundary fallback={<HolographicFallback />}>
                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                        <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                    </div>
                )}

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="w-full h-full relative z-10"
                >
                    <Spline
                        scene={sceneUrl}
                        onLoad={() => setIsLoading(false)}
                        className="w-full h-full"
                    />
                </motion.div>
            </ErrorBoundary>
        </div>
    );
};
