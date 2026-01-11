import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { LiquidEther } from '../components/ui/LiquidEther';
import logo from '../assets/logo.jpg';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        login(email, password);
        navigate('/');
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden">
            {/* WebGL Background Layer */}
            <LiquidEther colors={['#050505', '#11001C', '#0A0A20']} />

            {/* Content Layer */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full max-w-md relative z-10 p-6"
            >
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <img src={logo} alt="Insiightify.AI" className="h-24 w-24 rounded-full shadow-2xl shadow-primary/30 border-2 border-white/10" />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-md">
                        Welcome Back
                    </h1>
                    <p className="text-gray-200 text-lg">Sign in to continue</p>
                </div>

                <Card className="backdrop-blur-xl bg-white/10 border-white/20 shadow-2xl p-8 rounded-3xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-200 ml-1">Email</label>
                            <Input
                                type="email"
                                placeholder="creator@insiightify.ai"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="bg-black/20 border-white/10 text-white placeholder:text-white/40 focus:border-white/40 h-12 rounded-xl"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-200 ml-1">Password</label>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="bg-black/20 border-white/10 text-white placeholder:text-white/40 focus:border-white/40 h-12 rounded-xl"
                            />
                        </div>

                        <Button className="w-full h-12 text-lg font-bold rounded-xl bg-white text-primary hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 group">
                            Login <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-sm text-gray-300">
                            Don't have an account?{' '}
                            <Link to="/signup" className="text-white font-bold hover:underline">
                                Create an account
                            </Link>
                        </p>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
}
