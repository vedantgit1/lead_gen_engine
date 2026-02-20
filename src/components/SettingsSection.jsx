import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Save, PhoneCall, Key, Hash, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

const SettingsSection = () => {
    const [vapiApiKey, setVapiApiKey] = useState('');
    const [vapiPhoneNumberId, setVapiPhoneNumberId] = useState('');
    const [vapiAssistantId, setVapiAssistantId] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const loadSettings = async () => {
            try {
                // Assuming a single-user system for now, or match auth if it exists
                const { data: sessionInfo } = await supabase.auth.getSession();
                const userId = sessionInfo?.session?.user?.id || 'default_user';

                const { data, error } = await supabase
                    .from('user_settings')
                    .select('*')
                    .eq('id', userId)
                    .single();

                if (data) {
                    setVapiApiKey(data.vapi_api_key || '');
                    setVapiPhoneNumberId(data.vapi_phone_number_id || '');
                    setVapiAssistantId(data.vapi_assistant_id || '');
                }
            } catch (err) {
                console.error("Failed to load settings from Supabase", err);
            }
        };
        loadSettings();
    }, []);

    const handleSave = async () => {
        setIsSaving(true);
        setMessage('');
        try {
            const { data: sessionInfo } = await supabase.auth.getSession();
            const userId = sessionInfo?.session?.user?.id || 'default_user';

            const { error } = await supabase
                .from('user_settings')
                .upsert({
                    id: userId,
                    vapi_api_key: vapiApiKey,
                    vapi_phone_number_id: vapiPhoneNumberId,
                    vapi_assistant_id: vapiAssistantId,
                    updated_at: new Date().toISOString()
                });

            if (error) throw error;
            setMessage('Settings saved successfully to Supabase!');
        } catch (err) {
            console.error("Error saving settings", err);
            setMessage('Error saving settings. Please ensure user_settings table exists.');
        } finally {
            setIsSaving(false);
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}
        >
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem' }}>Settings</h1>
                <p style={{ color: 'var(--muted-foreground)' }}>Configure third-party integrations and API keys.</p>
            </div>

            <div className="glass" style={{ padding: '2rem', borderRadius: '16px', border: '1px solid var(--card-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
                    <div style={{ background: 'rgba(255, 77, 77, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                        <PhoneCall size={20} color="var(--accent)" />
                    </div>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Vapi Outbound Calling</h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                            <Key size={14} /> Vapi Private API Key
                        </label>
                        <input
                            type="password"
                            className="text-input"
                            placeholder="sk-..."
                            value={vapiApiKey}
                            onChange={(e) => setVapiApiKey(e.target.value)}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--card-border)', color: 'white' }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                            <Hash size={14} /> Phone Number ID
                        </label>
                        <input
                            type="text"
                            className="text-input"
                            placeholder="Vapi Phone Number ID"
                            value={vapiPhoneNumberId}
                            onChange={(e) => setVapiPhoneNumberId(e.target.value)}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--card-border)', color: 'white' }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                            <Bot size={14} /> Assistant ID
                        </label>
                        <input
                            type="text"
                            className="text-input"
                            placeholder="Vapi Assistant ID"
                            value={vapiAssistantId}
                            onChange={(e) => setVapiAssistantId(e.target.value)}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--card-border)', color: 'white' }}
                        />
                    </div>

                    <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        {message && (
                            <div style={{ color: message.includes('Error') ? '#ef4444' : '#10b981', fontSize: '0.85rem' }}>
                                {message}
                            </div>
                        )}
                        <button
                            onClick={handleSave}
                            disabled={isSaving}
                            className="btn-primary"
                            style={{ marginLeft: 'auto', padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <Save size={16} /> {isSaving ? 'Saving...' : 'Save Configuration'}
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default SettingsSection;
