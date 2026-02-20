import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Bot, User, Sparkles, Loader2 } from 'lucide-react';

const LeadCaptureModal = ({ isOpen, onClose, onSubmit }) => {
    const [step, setStep] = useState(0);
    const [isTyping, setIsTyping] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        budget: '',
        intent: ''
    });

    const questions = [
        { key: 'name', text: "Let's build your list. First, what's your full name?" },
        { key: 'email', text: "Great. What's the best email to reach you?" },
        { key: 'phone', text: "And a phone number for urgent updates?" },
        { key: 'intent', text: "What's the main goal of your campaign? (e.g., Hiring, Sales, Growth)" },
        { key: 'budget', text: "Roughly, what's your monthly budget for this project?" }
    ];

    const handleInput = (value) => {
        setFormData(prev => ({ ...prev, [questions[step].key]: value }));
        setIsTyping(true);

        // Simulate AI thinking and moving to next step
        setTimeout(() => {
            setIsTyping(false);
            if (step < questions.length - 1) {
                setStep(s => s + 1);
            } else {
                handleSubmit({ ...formData, [questions[step].key]: value });
            }
        }, 800);
    };

    const handleSubmit = (finalData) => {
        onSubmit(finalData);
        setStep(0);
        setFormData({ name: '', email: '', phone: '', budget: '', intent: '' });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 2000,
            background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass"
                style={{ width: '100%', maxWidth: '500px', height: '600px', display: 'flex', flexDirection: 'column', overflow: 'hidden', border: '1px solid var(--accent)' }}
            >
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--card-border)', display: 'flex', justifyItems: 'space-between', alignItems: 'center', background: 'rgba(255, 77, 77, 0.1)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Bot size={24} color="var(--accent)" />
                        <div>
                            <div style={{ fontWeight: 700 }}>AI Intake Assistant</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)' }} /> Online
                            </div>
                        </div>
                    </div>
                    <button onClick={onClose} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={20} /></button>
                </div>

                <div style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', overflowY: 'auto' }}>
                    {questions.slice(0, step + 1).map((q, i) => (
                        <div key={i}>
                            {/* Bot Message */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}
                            >
                                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <Bot size={18} />
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '0 12px 12px 12px', maxWidth: '80%', fontSize: '0.9rem', lineHeight: '1.5' }}>
                                    {q.text}
                                </div>
                            </motion.div>

                            {/* User Answer (if already answered) */}
                            {i < step && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}
                                >
                                    <div style={{ background: 'var(--accent)', color: 'white', padding: '0.8rem 1.25rem', borderRadius: '12px 0 12px 12px', maxWidth: '80%', fontSize: '0.9rem' }}>
                                        {formData[q.key]}
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    ))}

                    {isTyping && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <Bot size={18} />
                            </div>
                            <div style={{ color: 'var(--muted-foreground)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Loader2 size={14} className="animate-spin" /> Processing...
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Input Area */}
                <div style={{ padding: '1.5rem', borderTop: '1px solid var(--card-border)', background: 'rgba(0,0,0,0.4)' }}>
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            const val = e.target.elements.input.value;
                            if (val.trim()) {
                                handleInput(val);
                                e.target.elements.input.value = '';
                            }
                        }}
                        style={{ display: 'flex', gap: '1rem' }}
                    >
                        <input
                            name="input"
                            autoFocus
                            disabled={isTyping}
                            placeholder="Type your answer..."
                            style={{
                                flex: 1,
                                background: 'transparent',
                                border: 'none',
                                color: 'white',
                                fontSize: '1rem',
                                outline: 'none'
                            }}
                        />
                        <button
                            type="submit"
                            disabled={isTyping}
                            style={{
                                background: 'var(--accent)',
                                border: 'none',
                                borderRadius: '8px',
                                width: '40px',
                                height: '40px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                cursor: 'pointer',
                                opacity: isTyping ? 0.5 : 1
                            }}
                        >
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default LeadCaptureModal;
