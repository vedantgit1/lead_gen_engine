import React, { useState, useEffect } from 'react';
import { Play, Square, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

const ScrapingEngine = () => {
    const [isRunning, setIsRunning] = useState(false);
    const [progress, setProgress] = useState(0);
    const [logs, setLogs] = useState([]);
    const [currentTask, setCurrentTask] = useState('');

    const tasks = [
        'Initializing headless browser cluster...',
        'Navigating to target domain: linkedin.com',
        'Bypassing Cloudflare protection...',
        'Searching for ICP: CTO, VP Engineering in SaaS',
        'Extracting profile data...',
        'Found 124 potential leads.',
        'Moving to enrichment phase...',
        'Verifying emails via SMTP handshake...',
        'AI Scoring leads based on company size and funding...',
        'Finalizing batch export to CRM.'
    ];

    useEffect(() => {
        let interval;
        if (isRunning) {
            let taskIdx = 0;
            interval = setInterval(() => {
                if (taskIdx < tasks.length) {
                    setLogs(prev => [...prev, tasks[taskIdx]].slice(-5));
                    setCurrentTask(tasks[taskIdx]);
                    setProgress(prev => Math.min(prev + (100 / tasks.length), 100));
                    taskIdx++;
                } else {
                    setIsRunning(false);
                    setCurrentTask('Sync Complete.');
                    clearInterval(interval);
                }
            }, 1500);
        }
        return () => clearInterval(interval);
    }, [isRunning]);

    const toggleEngine = () => {
        if (!isRunning) {
            setProgress(0);
            setLogs([]);
            setIsRunning(true);
        } else {
            setIsRunning(false);
        }
    };

    return (
        <div className="glass" style={{ padding: '2rem', marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div>
                    <h3 style={{ fontSize: '1.25rem' }}>Active Extraction Engine</h3>
                    <p style={{ fontSize: '0.875rem' }}>Running automated ICP discovery across 50+ sources.</p>
                </div>
                <button
                    onClick={toggleEngine}
                    className="btn"
                    style={{
                        background: isRunning ? '#ef4444' : 'var(--accent)',
                        color: 'white',
                        padding: '0.5rem 1.25rem'
                    }}
                >
                    {isRunning ? <><Square size={16} fill="white" /> Stop Engine</> : <><Play size={16} fill="white" /> Start Extraction</>}
                </button>
            </div>

            <div style={{
                height: '8px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '10px',
                marginBottom: '1rem',
                overflow: 'hidden'
            }}>
                <motion.div
                    animate={{ width: `${progress}%` }}
                    style={{ height: '100%', background: 'var(--accent)', boxShadow: '0 0 10px var(--accent)' }}
                />
            </div>

            <div style={{ background: '#000', borderRadius: '8px', padding: '1rem', fontFamily: 'monospace', fontSize: '0.8rem', minHeight: '150px' }}>
                <div style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>
                    {isRunning ? <><Loader2 size={12} className="animate-spin" style={{ display: 'inline', marginRight: '5px' }} /> {currentTask}</> : 'System Idle'}
                </div>
                {logs.map((log, i) => (
                    <div key={i} style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>
                        <span style={{ color: '#10b981' }}>[OK]</span> {log}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ScrapingEngine;
