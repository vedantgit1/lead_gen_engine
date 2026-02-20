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
    Layout,
    Plus,
    Smile,
    Paperclip,
    Image as ImageIcon,
    Trash2
} from 'lucide-react';

const Navbar = () => (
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.25rem' }}>
            <div style={{ background: 'var(--accent)', padding: '0.35rem', borderRadius: '50%', display: 'flex' }}>
                <Zap size={18} fill="white" color="white" />
            </div>
            Mailify
        </div>

        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
            <a href="#features" style={{ fontSize: '0.9rem', color: 'var(--foreground)', fontWeight: 500 }}>Home</a>
            <a href="#about" style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>About</a>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>
                Blog <ArrowRight size={14} style={{ transform: 'rotate(90deg)' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>
                Pages <ArrowRight size={14} style={{ transform: 'rotate(90deg)' }} />
            </div>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link to="/dashboard" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Log In</Link>
            <Link to="/dashboard" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', borderRadius: '100px' }}>Sign up</Link>
        </div>
    </nav>
);

const LogoCloud = () => (
    <div className="logo-cloud">
        <div className="logo-track">
            {['EnergyPlus', 'Daewoo', 'Saasio', 'LAVAZA', 'UPLIFT', 'Empower'].concat(['EnergyPlus', 'Daewoo', 'Saasio', 'LAVAZA', 'UPLIFT', 'Empower']).map((logo, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.25rem', fontWeight: 700, opacity: 0.6, color: 'white' }}>
                    {logo === 'LAVAZA' ? <Zap size={24} /> : logo === 'UPLIFT' ? <Layout size={24} /> : <Users size={24} />}
                    {logo}
                </div>
            ))}
        </div>
    </div>
);

const InboxMock = () => (
    <div className="glass" style={{
        marginTop: '4rem',
        maxWidth: '1000px',
        margin: '4rem auto 0',
        borderRadius: '24px',
        border: '1px solid var(--card-border)',
        overflow: 'hidden',
        boxShadow: '0 40px 100px -20px rgba(0,0,0,0.8)'
    }}>
        <div style={{ background: '#0a0a0b', display: 'flex', height: '600px' }}>
            {/* Sidebar */}
            <div style={{ width: '220px', borderRight: '1px solid #1a1a1b', padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700, marginBottom: '2rem' }}>
                    <Zap size={20} color="var(--accent)" /> Mailify
                </div>
                <button className="btn btn-primary" style={{ width: '100%', marginBottom: '1.5rem', justifyContent: 'flex-start', padding: '0.6rem 1rem' }}>
                    <Plus size={18} /> Compose
                </button>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem', background: '#111', borderRadius: '8px', fontSize: '0.85rem' }}>
                        <Inbox size={18} color="var(--accent)" /> Inbox
                    </div>
                    {['Starred', 'Snoozed', 'Sent', 'Drafts'].map(item => (
                        <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem', fontSize: '0.85rem', color: '#666' }}>
                            <div style={{ width: '18px' }} /> {item}
                        </div>
                    ))}
                </div>
            </div>
            {/* Content */}
            <div style={{ flex: 1, padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                    <div style={{ background: '#111', borderRadius: '8px', width: '300px', height: '36px', display: 'flex', alignItems: 'center', padding: '0 1rem', fontSize: '0.8rem', color: '#666' }}>
                        Search in mail
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '2px 10px', borderRadius: '100px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <div style={{ width: '6px', height: '6px', background: '#10b981', borderRadius: '50%' }} /> Active
                        </div>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#222' }} />
                    </div>
                </div>
                <div className="glass" style={{ padding: '2rem', minHeight: '400px', border: '1px solid #1a1a1b' }}>
                    <div style={{ borderBottom: '1px solid #1a1a1b', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Meeting Point <span style={{ fontSize: '0.8rem', opacity: 0.4 }}>Inbox</span></h3>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ width: '40px', height: '40px', background: 'var(--accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Zap size={20} color="white" />
                            </div>
                            <div>
                                <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Scarlytemplates</div>
                                <div style={{ fontSize: '0.75rem', opacity: 0.4 }}>to me</div>
                            </div>
                        </div>
                    </div>
                    <p style={{ fontSize: '1rem', color: '#888', lineHeight: '1.6' }}>
                        Hi, try my FREE 2021 gmail template mockup design!<br /><br />
                        Do you like mockups like these? Well more soon to come!
                    </p>
                    <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                        <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Reply</button>
                        <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Forward</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const FeatureSection1 = () => (
    <section style={{ textAlign: 'center', padding: '100px 0' }}>
        <div className="container">
            <div style={{ maxWidth: '800px', margin: '0 auto 4rem' }}>
                <h2 style={{ marginBottom: '1.5rem' }}>A cold email drip campaign is an easy method to implement</h2>
                <p style={{ color: 'var(--muted-foreground)' }}>With infinite email sending accounts and warmup, a b2b lead database, and generative AI, your outreach efforts can be instantly scaled.</p>
            </div>
            <div className="bento-grid">
                {[
                    { icon: Users, title: 'Select the audience', desc: 'Create manually, use a contact form, or import bulk prospects using CSV or using Google Drive spreadsheets.' },
                    { icon: MessageSquare, title: 'Write unique message', desc: 'Maximize your open & reply rate making every email stand with a personalization. Create your own attributes.' },
                    { icon: Zap, title: 'Turn on automation', desc: 'Wake up each day to find leads, directly in your inbox, by building a predictable pipeline. We take prospects who replied.' }
                ].map((f, i) => (
                    <div key={i} className="bento-card glass" style={{ padding: '2.5rem', textAlign: 'left' }}>
                        <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', color: 'var(--accent)' }}>
                            <f.icon size={28} />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{f.title}</h3>
                        <p style={{ fontSize: '1rem', opacity: 0.6 }}>{f.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const FeatureSection2 = () => (
    <section style={{ textAlign: 'center', padding: '100px 0' }}>
        <div className="container">
            <h2 style={{ marginBottom: '4rem' }}>One cold email software that help <br /> you to manage all the clients</h2>
            <div className="bento-grid">
                <div className="bento-card-large glass" style={{ padding: '3rem', textAlign: 'left', background: 'linear-gradient(180deg, rgba(12,12,12,0.7) 0%, rgba(20,20,20,0.7) 100%)' }}>
                    <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Streamline Your Client Management Effortlessly</h3>
                    <p style={{ fontSize: '1.125rem', opacity: 0.6, marginBottom: '2.5rem' }}>With our comprehensive "All Clients in One Place" feature, managing your client base becomes a breeze. Our platform centralizes all your client details.</p>
                    <div className="glass" style={{ height: '300px', borderRadius: '12px', background: '#000' }}>
                        {/* Simple list mock */}
                        <div style={{ padding: '1.5rem' }}>
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #111' }}>
                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <div style={{ width: '24px', height: '24px', borderRadius: '4px', background: i % 2 === 0 ? '#ff4d4d' : '#4d9eff' }} />
                                        <div style={{ width: '80px', height: '10px', background: '#222', borderRadius: '10px', marginTop: '7px' }} />
                                    </div>
                                    <div style={{ width: '60px', height: '10px', background: '#222', borderRadius: '10px', marginTop: '7px' }} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="bento-card-large glass" style={{ padding: '3rem', textAlign: 'left', background: 'linear-gradient(180deg, rgba(12,12,12,0.7) 0%, rgba(20,20,20,0.7) 100%)' }}>
                    <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Accelerate Your Workflow with AI-Powered Generation</h3>
                    <p style={{ fontSize: '1.125rem', opacity: 0.6, marginBottom: '2.5rem' }}>Our platform harnesses the power of artificial intelligence to streamline and expedite the email generation process, empowering you to craft compelling, personalized emails.</p>
                    <div className="glass" style={{ height: '300px', borderRadius: '12px', background: '#000', padding: '1.5rem' }}>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f56' }} />
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffbd2e' }} />
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#27c93f' }} />
                        </div>
                        <div style={{ color: '#666', fontSize: '0.85rem' }}>
                            <div style={{ marginBottom: '0.5rem' }}>To: sarah@company.com</div>
                            <div style={{ marginBottom: '1rem', borderBottom: '1px solid #111', paddingBottom: '0.5rem' }}>Subject: Quick Question</div>
                            <div style={{ opacity: 0.8 }}>Hey Sarah, I noticed you were using...</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Testimonials = () => (
    <section style={{ padding: '100px 0', textAlign: 'center' }}>
        <div className="container">
            <h2 style={{ marginBottom: '4rem' }}>Mailify is loved by <br /> thousands of users</h2>
            <div className="bento-grid">
                {[
                    { name: 'Juan Lawson', role: 'CTO, NexGenTech', text: 'Experience excellence with our top-notch service! Our campaigns stand out in crowded inboxes.' },
                    { name: 'Jerome Chase', role: 'Principal, TechVision', text: 'Empower your lead generation with this unparalleled cold mail service! It serves as a dynamic powerhouse.' },
                    { name: 'Kasey Weiss', role: 'CEO, TurboInnovate', text: 'Lead gen game-changer! Our outreach strategy saw significant impact with the personalized approach.' },
                    { name: 'Craig Drake', role: 'Founder, BoldTech', text: 'Elevate lead generation with our unparalleled cold mail service—a dynamic powerhouse delivering results.' }
                ].map((t, i) => (
                    <div key={i} className="bento-card glass" style={{ padding: '2rem', textAlign: 'left' }}>
                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#222' }} />
                            <div>
                                <div style={{ fontWeight: 700 }}>{t.name}</div>
                                <div style={{ fontSize: '0.8rem', opacity: 0.4 }}>{t.role}</div>
                            </div>
                        </div>
                        <p style={{ fontSize: '0.95rem', opacity: 0.8, marginBottom: '1.5rem', lineHeight: '1.6' }}>"{t.text}"</p>
                        <div style={{ display: 'flex', gap: '4px', color: '#ffbd2e' }}>
                            {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} fill="#ffbd2e" />)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const Integrations = () => (
    <section style={{ padding: '100px 0', textAlign: 'center', background: 'radial-gradient(50% 50% at 50% 50%, rgba(255, 77, 77, 0.05) 0%, transparent 100%)' }}>
        <div className="container">
            <h2 style={{ marginBottom: '4rem' }}>Mailify integrates with your <br /> favourite software</h2>
            <div style={{ position: 'relative', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '100px', height: '100px', background: 'var(--accent)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Zap size={48} color="white" />
                </div>
                {[Slack, Github, Twitter, Mail, ArrowRight, Users].map((Icon, i) => (
                    <div key={i} style={{
                        position: 'absolute',
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--card-border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: `rotate(${i * 60}deg) translateY(-150px) rotate(-${i * 60}deg)`
                    }}>
                        <Icon size={24} />
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const LandingPage = () => {
    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)', overflowX: 'hidden' }}>
            <Navbar />

            {/* Hero Section */}
            <section style={{ paddingTop: '180px', paddingBottom: '100px', position: 'relative', textAlign: 'center' }}>
                <div style={{
                    position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                    width: '100vw', height: '1000px', background: 'radial-gradient(circle at 50% 30%, var(--purple-glow) 0%, transparent 50%)',
                    zIndex: -1, pointerEvents: 'none'
                }} />
                <div className="container">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <h1 className="text-gradient" style={{ maxWidth: '900px', margin: '0 auto 2rem' }}>
                            Increasing your leads, meetings and deals
                        </h1>
                        <p style={{ maxWidth: '600px', margin: '0 auto 3rem', color: 'var(--muted-foreground)' }}>
                            Unlock the potential to captivate, engage, and convert your audience like never before with our enterprise-grade outreach engine.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
                            <Link to="/dashboard" className="btn btn-primary" style={{ padding: '0.8rem 2rem', borderRadius: '100px' }}>
                                Build Your List <ArrowRight size={18} />
                            </Link>
                            <button className="btn btn-secondary" style={{ padding: '0.8rem 2rem', borderRadius: '100px' }}>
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
            <section style={{ padding: '120px 0', textAlign: 'center' }}>
                <div className="container glass" style={{ background: 'linear-gradient(135deg, var(--accent) 0%, #ff8080 100%)', padding: '6rem 3rem', borderRadius: '48px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.1, background: 'radial-gradient(circle at 10% 10%, white 0%, transparent 50%)' }} />
                    <h2 style={{ color: 'white', marginBottom: '1.5rem' }}>Ready to transform your email strategy?</h2>
                    <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>Join the elite team of sales development representatives who are winning more deals every single day.</p>
                    <Link to="/dashboard" className="btn" style={{ background: 'white', color: 'var(--accent)', padding: '1rem 2.5rem', borderRadius: '100px', fontWeight: 700 }}>
                        Get Started Free
                    </Link>
                </div>
            </section>

            <footer style={{ padding: '80px 0 40px', borderTop: '1px solid var(--card-border)', background: '#020202' }}>
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.5rem' }}>
                            <div style={{ background: 'var(--accent)', padding: '0.35rem', borderRadius: '50%', display: 'flex' }}>
                                <Zap size={22} fill="white" color="white" />
                            </div>
                            Mailify
                        </div>
                        <div style={{ display: 'flex', gap: '4rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <span style={{ fontWeight: 700 }}>Product</span>
                                <a href="#" style={{ color: '#666' }}>Features</a>
                                <a href="#" style={{ color: '#666' }}>Pricing</a>
                                <a href="#" style={{ color: '#666' }}>Integrations</a>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <span style={{ fontWeight: 700 }}>Company</span>
                                <a href="#" style={{ color: '#666' }}>About Us</a>
                                <a href="#" style={{ color: '#666' }}>Blog</a>
                                <a href="#" style={{ color: '#666' }}>Careers</a>
                            </div>
                        </div>
                    </div>
                    <div style={{ padding: '2rem 0', borderTop: '1px solid #111', display: 'flex', justifyContent: 'space-between', color: '#444', fontSize: '0.85rem' }}>
                        <div>© 2026 Mailify Inc. All rights reserved.</div>
                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <Twitter size={18} />
                            <Github size={18} />
                            <Slack size={18} />
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
