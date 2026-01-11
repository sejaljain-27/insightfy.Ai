import React from 'react';
import { TriangleAlert } from 'lucide-react';

/**
 * ErrorBoundary - Catches rendering errors in child components.
 * Essential for 3D/WebGL components that might crash on certain devices.
 */
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            // If a custom fallback is provided, use it
            if (this.props.fallback) {
                return this.props.fallback;
            }

            // Default Error UI
            return (
                <div className="w-full h-full flex flex-col items-center justify-center bg-white/5 rounded-2xl border border-white/10 p-6 text-center">
                    <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mb-4">
                        <TriangleAlert className="w-6 h-6 text-red-400" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Visual System Offline</h3>
                    <p className="text-gray-400 text-sm">The 3D assistant could not be loaded.</p>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
