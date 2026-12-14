import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isConfigured = Boolean(url && anonKey && !url.includes('VOTRE-PROJET') && !anonKey.includes('VOTRE_CLE'));
export const supabase = isConfigured ? createClient(url, anonKey) : null;
