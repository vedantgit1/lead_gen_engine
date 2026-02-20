import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    Zap,
    CheckCircle2,
    Inbox,
    Send,
    Users,
    User,
    Star,
    MessageSquare,
    BarChart,
    Shield,
    Slack,
    Github,
    Twitter,
    Mail,
    MoreHorizontal,
    Layout as LayoutIcon,
    Plus,
    Smile,
    Paperclip,
    Image as ImageIcon,
    Trash2,
    Target,
    BarChart3,
    Search,
    Globe,
    Sparkles
} from 'lucide-react';
import { useGoogleLogin } from '@react-oauth/google';
import { useAuth } from '../contexts/AuthContext';

const Navbar = ({ onLogin }) => (
    <nav className="glass" style={{
        position: 'fixed',
        top: '1.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 3rem)',
        maxWidth: '1200px',
        zIndex: 1000,
        padding: '0.75rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: '100px'
    }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.25rem', fontFamily: 'var(--font-heading)' }}>
            <div style={{ background: 'var(--accent)', padding: '0.35rem', borderRadius: '8px', display: 'flex' }}>
                <Zap size={18} fill="white" color="white" />
            </div>
            LeadGen.AI
        </div>

        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
            <a href="#features" style={{ fontSize: '0.9rem', color: 'var(--foreground)', fontWeight: 500 }}>Features</a>
            <a href="#solutions" style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>Solutions</a>
            <a href="#pricing" style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>Pricing</a>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <button onClick={onLogin} style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600, color: 'var(--foreground)' }}>Login</button>
            <button onClick={onLogin} className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', borderRadius: '100px' }}>Try for Free</button>
        </div>
    </nav>
);

const LogoCloud = () => (
    <div className="logo-cloud" style={{ margin: '4rem 0' }}>
        <div className="logo-track">
            {['TechFlow', 'CloudScale', 'DataNexus', 'AIVision', 'NetPulse', 'CoreLogic'].concat(['TechFlow', 'CloudScale', 'DataNexus', 'AIVision', 'NetPulse', 'CoreLogic']).map((logo, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.1rem', fontWeight: 600, opacity: 0.5, color: 'white', whiteSpace: 'nowrap' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)' }} />
                    {logo}
                </div>
            ))}
        </div>
    </div>
);

const InboxMock = () => (
    <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="glass"
        style={{
            marginTop: '4rem',
            maxWidth: '1000px',
            margin: '4rem auto 0',
            borderRadius: '24px',
            border: '1px solid var(--card-border)',
            overflow: 'hidden',
            boxShadow: '0 40px 100px -20px rgba(0,0,0,0.8)'
        }}
    >
        <div style={{ background: '#0a0a0b', display: 'flex', height: '550px' }}>
            {/* Sidebar */}
            <div style={{ width: '220px', borderRight: '1px solid #1a1a1b', padding: '1.5rem', textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, marginBottom: '2rem' }}>
                    <Zap size={20} color="var(--accent)" /> LeadGen.AI
                </div>
                <button className="btn btn-primary" style={{ width: '100%', marginBottom: '1.5rem', justifyContent: 'flex-start', padding: '0.6rem 1rem', fontSize: '0.85rem' }}>
                    <Plus size={18} /> New Campaign
                </button>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem', background: 'rgba(249, 115, 22, 0.1)', borderRadius: '8px', fontSize: '0.85rem', color: 'var(--accent)' }}>
                        <Inbox size={18} /> Dashboard
                    </div>
                    {['Leads', 'Scrapes', 'Campaigns', 'Settings'].map(item => (
                        <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem', fontSize: '0.85rem', color: '#666' }}>
                            <div style={{ width: '18px' }} /> {item}
                        </div>
                    ))}
                </div>
            </div>
            {/* Content */}
            <div style={{ flex: 1, padding: '1.5rem', textAlign: 'left' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                    <div style={{ background: '#111', borderRadius: '8px', width: '300px', height: '36px', display: 'flex', alignItems: 'center', padding: '0 1rem', fontSize: '0.8rem', color: '#666' }}>
                        Search leads...
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ background: 'rgba(249, 115, 22, 0.1)', color: 'var(--accent)', padding: '4px 12px', borderRadius: '100px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <div style={{ width: '6px', height: '6px', background: 'var(--accent)', borderRadius: '50%' }} /> Active
                        </div>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--accent), #fb923c)' }} />
                    </div>
                </div>
                <div className="glass" style={{ padding: '2rem', minHeight: '380px', border: '1px solid #1a1a1b', borderRadius: '16px' }}>
                    <div style={{ borderBottom: '1px solid #1a1a1b', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Lead Enrichment Result</h3>
                                <div style={{ fontSize: '0.8rem', opacity: 0.4 }}>Prospect: Sarah Chen @ TechFlow</div>
                            </div>
                            <div style={{ background: '#111', padding: '4px 12px', borderRadius: '6px', fontSize: '0.75rem', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                                HOT LEAD
                            </div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <div style={{ flex: 1, background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px' }}>
                            <div style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Intent Score</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>98/100</div>
                        </div>
                        <div style={{ flex: 1, background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px' }}>
                            <div style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Social Fit</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>Strong</div>
                        </div>
                    </div>
                    <p style={{ fontSize: '0.95rem', color: '#888', lineHeight: '1.6' }}>
                        AI Analysis: Sarah recently posted about needing a scaling solution for their outbound team. Her profile matches our ideal customer persona for the Enterprise tier.
                    </p>
                    <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                        <button className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.85rem' }}>Generate Email</button>
                        <button className="btn btn-secondary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.85rem' }}>Save to CRM</button>
                    </div>
                </div>
            </div>
        </div>
    </motion.div>
);

const FeatureSection1 = () => (
    <section style={{ textAlign: 'center', padding: '120px 0' }}>
        <div className="container">
            <div style={{ maxWidth: '800px', margin: '0 auto 5rem' }}>
                <div style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>Our Process</div>
                <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'white' }}>Automate your entire sales funnel</h2>
                <p style={{ color: 'var(--muted-foreground)', fontSize: '1.2rem', opacity: 1 }}>With high-performance scraping, real-time enrichment, and generative AI, your outreach efforts can be scaled to the moon.</p>
            </div>
            <div className="bento-grid">
                {[
                    { icon: Search, title: 'Deep Lead Search', desc: 'Identify your target audience across social platforms and professional networks with precision AI filtering.' },
                    { icon: Target, title: 'AI Enrichment', desc: 'Automatically extract verified emails, phone numbers, and intent data to build highly targeted lists.' },
                    { icon: MessageSquare, title: 'Predictive Outreach', desc: 'Let our AI draft personalized sequences based on prospect behavior and profile analysis.' }
                ].map((f, i) => {
                    const Icon = f.icon;
                    return (
                        <motion.div
                            key={i}
                            whileHover={{ y: -5 }}
                            onMouseMove={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
                                e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
                            }}
                            className="bento-col-4 bento-card glass"
                            style={{ padding: '3.5rem 2.5rem', textAlign: 'left', position: 'relative', overflow: 'hidden' }}
                        >
                            {i === 1 && (
                                <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'var(--accent)', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 800 }}>NEW</div>
                            )}
                            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(249, 115, 22, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', color: 'var(--accent)' }}>
                                <Icon size={28} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{f.title}</h3>
                            <p style={{ fontSize: '1rem', opacity: 0.6, lineHeight: '1.6' }}>{f.desc}</p>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    </section>
);

const FeatureSection2 = () => (
    <section style={{ textAlign: 'center', padding: '120px 0', background: 'rgba(0,0,0,0.2)' }}>
        <div className="container">
            <h2 style={{ fontSize: '3rem', marginBottom: '5rem' }}>Management built for <br /> high-growth teams</h2>
            <div className="bento-grid">
                <div className="bento-col-6 bento-card glass" style={{ padding: '3.5rem', textAlign: 'left' }}>
                    <div style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem' }}>Centralized Control</div>
                    <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Manage all leads in one place</h3>
                    <p style={{ fontSize: '1.1rem', opacity: 0.6, marginBottom: '2.5rem', lineHeight: '1.6' }}>Forget messy spreadsheets. Our unified dashboard gives you a 360° view of your potential deals and their engagement status.</p>
                    <div className="glass" style={{ minHeight: '300px', borderRadius: '16px', background: '#0a0a0c', padding: '1.5rem', border: '1px solid #1a1a1b' }}>
                        {[
                            { name: 'Sarah Miller', email: 'sarah@nexa.io', status: 'Enriched' },
                            { name: 'David Chen', email: 'd.chen@scaleup.com', status: 'Enriching...' },
                            { name: 'Jessica Bell', email: 'jess@cloudone.co', status: 'Enriched' },
                            { name: 'Ryan Watts', email: 'ryan@innovate.ai', status: 'Pending' }
                        ].map((lead, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid #1a1a1b', background: i === 1 ? 'rgba(249, 115, 22, 0.03)' : 'transparent', borderRadius: i === 1 ? '8px' : '0' }}>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: '#666' }}>{lead.name.charAt(0)}</div>
                                    <div style={{ textAlign: 'left' }}>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#eee' }}>{lead.name}</div>
                                        <div style={{ fontSize: '0.7rem', color: '#555' }}>{lead.email}</div>
                                    </div>
                                </div>
                                <div style={{
                                    padding: '4px 10px',
                                    borderRadius: '100px',
                                    fontSize: '0.7rem',
                                    background: lead.status === 'Enriched' ? 'rgba(16, 185, 129, 0.1)' : lead.status === 'Enriching...' ? 'rgba(249, 115, 22, 0.1)' : 'rgba(255,255,255,0.05)',
                                    color: lead.status === 'Enriched' ? '#10b981' : lead.status === 'Enriching...' ? 'var(--accent)' : '#666',
                                    border: lead.status === 'Enriched' ? '1px solid rgba(16, 185, 129, 0.2)' : 'none'
                                }}>
                                    {lead.status}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bento-col-6 bento-card glass" style={{ padding: '3.5rem', textAlign: 'left' }}>
                    <div style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '1rem' }}>AI Generation</div>
                    <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Accelerated sequence drafting</h3>
                    <p style={{ fontSize: '1.1rem', opacity: 0.6, marginBottom: '2.5rem', lineHeight: '1.6' }}>Harness the power of GPT-4o to write hyper-personalized emails that convert at 3x the industry standard for cold outreach.</p>
                    <div className="glass" style={{ minHeight: '300px', borderRadius: '16px', background: '#0a0a0c', padding: '2rem', textAlign: 'left', border: '1px solid #1a1a1b', fontFamily: 'monospace' }}>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }} />
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }} />
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }} />
                        </div>
                        <div style={{ fontSize: '0.9rem' }}>
                            <div style={{ color: 'var(--accent)', fontWeight: 600, marginBottom: '1rem' }}>&gt; Initializing GPT-4o Agent...</div>
                            <div style={{ marginBottom: '0.5rem', color: '#555' }}>&gt; Analyzing Sarah Chen's profile...</div>
                            <div style={{ marginBottom: '1rem', color: '#555' }}>&gt; Draft generated successfully.</div>
                            <div style={{ color: '#eee', lineHeight: '1.6', background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px', borderLeft: '2px solid var(--accent)' }}>
                                <span style={{ color: 'var(--accent)' }}>Subject:</span> Scaling TechFlow with AI<br /><br />
                                Hi Sarah, I noticed your post about outbound growth at TechFlow. We've built an engine that perfectly aligns with...
                                <motion.span
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.8, repeat: Infinity }}
                                    style={{ display: 'inline-block', width: '8px', height: '16px', background: 'var(--accent)', marginLeft: '4px', verticalAlign: 'middle' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Testimonials = () => (
    <section style={{ padding: '120px 0', textAlign: 'center' }}>
        <div className="container">
            <div style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '1rem' }}>Customer Stories</div>
            <h2 style={{ fontSize: '3rem', marginBottom: '5rem' }}>Loved by performance marketers</h2>
            <div className="bento-grid">
                {[
                    { name: 'Sarah Miller', role: 'Head of Growth, Nexa', text: 'LeadGen.AI transformed our outbound. We went from manual grinding to a fully automated pipeline in days.' },
                    { name: 'David Chen', role: 'Founder, ScaleUp', text: 'The lead enrichment is scarily accurate. It finds data points that even the most expensive tools miss.' },
                    { name: 'Jessica Bell', role: 'VP Sales, CloudOne', text: 'Our response rates jumped from 2% to 15% after using the AI-personalized opening lines.' },
                    { name: 'Ryan Watts', role: 'CEO, Innovate', text: 'The interface is stunning and the results are even better. Best investment we made this year.' }
                ].map((t, i) => (
                    <div key={i} className="bento-col-3 bento-card glass" style={{ padding: '2rem', textAlign: 'left', minHeight: '280px', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #f97316, #fb923c)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, flexShrink: 0 }}>{t.name.charAt(0)}</div>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{t.name}</div>
                                <div style={{ fontSize: '0.75rem', opacity: 0.5 }}>{t.role}</div>
                            </div>
                        </div>
                        <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '1.5rem', lineHeight: '1.6', flex: 1 }}>"{t.text}"</p>
                        <div style={{ display: 'flex', gap: '4px', color: '#ffbd2e', marginTop: 'auto' }}>
                            {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} fill="#ffbd2e" />)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const Integrations = () => (
    <section style={{ padding: '120px 0', textAlign: 'center', background: 'radial-gradient(ellipse at 50% 50%, rgba(249, 115, 22, 0.05) 0%, transparent 70%)' }}>
        <div className="container">
            <h2 style={{ fontSize: '3rem', marginBottom: '5rem' }}>Fits perfectly into <br /> your stack</h2>
            <div style={{ position: 'relative', height: 'clamp(300px, 50vh, 450px)', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: '600px', margin: '0 auto' }}>
                <div style={{
                    width: 'clamp(80px, 15vw, 120px)',
                    height: 'clamp(80px, 15vw, 120px)',
                    background: 'var(--accent)',
                    borderRadius: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 50px rgba(249, 115, 22, 0.4)',
                    zIndex: 2,
                    position: 'relative'
                }}>
                    <Zap size={40} color="white" fill="white" />
                </div>
                {[Slack, Github, Twitter, Mail, Target, Users].map((Icon, i) => (
                    <motion.div
                        key={i}
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 25 + i * 5, repeat: Infinity, ease: "linear" }}
                        style={{
                            position: 'absolute',
                            width: 'clamp(280px, 60vw, 500px)',
                            height: 'clamp(280px, 60vw, 500px)',
                            pointerEvents: 'none'
                        }}
                    >
                        <div style={{
                            position: 'absolute',
                            top: '0',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: 'clamp(40px, 8vw, 56px)',
                            height: 'clamp(40px, 8vw, 56px)',
                            borderRadius: '12px',
                            background: '#0a0a0b',
                            border: '1px solid rgba(255,255,255,0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            pointerEvents: 'auto',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                        }}>
                            <Icon size={20} color="var(--accent)" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

const LandingPage = () => {
    const { login } = useAuth();

    // We can't use useGoogleLogin directly because we need the credential (JWT) 
    // to decode user email/name. useGoogleLogin with flow='implicit' gives an access token.
    // However, if we need the identity token, it's easier to use the standard Google Identity services
    // Wait, the new @react-oauth/google's useGoogleLogin returns an access token. 
    // Let's use it and fetch user info.
    const handleSignIn = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                    headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
                });
                const userInfo = await res.json();

                // store user info in context
                login(userInfo);
            } catch (err) {
                console.error("Failed to fetch user info", err);
            }
        },
        onError: () => console.log('Login Failed'),
    });

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)', overflowX: 'hidden', position: 'relative' }}>
            <div className="bg-gradient-mesh" style={{ opacity: 0.4 }} />
            <Navbar onLogin={handleSignIn} />

            {/* Hero Section */}
            <section style={{ paddingTop: '200px', paddingBottom: '100px', position: 'relative', textAlign: 'center' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                    >
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.6rem 1.2rem',
                            borderRadius: '100px',
                            background: 'rgba(249, 115, 22, 0.1)',
                            border: '1px solid rgba(249, 115, 22, 0.2)',
                            marginBottom: '2.5rem',
                            color: 'var(--accent)',
                            fontSize: '0.85rem',
                            fontWeight: 600
                        }}>
                            <Sparkles size={14} /> Reimagining Outbound for 2026
                        </div>
                        <h1 className="text-gradient" style={{ fontSize: 'clamp(3rem, 7vw, 5rem)', maxWidth: '1000px', margin: '0 auto 2rem', lineHeight: 1.1, textAlign: 'center' }}>
                            Increasing your leads, <br />meetings and deals
                        </h1>
                        <p style={{ maxWidth: '650px', margin: '0 auto 3.5rem', color: 'var(--muted-foreground)', fontSize: '1.25rem', lineHeight: 1.6, textAlign: 'center' }}>
                            Unlock the potential to captivate, engage, and convert your audience like never before with our enterprise-grade outreach engine.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
                            <button onClick={handleSignIn} className="btn btn-primary" style={{ padding: '1rem 2.8rem', borderRadius: '100px', fontSize: '1.1rem' }}>
                                Start Growing Now <ArrowRight size={20} />
                            </button>
                            <button className="btn btn-secondary" style={{ padding: '1rem 2.8rem', borderRadius: '100px', fontSize: '1.1rem' }}>
                                Book a Demo
                            </button>
                        </div>
                    </motion.div>

                    <InboxMock />
                </div>
            </section>

            <LogoCloud />
            <FeatureSection1 />
            <FeatureSection2 />
            <Integrations />
            <Testimonials />

            {/* Final CTA */}
            <section style={{ padding: '140px 0', textAlign: 'center' }}>
                <div className="container" style={{ position: 'relative' }}>
                    <div className="glass" style={{
                        background: 'linear-gradient(135deg, var(--accent) 0%, #c2410c 100%)',
                        padding: '7rem 3rem',
                        borderRadius: '48px',
                        position: 'relative',
                        overflow: 'hidden',
                        border: 'none',
                        boxShadow: '0 30px 60px -12px rgba(249, 115, 22, 0.4)'
                    }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.15, background: 'radial-gradient(circle at 10% 10%, white 0%, transparent 60%)' }} />
                        <h2 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '3.5rem', letterSpacing: '-0.02em', position: 'relative', zIndex: 1 }}>Ready to transform your strategy?</h2>
                        <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '600px', margin: '0 auto 3.5rem', fontSize: '1.25rem', position: 'relative', zIndex: 1 }}>Join 2,000+ sales teams who are winning more deals every single day with LeadGen.AI.</p>
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <button onClick={handleSignIn} className="btn" style={{ background: 'white', color: 'var(--accent)', padding: '1.25rem 3.5rem', borderRadius: '100px', fontWeight: 700, fontSize: '1.1rem', display: 'inline-block', border: 'none', cursor: 'pointer' }}>
                                Join the Waitlist
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <footer style={{ padding: '100px 0 50px', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(5,5,5,0.8)' }}>
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5rem', textAlign: 'left' }}>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>
                                <div style={{ background: 'var(--accent)', padding: '0.35rem', borderRadius: '8px', display: 'flex' }}>
                                    <Zap size={22} fill="white" color="white" />
                                </div>
                                LeadGen.AI
                            </div>
                            <p style={{ color: '#666', maxWidth: '300px', lineHeight: '1.6' }}>The world's most powerful AI-driven lead generation and outbound engine for high-growth teams.</p>
                        </div>
                        <div style={{ display: 'flex', gap: '6rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'white' }}>Product</span>
                                <a href="#" style={{ color: '#666', fontSize: '0.9rem', textDecoration: 'none' }}>Features</a>
                                <a href="#" style={{ color: '#666', fontSize: '0.9rem', textDecoration: 'none' }}>Pricing</a>
                                <a href="#" style={{ color: '#666', fontSize: '0.9rem', textDecoration: 'none' }}>Integrations</a>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'white' }}>Company</span>
                                <a href="#" style={{ color: '#666', fontSize: '0.9rem', textDecoration: 'none' }}>About Us</a>
                                <a href="#" style={{ color: '#666', fontSize: '0.9rem', textDecoration: 'none' }}>Blog</a>
                                <a href="#" style={{ color: '#666', fontSize: '0.9rem', textDecoration: 'none' }}>Careers</a>
                            </div>
                        </div>
                    </div>
                    <div style={{ padding: '2.5rem 0 0', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', color: '#444', fontSize: '0.85rem' }}>
                        <div>© 2026 LeadGen.AI Inc. All rights reserved.</div>
                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <Twitter size={20} />
                            <Github size={20} />
                            <Slack size={20} />
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
