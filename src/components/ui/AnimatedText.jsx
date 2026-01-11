import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function AnimatedText({ text, className, delay = 0 }) {
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    // We use a ref to track if the effect has already run or to handle cleanup
    // But for a simple typing effect, we just need to ensure we don't double-append.
    // Slicing from the original text is the safest way to be idempotent.

    useEffect(() => {
        let timeoutId;
        let currentIndex = 0;

        // Reset
        setDisplayedText('');
        setIsTyping(true);

        // Initial start delay
        const startTimeout = setTimeout(() => {
            const typingInterval = setInterval(() => {
                if (currentIndex < text.length) {
                    // Always derive state from the original text and current index
                    // This prevents "SS hhoo rrtt" double-append issues
                    setDisplayedText(text.slice(0, currentIndex + 1));
                    currentIndex++;
                } else {
                    clearInterval(typingInterval);
                    setIsTyping(false);
                }
            }, 30); // Typing speed

            // Cleanup the interval
            return () => clearInterval(typingInterval);
        }, delay * 1000);

        return () => clearTimeout(startTimeout);
    }, [text, delay]);

    return (
        <div className={cn("relative inline-block", className)}>
            <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
            >
                {displayedText}
            </motion.span>
            {isTyping && (
                <span className="animate-pulse ml-1 text-primary">|</span>
            )}
        </div>
    );
}
