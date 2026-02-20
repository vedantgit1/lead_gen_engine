import React, { useState, useEffect } from 'react';
import {
    BarChart3,
    Users,
    Settings,
    Search,
    Plus,
    MoreVertical,
    Target,
    TrendingUp,
    Mail,
    Database,
    Home,
    LogOut,
    Bell,
    MessageSquare,
    Bot,
    Rocket,
    Filter,
    Download,
    ExternalLink,
    Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabaseClient';
import LeadCaptureModal from '../components/LeadCaptureModal';
import DeepScrapeSection from '../components/DeepScrapeSection';
import EmailComposeModal from '../components/EmailComposeModal';
import SettingsSection from '../components/SettingsSection';

const SidebarLink = ({ icon: Icon, label, active, onClick }) => (
    <div
        onClick={onClick}
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            cursor: 'pointer',
            color: active ? 'white' : 'var(--muted-foreground)',
            background: active ? 'rgba(249, 115, 22, 0.1)' : 'transparent',
            transition: 'all 0.2s',
            marginBottom: '0.25rem'
        }}
        className={active ? '' : 'glass-hover'}
    >
        <Icon size={18} color={active ? 'var(--accent)' : 'currentColor'} />
        <span style={{ fontSize: '0.875rem', fontWeight: active ? 600 : 400, fontFamily: 'var(--font-heading)' }}>{label}</span>
    </div>
);

const StatCard = ({ label, value, trend, icon: Icon }) => (
    <div className="glass" style={{ padding: '1.5rem', flex: 1, border: '1px solid var(--card-border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                <Icon size={20} color="var(--accent)" />
            </div>
            <div style={{ color: trend > 0 ? '#10b981' : '#ef4444', display: 'flex', alignItems: 'center', fontSize: '0.75rem', fontWeight: 600 }}>
                {trend > 0 ? '+' : ''}{trend}%
            </div>
        </div>
        <div style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
        <div style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '0.25rem' }}>{value}</div>
    </div>
);

const LeadRow = ({ lead }) => {
    const getScoreColor = (score) => {
        if (score === 'HOT 🔥') return { bg: 'rgba(239, 68, 68, 0.1)', text: '#ef4444' };
        if (score === 'WARM 🌤') return { bg: 'rgba(245, 158, 11, 0.1)', text: '#f59e0b' };
        return { bg: 'rgba(249, 115, 22, 0.1)', text: '#f97316' };
    };

    const scoreStyle = getScoreColor(lead.score);

    return (
        <motion.tr
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ borderBottom: '1px solid var(--card-border)', transition: 'background 0.2s' }}
            className="glass-hover"
        >
            <td style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 600 }}>
                        {lead.name.charAt(0)}
                    </div>
                    <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{lead.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{lead.email}</div>
                    </div>
                </div>
            </td>
            <td style={{ padding: '1rem', fontSize: '0.875rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: scoreStyle.bg, color: scoreStyle.text, padding: '4px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700 }}>
                    {lead.score}
                </div>
            </td>
            <td style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>{lead.status}</td>
            <td style={{ padding: '1rem', fontSize: '0.875rem' }}>{lead.source}</td>
            <td style={{ padding: '1rem', textAlign: 'right' }}>
                <button style={{ background: 'none', border: '1px solid var(--card-border)', padding: '0.4rem 0.8rem', borderRadius: '6px', color: 'var(--muted-foreground)', cursor: 'pointer', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', float: 'right' }}>
                    Follow Up <Mail size={12} />
                </button>
            </td>
        </motion.tr>
    );
};

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEmailModalOpen, setIsEmailModalOpen] = useState(false); // New Email Modal State
    const [selectedLeads, setSelectedLeads] = useState([]); // Array of IDs or Indices
    const [searchQuery, setSearchQuery] = useState(''); // Search Filter State
    const [leads, setLeads] = useState([
        { id: 1, name: 'Sarah Chen', email: 'sarah@techflow.ai', score: 'HOT 🔥', status: 'In Discussion', source: 'Web Chat' },
        { id: 2, name: 'Marcus Miller', email: 'm.miller@nebula.io', score: 'WARM 🌤', status: 'New Lead', source: 'Manual Entry' },
        { id: 3, name: 'David Kim', email: 'david.k@innovate.co', score: 'COLD ❄️', status: 'Follow Up', source: 'LinkedIn' },
        { id: 4, name: 'Emma Wilson', email: 'e.wilson@growth.io', score: 'HOT 🔥', status: 'Proposal Sent', source: 'Referral' },
    ]);

    // Refs for Auto-Navigation
    const prevLeadsCount = React.useRef(leads.length);
    const isScrapingActive = React.useRef(false);

    // Auto-Switch Tab when New Leads Arrive from Scrape
    useEffect(() => {
        if (isScrapingActive.current && leads.length > prevLeadsCount.current) {
            console.log("New leads detected from scrape! Switching to Overview.");
            setActiveTab('overview');
            isScrapingActive.current = false; // Reset flag so it doesn't jump randomly later
        }
        prevLeadsCount.current = leads.length;
    }, [leads]);

    // --- SUPABASE FETCH (SAFE MODE WITH LOGS) ---
    useEffect(() => {
        // 1. Fetch leads from NEW TABLE (leads_v2)
        const fetchLeads = async () => {
            console.log("Supabase Client Status:", !!supabase);
            try {
                if (!supabase || typeof supabase.from !== 'function') {
                    console.warn("Supabase client not ready.");
                    return;
                }
                const { data, error } = await supabase
                    .from('leads_v2') // Updated Table Name
                    .select('*')
                    .order('created_at', { ascending: false });

                if (error) {
                    console.error("Supabase Fetch Error:", error);
                } else {
                    console.log(`Supabase Fetch Success: ${data.length} leads found.`);
                    if (data.length > 0) {
                        setLeads(data);
                    }
                }
            } catch (err) {
                console.error("CRITICAL SUPABASE CRASH (Handled):", err);
            }
        };
        fetchLeads();

        // 2. Subscribe to Realtime Changes (NEW TABLE)
        const channel = supabase
            .channel('public:leads_v2') // Updated Channel Name
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'leads_v2' }, // Updated Table Filter
                (payload) => {
                    console.log('Realtime Change:', payload);
                    if (payload.eventType === 'INSERT') {
                        setLeads(current => [payload.new, ...current]);
                    } else if (payload.eventType === 'UPDATE') {
                        setLeads(current => current.map(lead => lead.id === payload.new.id ? payload.new : lead));
                    } else if (payload.eventType === 'DELETE') {
                        setLeads(current => current.filter(lead => lead.id !== payload.old.id));
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const toggleLeadSelection = (id) => {
        if (selectedLeads.includes(id)) {
            setSelectedLeads(selectedLeads.filter(lid => lid !== id));
        } else {
            setSelectedLeads([...selectedLeads, id]);
        }
    };

    const toggleSelectAll = () => {
        if (selectedLeads.length === leads.length) {
            setSelectedLeads([]);
        } else {
            setSelectedLeads(leads.map(l => l.id));
        }
    };

    const handleSendEmail = async (campaignData) => {
        console.log("Sending Campaign", campaignData);
        // Update local state to show 'Email Sent'
        setLeads(prev => prev.map(l => {
            if (campaignData.leads.includes(l.id)) {
                return { ...l, status: 'Email Sent' };
            }
            return l;
        }));

        // Send to N8N (Bulk Email Workflow)
        // Send to N8N (Individual AI Email Generation)
        const emailWebhookUrl = import.meta.env.VITE_N8N_EMAIL_WEBHOOK_URL;

        if (emailWebhookUrl) {
            // Get the full lead objects for the selected IDs
            const targets = leads.filter(l => campaignData.leads.includes(l.id));

            // Send sequentially to avoid rate limits
            for (const lead of targets) {
                try {
                    await fetch(emailWebhookUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            name: lead.name,
                            email: lead.email,
                            company: lead.company || 'their company', // Fallback if missing
                            industry: lead.industry || 'Tech',
                            score: lead.score,
                            source: lead.source
                        })
                    });
                    console.log(`Email trigger sent to ${lead.email}`);
                } catch (err) {
                    console.error(`Failed to send email trigger for ${lead.email}`, err);
                }
            }
        } else {
            console.warn("VITE_N8N_EMAIL_WEBHOOK_URL not set");
        }

        setIsEmailModalOpen(false);
        setSelectedLeads([]);
    };

    const handleScrapeRequest = async (config) => {
        console.log("Scrape Config: ", config);

        try {
            // Check limits securely via Supabase
            const { data: sessionInfo } = await supabase.auth.getSession();
            const userId = sessionInfo?.session?.user?.id;

            if (!userId) {
                alert("Please log in to use the Deep Scrape tool.");
                return;
            }

            const { data: settings } = await supabase
                .from('user_settings')
                .select('scrape_count')
                .eq('id', userId)
                .single();

            const currentCount = settings?.scrape_count || 0;

            if (currentCount >= 3) {
                alert("You have reached your limit of 3 Deep Scrapes on the portfolio demo. Please upgrade or try again later.");
                return;
            }

            // Mark scraping as active so we auto-switch tabs when real leads arrive
            isScrapingActive.current = true;

            const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
            if (webhookUrl) {
                await fetch(webhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ type: 'SCRAPE_JOB', ...config, session_email: sessionInfo.session.user.email })
                });

                // Update scrape count
                await supabase
                    .from('user_settings')
                    .upsert({ id: userId, scrape_count: currentCount + 1 });

                alert(`Scrape requested successfully! You have ${2 - currentCount} scrapes remaining.`);
            }
        } catch (e) {
            console.error(e);
            alert("Error initiating scrape request: " + e.message);
        }
    };

    const handleNewLead = async (data) => {
        // Basic AI Logic Mock for instant feedback
        let score = 'COLD ❄';
        const budget = parseInt(data.budget.replace(/[^0-9]/g, '')) || 0;

        if (data.intent.toLowerCase().includes('urgent') || budget > 5000) {
            score = 'HOT 🔥';
        } else if (data.intent.toLowerCase().includes('hiring') || budget > 1000) {
            score = 'WARM 🌤';
        }

        const newLead = {
            name: data.name,
            email: data.email,
            phone: data.phone, // <--- ADDED PHONE NUMBER
            score: score,
            status: 'New Lead',
            source: 'AI Chatbot'
        };

        setIsModalOpen(false);

        try {
            // 1. Insert directly into Supabase (leads_v2 format)
            const { data: insertedData, error } = await supabase
                .from('leads_v2')
                .insert([{
                    name: data.name || null,
                    email: data.email || null,
                    phone: data.phone || null,
                    score: score || null,
                    status: 'New Lead',
                    source: 'AI Chatbot'
                }])
                .select();

            if (error) {
                console.error("Supabase insert error:", error);
            } else if (insertedData && insertedData.length > 0) {
                // Because we have realtime on, we don't strictly *need* to manually set Leads,
                // but we can set it so it's instantly visual to the user.
                // (If realtime catches it too, we rely on duplicate prevention or ID management, 
                // but for now let's just let realtime handle it!)
            }

            // 2. Also send to n8n Webhook for any external automations (like welcome email)
            const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
            if (webhookUrl) {
                await fetch(webhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ...data, ai_score: score, origin: 'Add Lead UI' })
                });
            }
        } catch (error) {
            console.error('Failed to send lead:', error);
        }
    };

    return (
        <div style={{ display: 'flex', height: '100vh', background: '#020203', fontFamily: 'var(--font-sans)', color: 'white' }}>
            <LeadCaptureModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleNewLead}
            />
            {/* ScrapingConfigModal removed in favor of DeepScrapeSection */}

            <EmailComposeModal
                isOpen={isEmailModalOpen}
                onClose={() => setIsEmailModalOpen(false)}
                selectedLeads={leads.filter(l => selectedLeads.includes(l.id))}
                onSend={handleSendEmail}
            />

            {/* Sidebar */}
            <div style={{
                width: '260px',
                borderRight: '1px solid var(--card-border)',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                background: 'rgba(10,10,10,0.4)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.25rem', marginBottom: '2.5rem', fontFamily: 'var(--font-heading)' }}>
                    <div style={{ background: 'var(--accent)', padding: '0.35rem', borderRadius: '8px', display: 'flex' }}>
                        <Zap size={20} fill="white" color="white" />
                    </div>
                    LeadGen.AI
                </div>

                <div style={{ flex: 1 }}>
                    <SidebarLink icon={Home} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
                    <SidebarLink icon={Rocket} label="Deep Scrape" active={activeTab === 'deepscrape'} onClick={() => setActiveTab('deepscrape')} />
                    <SidebarLink icon={Users} label="All Leads" active={activeTab === 'leads'} onClick={() => setActiveTab('leads')} />
                    <SidebarLink icon={MessageSquare} label="Conversations" active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} />
                    <SidebarLink icon={Database} label="Data Sources" active={activeTab === 'enrichment'} onClick={() => setActiveTab('enrichment')} />
                    <div style={{ height: '1px', background: 'var(--card-border)', margin: '1.5rem 0' }} />
                    <SidebarLink icon={Settings} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
                </div>

                <div style={{ marginTop: 'auto' }}>
                    <div className="glass" style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--card-border)', marginBottom: '1rem' }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginBottom: '0.5rem' }}>Running Task</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                            <span style={{ position: 'relative', display: 'flex', height: '8px', width: '8px' }}>
                                <span style={{ position: 'absolute', display: 'inline-flex', height: '100%', width: '100%', borderRadius: '50%', background: '#10b981', opacity: 0.75, animation: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite' }}></span>
                                <span style={{ position: 'relative', display: 'inline-flex', borderRadius: '50%', height: '8px', width: '8px', background: '#10b981' }}></span>
                            </span>
                            Auto-enriching new leads...
                        </div>
                    </div>
                    <SidebarLink icon={LogOut} label="Log Out" onClick={() => supabase.auth.signOut()} />
                </div>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                {/* Header */}
                <header style={{
                    height: '80px',
                    borderBottom: '1px solid var(--card-border)',
                    padding: '0 2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'rgba(10,10,10,0.2)',
                    backdropFilter: 'blur(10px)'
                }}>
                    <div>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Dashboard</h2>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{ position: 'relative' }}>
                            <Bell size={20} color="var(--muted-foreground)" />
                            <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', background: 'var(--accent)', borderRadius: '50%' }} />
                        </div>
                        <div style={{ height: '36px', width: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), #ff8080)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '0.9rem' }}>JD</div>
                    </div>
                </header>

                {/* Content Area */}
                <main style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
                    {activeTab === 'settings' ? (
                        <SettingsSection />
                    ) : activeTab === 'deepscrape' ? (
                        <DeepScrapeSection onLaunchScrape={handleScrapeRequest} />
                    ) : (
                        <>
                            {/* Action Bar */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                                <div>
                                    <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Lead Generation Engine</h1>
                                    <div style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>
                                        <div>Capture <span style={{ color: '#f97316' }}>• Active</span></div>
                                        <div>AI Qualify <span style={{ color: '#f97316' }}>• Active</span></div>
                                        <div>Auto-Followup <span style={{ color: '#f97316' }}>• Active</span></div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button
                                        onClick={() => setActiveTab('deepscrape')}
                                        className="btn btn-danger-outline"
                                    >
                                        <Rocket size={18} /> Deep Scrape
                                    </button>
                                    <button
                                        onClick={() => setIsModalOpen(true)}
                                        className="btn btn-danger"
                                    >
                                        <Plus size={18} /> Add New Lead (Demo AI)
                                    </button>
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
                                <StatCard label="Pipeline Leads" value={leads.length} trend={12} icon={Users} />
                                <StatCard label="Avg. Response" value="4m 30s" trend={-8} icon={Mail} />
                                <StatCard label="Hot Leads" value={leads.filter(l => (l.score || '').includes('HOT')).length} trend={24} icon={Target} />
                                <StatCard label="Conversion Rate" value="32%" trend={5} icon={BarChart3} />
                            </div>

                            {/* Leads Table Section */}
                            <div className="glass" style={{ borderRadius: '24px', overflow: 'hidden', border: '1px solid var(--card-border)' }}>
                                <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)' }}>
                                    {selectedLeads.length > 0 ? (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent)' }}>
                                                {selectedLeads.length} Selected
                                            </div>
                                            <button
                                                onClick={() => setIsEmailModalOpen(true)}
                                                className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                                                <Mail size={16} /> Send Email Campaign
                                            </button>
                                        </div>
                                    ) : (
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em' }}>Recent Leads</h3>
                                    )}

                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <div className="search-box" style={{ width: '300px' }}>
                                            <Search size={18} />
                                            <input
                                                type="text"
                                                placeholder="Search leads, companies..."
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                            />
                                        </div>
                                        <button className="btn-icon"><Filter size={20} /></button>
                                        <button className="btn-icon"><Download size={20} /></button>
                                    </div>
                                </div>

                                <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.01)' }}>
                                            <th style={{ padding: '1rem 2rem', textAlign: 'left', width: '50px' }}>
                                                <input type="checkbox" />
                                            </th>
                                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', width: 'auto' }}>Lead Profile</th>
                                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', width: '22%' }}>Email</th>
                                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', width: '15%' }}>Phone</th>
                                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', width: '10%' }}>Status</th>
                                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', width: '8%' }}>Fit Score</th>
                                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', width: '10%' }}>Source</th>
                                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', width: '8%' }}>URL</th>
                                            <th style={{ padding: '1rem', textAlign: 'right', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', width: '160px' }}>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <AnimatePresence>
                                            {leads
                                                .filter(l => {
                                                    const q = (searchQuery || '').toLowerCase();
                                                    return (l.name || '').toLowerCase().includes(q) ||
                                                        (l.email || '').toLowerCase().includes(q) ||
                                                        (l.company || '').toLowerCase().includes(q);
                                                })
                                                .map((lead, i) => (
                                                    <motion.tr
                                                        key={lead.id || i}
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -10 }}
                                                        className="table-row-hover"
                                                        style={{ borderBottom: '1px solid var(--card-border)', transition: 'background 0.2s', background: selectedLeads.includes(lead.id) ? 'rgba(255, 77, 77, 0.05)' : 'transparent' }}
                                                    >
                                                        <td style={{ padding: '1.25rem 2rem' }}>
                                                            <input
                                                                type="checkbox"
                                                                checked={selectedLeads.includes(lead.id)}
                                                                onChange={() => toggleLeadSelection(lead.id)}
                                                                style={{ width: '16px', height: '16px', accentColor: 'var(--accent)', cursor: 'pointer' }}
                                                            />
                                                        </td>
                                                        <td style={{ padding: '1.25rem 1rem' }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                                <div className="avatar-placeholder" style={{ width: '40px', height: '40px', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }}>
                                                                    {(lead.name || 'U').charAt(0)}
                                                                </div>
                                                                <div style={{ overflow: 'hidden', flex: 1 }}>
                                                                    <div style={{ fontWeight: 500, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{lead.name || 'Unknown Lead'}</div>
                                                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                                        {lead.company || 'Unknown Company'}
                                                                        {(lead.role || lead.industry || lead.location) && (
                                                                            <span style={{ color: 'var(--muted-foreground)', marginLeft: '6px', fontSize: '0.75rem' }}>
                                                                                • {[lead.role, lead.industry, lead.location].filter(Boolean).join(' • ')}
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{lead.email || '-'}</td>
                                                        <td style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{lead.phone || '-'}</td>
                                                        <td style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>{(lead.status || 'New')}</td>
                                                        <td style={{ padding: '1rem', fontSize: '0.875rem' }}>
                                                            <div style={{
                                                                display: 'inline-flex',
                                                                alignItems: 'center',
                                                                gap: '6px',
                                                                background: (lead.score || '').includes('HOT') ? 'rgba(239, 68, 68, 0.1)' : (lead.score || '').includes('WARM') ? 'rgba(245, 158, 11, 0.1)' : 'rgba(249, 115, 22, 0.1)',
                                                                color: (lead.score || '').includes('HOT') ? '#ef4444' : (lead.score || '').includes('WARM') ? '#f59e0b' : '#f97316',
                                                                padding: '4px 10px',
                                                                borderRadius: '100px',
                                                                fontSize: '0.75rem',
                                                                fontWeight: 700
                                                            }}>
                                                                {lead.score || 'PENDING'}
                                                            </div>
                                                        </td>
                                                        <td style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>{lead.source || 'Deep Scrape'}</td>
                                                        <td style={{ padding: '1rem', fontSize: '0.875rem' }}>
                                                            {lead.url ? (
                                                                <a
                                                                    href={lead.url}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    style={{
                                                                        display: 'inline-flex',
                                                                        alignItems: 'center',
                                                                        gap: '4px',
                                                                        color: 'var(--accent)',
                                                                        textDecoration: 'none',
                                                                        fontWeight: 500,
                                                                        transition: 'opacity 0.2s',
                                                                    }}
                                                                    onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                                                                    onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                                                                    title={lead.url}
                                                                >
                                                                    <ExternalLink size={14} /> Link
                                                                </a>
                                                            ) : '-'}
                                                        </td>
                                                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                                                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', flexWrap: 'nowrap' }}>
                                                                <button
                                                                    className="btn-secondary"
                                                                    title="Follow Up"
                                                                    style={{ padding: '0.4rem 0.6rem', borderRadius: '6px', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}>
                                                                    Email <Mail size={12} />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </motion.tr>
                                                ))}
                                        </AnimatePresence>
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </main>
            </div>
        </div >
    );
};

export default Dashboard;
