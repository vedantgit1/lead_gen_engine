import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Clock, AlertCircle } from 'lucide-react';

const EmailComposeModal = ({ isOpen, onClose, selectedLeads = [], onSend }) => {
    const [subject, setSubject] = useState('');
    const [body, setBody] = useState('Hi {name},\n\nI saw that you match our ideal profile for...');
    const [autoFollowUp, setAutoFollowUp] = useState(false);
    const [followUpDays, setFollowUpDays] = useState(3);
    const [isSending, setIsSending] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleSend = async () => {
        setIsSending(true);
        // Simulate progress for safety delay visualization
        for (let i = 0; i <= 100; i += 10) {
            setProgress(i);
            await new Promise(r => setTimeout(r, 200));
        }

        onSend({
            subject,
            body,
            autoFollowUp,
            followUpDays,
            leads: selectedLeads.map(l => l.id)
        });

        setIsSending(false);
        setProgress(0);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0,0,0,0.7)',
                backdropFilter: 'blur(5px)',
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }} onClick={onClose}>
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={e => e.stopPropagation()}
                    className="glass"
                    style={{
                        width: '600px',
                        padding: '2rem',
                        borderRadius: '24px',
                        border: '1px solid var(--card-border)',
                        background: '#0a0a0a'
                    }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>New Email Campaign</h2>
                        <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--muted-foreground)', cursor: 'pointer' }}>
                            <X size={24} />
                        </button>
                    </div>

                    {!isSending ? (
                        <>
                            <div style={{ marginBottom: '1.5rem', padding: '1rem', background: 'rgba(255, 77, 77, 0.1)', borderRadius: '12px', border: '1px solid rgba(255, 77, 77, 0.2)', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                <AlertCircle size={20} color="var(--accent)" />
                                <div style={{ fontSize: '0.9rem' }}>
                                    <span style={{ fontWeight: 600 }}>Recipient Count:</span> {selectedLeads.length} leads selected.
                                </div>
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--muted-foreground)' }}>Subject Line</label>
                                <input
                                    type="text"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    placeholder="e.g. Quick question about your lead gen..."
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        borderRadius: '12px',
                                        background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid var(--card-border)',
                                        color: 'white',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--muted-foreground)' }}>Email Body (Supports {'{name}'} variable)</label>
                                <textarea
                                    value={body}
                                    onChange={(e) => setBody(e.target.value)}
                                    rows={6}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem 1rem',
                                        borderRadius: '12px',
                                        background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid var(--card-border)',
                                        color: 'white',
                                        fontSize: '0.95rem',
                                        resize: 'vertical'
                                    }}
                                />
                            </div>

                            <div style={{ marginBottom: '2rem', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--card-border)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.95rem' }}>
                                        <Clock size={16} /> Auto Follow-up
                                    </div>
                                    <label className="switch" style={{ position: 'relative', display: 'inline-block', width: '40px', height: '24px' }}>
                                        <input
                                            type="checkbox"
                                            checked={autoFollowUp}
                                            onChange={(e) => setAutoFollowUp(e.target.checked)}
                                            style={{ opacity: 0, width: 0, height: 0 }}
                                        />
                                        <span style={{
                                            position: 'absolute',
                                            cursor: 'pointer',
                                            top: 0, left: 0, right: 0, bottom: 0,
                                            backgroundColor: autoFollowUp ? '#10b981' : '#ccc',
                                            transition: '.4s',
                                            borderRadius: '34px'
                                        }}>
                                            <span style={{
                                                position: 'absolute',
                                                content: '""',
                                                height: '16px',
                                                width: '16px',
                                                left: autoFollowUp ? '20px' : '4px',
                                                bottom: '4px',
                                                backgroundColor: 'white',
                                                transition: '.4s',
                                                borderRadius: '50%'
                                            }}></span>
                                        </span>
                                    </label>
                                </div>
                                {autoFollowUp && (
                                    <div style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)', marginTop: '0.5rem' }}>
                                        Send change-up email if no reply after
                                        <input
                                            type="number"
                                            value={followUpDays}
                                            onChange={(e) => setFollowUpDays(e.target.value)}
                                            style={{ width: '50px', margin: '0 0.5rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--card-border)', color: 'white', padding: '2px 5px', borderRadius: '4px' }}
                                        />
                                        days.
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={handleSend}
                                className="btn btn-primary"
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.75rem',
                                    fontSize: '1rem',
                                    fontWeight: 600
                                }}
                            >
                                <Send size={20} /> Launch Campaign
                            </button>
                        </>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                            <div style={{ marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 600 }}>
                                Launching Campaign...
                            </div>
                            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '100px', overflow: 'hidden' }}>
                                <motion.div
                                    animate={{ width: `${progress}%` }}
                                    style={{ height: '100%', background: 'var(--accent)', borderRadius: '100px' }}
                                />
                            </div>
                            <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--muted-foreground)' }}>
                                Applying safety delay throttling pattern (30s interval)...
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default EmailComposeModal;
