import React, { useState } from 'react';
import { Search, Database, Mail, Globe, CheckCircle2, Loader2, Download, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Enrichment = () => {
    const [input, setInput] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [results, setResults] = useState([]);

    const handleEnrich = () => {
        if (!input) return;
        setIsProcessing(true);

        // Simulate API calls
        setTimeout(() => {
            const items = input.split('\n').filter(i => i.trim());
            const mockResults = items.map((item, idx) => ({
                id: idx,
                target: item,
                email: item.includes('@') ? item : `contact@${item.replace('https://', '').replace('www.', '')}`,
                linkedin: `linkedin.com/company/${item.split('.')[0]}`,
                employees: Math.floor(Math.random() * 500) + 50,
                hq: 'San Francisco, CA',
                scored: 75 + Math.floor(Math.random() * 20)
            }));
            setResults(mockResults);
            setIsProcessing(false);
        }, 2500);
    };

    return (
        <div style={{ padding: '2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem' }}>Bulk Data Enrichment</h2>
                <p style={{ fontSize: '0.875rem' }}>Paste a list of domains or LinkedIn URLs to enrich them with verified contact data.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 400px) 1fr', gap: '2rem', alignItems: 'start' }}>
                <div className="glass" style={{ padding: '1.5rem' }}>
                    <div style={{ marginBottom: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>Input List</div>
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="google.com&#10;apple.com&#10;microsoft.com"
                        style={{
                            width: '100%',
                            height: '200px',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid var(--card-border)',
                            borderRadius: '8px',
                            padding: '1rem',
                            color: 'white',
                            fontSize: '0.875rem',
                            resize: 'none',
                            marginBottom: '1rem'
                        }}
                    />
                    <button
                        onClick={handleEnrich}
                        disabled={isProcessing || !input}
                        className="btn btn-primary"
                        style={{ width: '100%', opacity: (isProcessing || !input) ? 0.5 : 1 }}
                    >
                        {isProcessing ? <><Loader2 size={18} className="animate-spin" /> Processing...</> : <><Database size={18} /> Enrich Data</>}
                    </button>
                </div>

                <div className="glass" style={{ minHeight: '300px', padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div style={{ fontWeight: 600 }}>Results {results.length > 0 && `(${results.length})`}</div>
                        {results.length > 0 && (
                            <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>
                                <Download size={14} /> Export CSV
                            </button>
                        )}
                    </div>

                    {!results.length && !isProcessing && (
                        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--muted-foreground)' }}>
                            <Filter size={40} style={{ marginBottom: '1rem', opacity: 0.2 }} />
                            <p>No results yet. Start by adding some data on the left.</p>
                        </div>
                    )}

                    <AnimatePresence>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {results.map((res) => (
                                <motion.div
                                    key={res.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="glass"
                                    style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)' }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                        <div>
                                            <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{res.target}</div>
                                            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Mail size={12} /> {res.email}</div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Globe size={12} /> {res.linkedin}</div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Users size={12} /> {res.employees} emp</div>
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)', textTransform: 'uppercase' }}>AI Score</div>
                                            <div style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--accent)' }}>{res.scored}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Enrichment;
