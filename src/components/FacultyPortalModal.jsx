import { useState, useEffect } from 'react';
import { X, Lock, CheckCircle2, Clock, Download, RefreshCw, Database } from 'lucide-react';
import {
  supabase,
  isSupabaseConfigured,
  fetchQueries,
  updateQueryStatus,
} from '../lib/supabaseClient';

export default function FacultyPortalModal({ isOpen, onClose }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [demoPin, setDemoPin] = useState('');
  const [authError, setAuthError] = useState('');
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data }) => {
        if (data?.session) {
          setAuthenticated(true);
          loadQueries();
        }
      });
    }
  }, [isOpen]);

  const loadQueries = async () => {
    setLoading(true);
    try {
      const data = await fetchQueries();
      setQueries(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setAuthError(error.message);
        return;
      }
      setAuthenticated(true);
      loadQueries();
    } else {
      if (demoPin === '2026') {
        setAuthenticated(true);
        loadQueries();
      } else {
        setAuthError('Invalid Demo PIN. Use 2026 for local preview.');
      }
    }
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setAuthenticated(false);
    setQueries([]);
  };

  const toggleStatus = async (item) => {
    const nextStatus = item.status === 'Reviewed' ? 'New' : 'Reviewed';
    await updateQueryStatus(item.id, nextStatus);
    setQueries((prev) =>
      prev.map((q) => (q.id === item.id ? { ...q, status: nextStatus } : q))
    );
  };

  const exportCSV = () => {
    const headers = ['Date', 'Name', 'Email', 'Phone', 'Organization', 'Category', 'Message', 'Status'];
    const rows = queries.map((q) => [
      new Date(q.created_at).toLocaleString(),
      q.name,
      q.email,
      q.phone,
      q.organization,
      q.category,
      q.message?.replace(/(\r\n|\n|\r)/gm, ' '),
      q.status,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CoE-IA-Queries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl border border-slate-200 dark:border-cyan-500/30 bg-white dark:bg-[#091124] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Faculty & Coordinator Query Portal
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isSupabaseConfigured
                  ? 'Connected to Supabase Cloud Database'
                  : 'Local Demo Mode (Connect Supabase next for live cloud sync)'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {!authenticated ? (
            <form onSubmit={handleLogin} className="max-w-md mx-auto py-8 space-y-4">
              <div className="text-center mb-6">
                <div className="mx-auto w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-500 mb-3">
                  <Lock className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold dark:text-white">Authorized Faculty Access</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {isSupabaseConfigured
                    ? 'Sign in with your Supabase Faculty account to manage queries.'
                    : 'Enter Demo PIN 2026 to preview the query dashboard locally.'}
                </p>
              </div>

              {isSupabaseConfigured ? (
                <>
                  <input
                    type="email"
                    required
                    placeholder="Faculty Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:border-cyan-500 focus:outline-none"
                  />
                  <input
                    type="password"
                    required
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:border-cyan-500 focus:outline-none"
                  />
                </>
              ) : (
                <input
                  type="password"
                  required
                  placeholder="Enter Demo PIN (2026)"
                  value={demoPin}
                  onChange={(e) => setDemoPin(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:border-cyan-500 focus:outline-none"
                />
              )}

              {authError && <p className="text-sm text-rose-500 font-medium">{authError}</p>}

              <button
                type="submit"
                className="w-full rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-3 transition"
              >
                Access Queries Dashboard
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Total Inquiries: <span className="font-bold text-cyan-500">{queries.length}</span>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={loadQueries}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium hover:border-cyan-500"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>
                  <button
                    onClick={exportCSV}
                    disabled={queries.length === 0}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white px-3 py-1.5 text-xs font-medium"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export CSV
                  </button>
                  <button
                    onClick={handleLogout}
                    className="rounded-lg border border-rose-500/40 text-rose-500 px-3 py-1.5 text-xs font-medium hover:bg-rose-500/10"
                  >
                    Sign Out
                  </button>
                </div>
              </div>

              {queries.length === 0 ? (
                <div className="text-center py-12 text-slate-500 dark:text-slate-400 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
                  No queries submitted yet. Submit a test inquiry from the Contact section below.
                </div>
              ) : (
                <div className="space-y-3">
                  {queries.map((q) => (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-4 flex flex-col md:flex-row md:items-start justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-900 dark:text-white">{q.name}</span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 font-medium">
                            {q.category}
                          </span>
                          <span className="text-xs text-slate-500">
                            {new Date(q.created_at).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {q.email} {q.phone ? `• ${q.phone}` : ''} {q.organization ? `• ${q.organization}` : ''}
                        </p>
                        <p className="text-sm text-slate-700 dark:text-slate-200 pt-1">{q.message}</p>
                      </div>
                      <button
                        onClick={() => toggleStatus(q)}
                        className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                          q.status === 'Reviewed'
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {q.status === 'Reviewed' ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <Clock className="w-3.5 h-3.5" />
                        )}
                        {q.status || 'New'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}