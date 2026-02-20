
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Fail gracefully if credentials are missing (prevent app crash)
export const supabase = (supabaseUrl && supabaseAnonKey && supabaseUrl !== 'YOUR_SUPABASE_URL')
    ? createClient(supabaseUrl, supabaseAnonKey)
    : (() => {
        // Mock client that supports chaining
        const mockChannel = {
            on: () => mockChannel,
            subscribe: () => mockChannel,
            unsubscribe: () => { }
        };
        return {
            from: () => ({ select: () => ({ order: () => ({ data: [], error: null }) }) }),
            channel: () => mockChannel,
            removeChannel: () => { },
            auth: { getSession: () => ({ data: { session: null } }) }
        };
    })();

if (!supabaseUrl || supabaseUrl === 'YOUR_SUPABASE_URL') {
    console.warn("⚠️ Supabase Credentials missing! Update .env file.");
}
