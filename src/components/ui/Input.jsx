import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

export const Input = React.forwardRef(({ className, type, ...props }, ref) => {
    return (
        <motion.input
            whileFocus={{ scale: 1.01 }}
            type={type}
            className={cn(
                "flex h-12 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white shadow-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:border-primary/50 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 backdrop-blur-sm",
                className
            )}
            ref={ref}
            {...props}
        />
    )
});
Input.displayName = "Input";
