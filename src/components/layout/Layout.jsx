import React, { useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function Layout() {
    const { isAuthenticated, isLoading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            navigate('/login');
        }
    }, [isAuthenticated, isLoading, navigate]);

    if (isLoading) return null; // Or a loading spinner

    return (
        <div className="min-h-screen bg-background text-gray-100 font-sans selection:bg-primary/30">
            <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-0" />
            <div className="fixed inset-0 bg-gradient-to-tr from-primary/5 via-background to-secondary/5 pointer-events-none z-0" />

            <Sidebar />

            <main className="pl-64 min-h-screen relative z-10 text-white">
                <div className="max-w-7xl mx-auto p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
