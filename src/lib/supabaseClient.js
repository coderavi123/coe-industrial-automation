import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const LOCAL_STORAGE_KEY = 'coe_ia_queries_demo';

export async function submitQuery(payload) {
  const record = {
    name: payload.name.trim(),
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    organization: payload.organization.trim(),
    category: payload.category,
    message: payload.message.trim(),
    status: 'New',
  };

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('coe_queries').insert([record]);
    if (error) throw error;
    return { mode: 'supabase' };
  }

  // Automatic local fallback so you can test immediately before adding Supabase keys
  const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
  const localRecord = {
    id: crypto.randomUUID(),
    ...record,
    created_at: new Date().toISOString(),
  };
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([localRecord, ...existing]));
  return { mode: 'local' };
}

export async function fetchQueries() {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('coe_queries')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  }

  return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
}

export async function updateQueryStatus(id, status) {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('coe_queries')
      .update({ status })
      .eq('id', id);
    if (error) throw error;
    return;
  }

  const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
  const updated = existing.map((item) => (item.id === id ? { ...item, status } : item));
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
}