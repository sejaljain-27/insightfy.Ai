import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function Button({ children, className, variant = 'primary', ...props }) {
    const variants = {
        primary: "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/25",
        secondary: "bg-white/10 hover:bg-white/20 text-white backdrop-blur-md",
        outline: "border border-white/20 hover:bg-white/5 text-white",
        ghost: "hover:bg-white/5 text-gray-300 hover:text-white"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "px-6 py-2.5 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
}
