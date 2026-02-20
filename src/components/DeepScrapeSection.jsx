import React, { useState, useMemo } from 'react';
import {
    Search,
    MapPin,
    Briefcase,
    Globe,
    Instagram,
    Facebook,
    Twitter,
    Linkedin,
    Rocket,
    Clock,
    CheckCircle2,
    AlertCircle,
    Play,
    Terminal
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Country, State, City } from 'country-state-city';

// Reusing UI components
const PlatformCard = ({ icon: Icon, name, active, onClick }) => (
    <div
        onClick={onClick}
        className={active ? 'glass' : 'glass-hover'}
        style={{
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            borderRadius: '16px',
            cursor: 'pointer',
            border: active ? '2px solid var(--accent)' : '1px solid var(--card-border)',
            background: active ? 'rgba(255, 77, 77, 0.1)' : 'rgba(255,255,255,0.02)',
            transition: 'all 0.2s',
            color: active ? 'white' : 'var(--muted-foreground)',
            minWidth: '120px'
        }}
    >
        <Icon size={32} color={active ? 'var(--accent)' : 'currentColor'} />
        <span style={{ fontSize: '0.9rem', fontWeight: active ? 600 : 400 }}>{name}</span>
    </div>
);

const FormSelect = ({ label, value, onChange, options = [], disabled, placeholder = "Select..." }) => (
    <div style={{ marginBottom: '1.25rem', flex: 1 }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>{label}</label>
        <div style={{ position: 'relative' }}>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
                style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: '12px',
                    background: 'rgba(0,0,0,0.4)',
                    border: '1px solid var(--card-border)',
                    color: disabled ? '#666' : 'white',
                    fontSize: '0.95rem',
                    outline: 'none',
                    cursor: disabled ? 'not-allowed' : 'pointer',
                    appearance: 'none'
                }}
            >
                <option value="">{placeholder}</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label || opt.name}
                    </option>
                ))}
            </select>
            <div style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#666' }}>
                ▼
            </div>
        </div>
    </div>
);

const DeepScrapeSection = ({ onLaunchScrape }) => {
    const [platform, setPlatform] = useState('linkedin');
    const [industry, setIndustry] = useState('');
    const [roles, setRoles] = useState([]);

    // Location State
    const [selectedCountry, setSelectedCountry] = useState('');
    const [selectedState, setSelectedState] = useState('');
    const [selectedCity, setSelectedCity] = useState('');

    const [logs, setLogs] = useState([
        { time: '10:42 AM', type: 'info', msg: 'System initialized. Ready for task.' }
    ]);

    // Dropdown Options
    const countries = useMemo(() => Country.getAllCountries().map(c => ({ label: c.name, value: c.isoCode })), []);
    const states = useMemo(() => selectedCountry ? State.getStatesOfCountry(selectedCountry).map(s => ({ label: s.name, value: s.isoCode })) : [], [selectedCountry]);
    const cities = useMemo(() => selectedCountry && selectedState ? City.getCitiesOfState(selectedCountry, selectedState).map(c => ({ label: c.name, value: c.name })) : [], [selectedCountry, selectedState]);

    const industries = [
        { label: 'E-commerce', value: 'ecommerce' },
        { label: 'SaaS / Tech', value: 'saas' },
        { label: 'Real Estate', value: 'real_estate' },
        { label: 'Marketing Agency', value: 'marketing_agency' },
        { label: 'Healthcare', value: 'healthcare' },
        { label: 'Finance', value: 'finance' },
        { label: 'Manufacturing', value: 'manufacturing' },
        { label: 'Recruiting', value: 'recruiting' },
    ];

    const commonRoles = [
        'CEO', 'Founder', 'Owner', 'Chairman', 'VP Sales', 'VP Marketing', 'Head of Growth', 'CTO', 'Director'
    ];

    const toggleRole = (role) => {
        if (roles.includes(role)) {
            setRoles(roles.filter(r => r !== role));
        } else {
            setRoles([...roles, role]);
        }
    };

    const handleLaunch = () => {
        const config = {
            platform,
            industry,
            roles,
            location: {
                country: countries.find(c => c.value === selectedCountry)?.label,
                state: states.find(s => s.value === selectedState)?.label,
                city: selectedCity
            },
            timestamp: new Date().toISOString()
        };

        // Add log
        setLogs(prev => [
            { time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), type: 'success', msg: `Launched scraping task for ${platform.toUpperCase()}` },
            ...prev
        ]);

        if (onLaunchScrape) {
            onLaunchScrape(config);
        }
    };

    return (
        <div style={{ display: 'flex', gap: '2rem', height: '100%', overflow: 'hidden' }}>
            {/* Left Column: Configuration */}
            <div style={{ flex: 2, overflowY: 'auto', paddingRight: '1rem' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        DeepScrape <span style={{ fontSize: '0.8rem', background: 'var(--accent)', padding: '0.2rem 0.6rem', borderRadius: '100px', verticalAlign: 'middle' }}>V2.0</span>
                    </h1>
                    <p style={{ color: 'var(--muted-foreground)' }}>Configure and launch high-volume, AI-powered extraction tasks.</p>
                </div>

                <div className="glass" style={{ padding: '2rem', borderRadius: '24px', border: '1px solid var(--card-border)', marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Globe size={20} color="var(--accent)" /> 1. Select Platform
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                        <PlatformCard icon={Linkedin} name="LinkedIn" active={platform === 'linkedin'} onClick={() => setPlatform('linkedin')} />
                        <PlatformCard icon={Instagram} name="Instagram" active={platform === 'instagram'} onClick={() => setPlatform('instagram')} />
                        <PlatformCard icon={Facebook} name="Facebook" active={platform === 'facebook'} onClick={() => setPlatform('facebook')} />
                        <PlatformCard icon={Twitter} name="Twitter/X" active={platform === 'twitter'} onClick={() => setPlatform('twitter')} />
                    </div>

                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Briefcase size={20} color="var(--accent)" /> 2. Define Target
                    </h3>
                    <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <FormSelect
                            label="Target Industry"
                            value={industry}
                            onChange={setIndustry}
                            options={industries}
                            placeholder="Select Industry"
                        />
                    </div>
                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.75rem', fontSize: '0.85rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>Target Roles</label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                            {commonRoles.map(role => (
                                <div
                                    key={role}
                                    onClick={() => toggleRole(role)}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        borderRadius: '100px',
                                        border: roles.includes(role) ? '1px solid var(--accent)' : '1px solid var(--card-border)',
                                        background: roles.includes(role) ? 'rgba(255, 77, 77, 0.1)' : 'rgba(255,255,255,0.02)',
                                        color: roles.includes(role) ? 'white' : 'var(--muted-foreground)',
                                        fontSize: '0.85rem',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        fontWeight: roles.includes(role) ? 600 : 400
                                    }}
                                >
                                    {role}
                                </div>
                            ))}
                        </div>
                    </div>

                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <MapPin size={20} color="var(--accent)" /> 3. Geotargeting
                    </h3>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <FormSelect
                            label="Country"
                            value={selectedCountry}
                            onChange={(val) => { setSelectedCountry(val); setSelectedState(''); setSelectedCity(''); }}
                            options={countries}
                            placeholder="Select Country"
                        />
                        <FormSelect
                            label="State / Region"
                            value={selectedState}
                            onChange={(val) => { setSelectedState(val); setSelectedCity(''); }}
                            options={states}
                            disabled={!selectedCountry}
                            placeholder={selectedCountry ? "Select State" : "-"}
                        />
                        <FormSelect
                            label="City (Optional)"
                            value={selectedCity}
                            onChange={setSelectedCity}
                            options={cities}
                            disabled={!selectedState}
                            placeholder={selectedState ? "Select City" : "-"}
                        />
                    </div>

                    <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                            onClick={handleLaunch}
                            className="btn btn-primary"
                            style={{
                                borderRadius: '12px',
                                padding: '1rem 3rem',
                                fontSize: '1rem',
                                fontWeight: 700,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                boxShadow: '0 0 30px rgba(255, 77, 77, 0.2)'
                            }}
                            disabled={!industry || roles.length === 0 || !selectedCountry}
                        >
                            <Rocket size={20} /> Launch DeepScrape Engine
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Column: Status & Logs */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                {/* Console / Logs */}
                <div className="glass" style={{ flex: 1, borderRadius: '24px', border: '1px solid var(--card-border)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--card-border)', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Terminal size={18} color="var(--muted-foreground)" />
                        <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Live Execution Logs</span>
                    </div>
                    <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', fontFamily: 'monospace', fontSize: '0.85rem' }}>
                        {logs.map((log, i) => (
                            <div key={i} style={{ marginBottom: '0.75rem', display: 'flex', gap: '1rem' }}>
                                <span style={{ color: 'var(--muted-foreground)' }}>[{log.time}]</span>
                                <span style={{ color: log.type === 'success' ? '#10b981' : log.type === 'error' ? '#ef4444' : '#e5e7eb' }}>
                                    {log.type === 'success' && '✓ '}
                                    {log.msg}
                                </span>
                            </div>
                        ))}
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '1rem', opacity: 0.5 }}>
                            <span className="loader" style={{ width: '10px', height: '10px', border: '2px solid var(--accent)', borderBottomColor: 'transparent', borderRadius: '50%', display: 'inline-block', animation: 'spin 1s linear infinite' }}></span>
                            Wait for command...
                        </div>
                    </div>
                </div>

                {/* Recent Tasks */}
            </div>

            <style>{`
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default DeepScrapeSection;
