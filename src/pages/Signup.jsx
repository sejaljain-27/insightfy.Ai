import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { User, Briefcase, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { LiquidEther } from '../components/ui/LiquidEther';
import logo from '../assets/logo.jpg';

export default function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Creator');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        signup(name, email, password, role);
        navigate('/');
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden">
            <LiquidEther colors={['#050505', '#11001C', '#0A0A20']} />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full max-w-md relative z-10 p-6"
            >
                <div className="text-center mb-6">
                    <div className="flex justify-center mb-4">
                        <img src={logo} alt="Insiightify.AI" className="h-20 w-20 rounded-full shadow-2xl shadow-primary/30 border-2 border-white/10" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2 drop-shadow-md">
                        Create Account
                    </h1>
                </div>

                <Card className="backdrop-blur-xl bg-white/10 border-white/20 shadow-2xl p-8 rounded-3xl">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-200 ml-1">Full Name</label>
                            <Input
                                placeholder="Sejal Jain"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="bg-black/20 border-white/10 text-white placeholder:text-white/40 h-11 rounded-xl"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-200 ml-1">Email</label>
                            <Input
                                type="email"
                                placeholder="creator@insiightify.ai"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="bg-black/20 border-white/10 text-white placeholder:text-white/40 h-11 rounded-xl"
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
                                className="bg-black/20 border-white/10 text-white placeholder:text-white/40 h-11 rounded-xl"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-200 ml-1">Account Type</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setRole('Creator')}
                                    className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${role === 'Creator'
                                        ? 'bg-white text-primary border-white shadow-lg scale-[1.02]'
                                        : 'bg-black/20 text-gray-400 border-white/10 hover:bg-white/5'
                                        }`}
                                >
                                    <User className="w-6 h-6" />
                                    <span className="font-bold text-sm">Creator</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('Business')}
                                    className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${role === 'Business'
                                        ? 'bg-white text-primary border-white shadow-lg scale-[1.02]'
                                        : 'bg-black/20 text-gray-400 border-white/10 hover:bg-white/5'
                                        }`}
                                >
                                    <Briefcase className="w-6 h-6" />
                                    <span className="font-bold text-sm">Business</span>
                                </button>
                            </div>
                        </div>

                        <Button className="w-full h-12 text-lg font-bold rounded-xl bg-white text-primary hover:bg-gray-100 transition-all shadow-lg mt-2 group">
                            Sign Up <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-300">
                            Already have an account?{' '}
                            <Link to="/login" className="text-white font-bold hover:underline">
                                Login
                            </Link>
                        </p>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
}
