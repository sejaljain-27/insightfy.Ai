import React, { useState, useRef, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { PageTransition } from '../components/ui/PageTransition';
import { chatScenarios } from '../data/mockData';
import { Send, User, Bot, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AIRobot } from '../components/ui/AIRobot';

const INITIAL_MESSAGE = {
    id: 1,
    sender: 'ai',
    text: "Hello! I'm your AI Strategist. Ask me anything about your content performance, and I'll analyze the data to find answers."
};

export default function AIStrategist() {
    const [messages, setMessages] = useState([INITIAL_MESSAGE]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const userMessage = { id: Date.now(), sender: 'user', text: inputText };
        setMessages(prev => [...prev, userMessage]);
        setInputText('');
        setIsTyping(true);

        // Simulate AI thinking and typing
        setTimeout(() => {
            const lowerInput = userMessage.text.toLowerCase();
            let responseText = chatScenarios.find(s => s.default).response;

            const matchedScenario = chatScenarios.find(s => !s.default && lowerInput.includes(s.trigger));
            if (matchedScenario) {
                responseText = matchedScenario.response;
            }

            const aiMessage = { id: Date.now() + 1, sender: 'ai', text: responseText };
            setMessages(prev => [...prev, aiMessage]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <PageTransition>
            <div className="flex flex-col lg:flex-row h-full lg:h-[calc(100vh-100px)] gap-6 overflow-y-auto lg:overflow-hidden">
                {/* 3D Robot Assistant (Mobile: Top, Desktop: Right) */}
                <div className="w-full h-[300px] lg:w-[40%] lg:h-full flex items-center justify-center relative shrink-0 lg:order-2">
                    <AIRobot />
                </div>

                {/* Chat Interface (Mobile: Bottom, Desktop: Left) */}
                <div className="flex-1 flex flex-col h-[600px] lg:h-full min-w-0 lg:order-1">
                    <header className="mb-4 shrink-0">
                        <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                            AI Strategist <Sparkles className="text-primary w-6 h-6 animate-pulse" />
                        </h1>
                        <p className="text-gray-400">Your personal data scientist, available 24/7.</p>
                    </header>

                    <Card className="flex-1 flex flex-col p-0 overflow-hidden border-primary/20 relative z-10 backdrop-blur-xl bg-black/40">
                        {/* Chat content ... */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            <AnimatePresence>
                                {messages.map((msg) => (
                                    <motion.div
                                        key={msg.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`flex gap-4 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                                    >
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'ai' ? 'bg-primary text-white' : 'bg-gray-700 text-gray-300'
                                            }`}>
                                            {msg.sender === 'ai' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                                        </div>

                                        <div className={`max-w-[80%] rounded-2xl p-4 ${msg.sender === 'user'
                                            ? 'bg-primary/20 text-white rounded-tr-sm'
                                            : 'bg-white/5 text-gray-200 rounded-tl-sm'
                                            }`}>
                                            <p className="leading-relaxed">{msg.text}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {isTyping && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex gap-4"
                                >
                                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                                        <Bot className="w-5 h-5" />
                                    </div>
                                    <div className="bg-white/5 rounded-2xl p-4 rounded-tl-sm flex items-center gap-2">
                                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="p-4 bg-black/20 border-t border-white/5 backdrop-blur-md">
                            <form onSubmit={handleSend} className="flex gap-3">
                                <Input
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    placeholder="Ask about your content..."
                                    className="flex-1 bg-white/5 border-white/10 focus-visible:ring-primary"
                                />
                                <Button type="submit" className="w-12 h-12 rounded-lg p-0 flex items-center justify-center" disabled={!inputText.trim() || isTyping}>
                                    <Send className="w-5 h-5" />
                                </Button>
                            </form>
                        </div>
                    </Card>
                </div>
            </div>
        </PageTransition>
    );
}
