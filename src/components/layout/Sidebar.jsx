import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Brain, Flame, Clock, BatteryWarning, FileText, MessageSquare, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/logo.jpg';

const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/content-brain', label: 'AI Content Brain', icon: Brain },
    { path: '/viral-detector', label: 'Viral Detector', icon: Flame },
    { path: '/posting-simulator', label: 'Posting Simulator', icon: Clock },
    { path: '/fatigue-detector', label: 'Fatigue Detector', icon: BatteryWarning },
    { path: '/strategy', label: 'Strategy Summary', icon: FileText },
    { path: '/ai-strategist', label: 'AI Strategist', icon: MessageSquare },
];

export function Sidebar() {
    const { user, logout } = useAuth();
    // Assuming 'isOpen' is true for now as per previous logic
    const isOpen = true;

    return (
        <div className="w-64 h-screen fixed left-0 top-0 border-r border-glass-border bg-background/50 backdrop-blur-xl flex flex-col p-6 z-50">
            <div className="flex items-center justify-center mb-10">
                <img src={logo} alt="Insiightify.AI" className="h-16 w-auto rounded-full shadow-lg shadow-primary/20" />
            </div>

            <nav className="space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 relative overflow-hidden group",
                            isActive
                                ? "text-white bg-gradient-to-r from-primary/20 to-secondary/10 border border-primary/20"
                                : "text-gray-400 hover:text-white hover:bg-white/5"
                        )}
                    >
                        {({ isActive }) => (
                            <>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-50"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <item.icon className={cn("w-5 h-5 relative z-10", isActive ? "text-primary" : "group-hover:text-primary transition-colors")} />
                                <span className="relative z-10">{item.label}</span>
                                {isActive && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(139,92,246,0.5)]"
                                    />
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-glass-border">
                {user && (
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3 overflow-hidden">
                            <img src={user.avatar} alt="User" className="w-10 h-10 rounded-full border border-glass-border" />
                            <div className="min-w-0">
                                <p className="text-sm font-medium text-white truncate">{user.name}</p>
                                <p className="text-xs text-primary truncate">{user.role}</p>
                            </div>
                        </div>
                        <button
                            onClick={logout}
                            className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
