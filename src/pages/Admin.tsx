import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lock, LogOut, Plus, Trash2, Edit3, Upload, X, ArrowLeft } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { COMPANY_LIST } from '@/data/companies';

interface ContentItem {
  id: number;
  company: string;
  type: string;
  title: string;
  description: string;
  image_url?: string;
  date?: string;
  created_at: string;
}

const CONTENT_TYPES = ['blog', 'event', 'gallery', 'programme'];

const Admin: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [authForm, setAuthForm] = useState({ email: '', password: '' });
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [items, setItems] = useState<ContentItem[]>([]);
  const [filter, setFilter] = useState({ company: 'all', type: 'all' });
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<ContentItem | null>(null);
  const [form, setForm] = useState({ company: COMPANY_LIST[0].name, type: 'blog', title: '', description: '', date: '', image_url: '' });
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) loadItems();
  }, [user]);

  const loadItems = async () => {
    const { data } = await supabase.from('anzo_content').select('*').order('created_at', { ascending: false });
    if (data) setItems(data as ContentItem[]);
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      if (authMode === 'login') {
        const { error } = await supabase.auth.signInWithPassword(authForm);
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp(authForm);
        if (error) throw error;
      }
    } catch (err: any) {
      setAuthError(err.message || 'Authentication failed');
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 10 * 1024 * 1024) { alert('Max 10MB'); return; }
    setUploading(true);
    try {
      const fileName = `${Date.now()}-${f.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
      const { data, error } = await supabase.storage.from('anzo-uploads').upload(`admin/${fileName}`, f);
      if (error) throw error;
      const { data: pub } = supabase.storage.from('anzo-uploads').getPublicUrl(data.path);
      setForm((p) => ({ ...p, image_url: pub.publicUrl }));
      setImagePreview(pub.publicUrl);
    } catch (err: any) {
      alert(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setForm({ company: COMPANY_LIST[0].name, type: 'blog', title: '', description: '', date: '', image_url: '' });
    setImagePreview(null);
    setShowForm(true);
  };

  const openEdit = (item: ContentItem) => {
    setEditing(item);
    setForm({
      company: item.company,
      type: item.type,
      title: item.title,
      description: item.description || '',
      date: item.date || '',
      image_url: item.image_url || '',
    });
    setImagePreview(item.image_url || null);
    setShowForm(true);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await supabase.from('anzo_content').update(form).eq('id', editing.id);
    } else {
      await supabase.from('anzo_content').insert(form);
    }
    setShowForm(false);
    loadItems();
  };

  const remove = async (id: number) => {
    if (!confirm('Delete this item?')) return;
    await supabase.from('anzo_content').delete().eq('id', id);
    loadItems();
  };

  const filtered = items.filter((i) =>
    (filter.company === 'all' || i.company === filter.company) &&
    (filter.type === 'all' || i.type === filter.type)
  );

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-orange-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-500 mb-6 text-sm">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center text-white">
                <Lock size={20} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-black">Admin Portal</h1>
                <p className="text-sm text-gray-500">Anzo Holdings Dashboard</p>
              </div>
            </div>
            <form onSubmit={handleAuth} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500"
                  placeholder="admin@anzo.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500"
                  placeholder="••••••••"
                />
              </div>
              {authError && <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{authError}</div>}
              <button
                type="submit"
                disabled={authLoading}
                className="w-full px-4 py-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-semibold rounded-lg transition-all"
              >
                {authLoading ? 'Please wait...' : authMode === 'login' ? 'Sign In' : 'Create Account'}
              </button>
              <button
                type="button"
                onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                className="w-full text-sm text-gray-600 hover:text-orange-500"
              >
                {authMode === 'login' ? "Don't have an account? Create one" : 'Already have an account? Sign in'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center text-white font-bold">A</div>
            <div>
              <h1 className="font-bold text-lg">Admin Dashboard</h1>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-sm text-gray-600 hover:text-orange-500 hidden sm:inline">View Site</Link>
            <button
              onClick={logout}
              className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg text-sm hover:bg-orange-500 transition-colors"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold">Content Management</h2>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all"
          >
            <Plus size={16} /> New Content
          </button>
        </div>

        <div className="bg-white rounded-xl p-4 mb-6 flex flex-wrap gap-3 border border-gray-200">
          <select
            value={filter.company}
            onChange={(e) => setFilter({ ...filter, company: e.target.value })}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm"
          >
            <option value="all">All Companies</option>
            {COMPANY_LIST.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
            <option value="Anzo Holdings">Anzo Holdings</option>
          </select>
          <select
            value={filter.type}
            onChange={(e) => setFilter({ ...filter, type: e.target.value })}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm"
          >
            <option value="all">All Types</option>
            {CONTENT_TYPES.map((t) => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
            <option value="contact">Contact Submissions</option>
          </select>
          <div className="text-sm text-gray-500 flex items-center ml-auto">{filtered.length} item{filtered.length !== 1 ? 's' : ''}</div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-gray-200">
            <p className="text-gray-500">No content yet. Click "New Content" to add your first item.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all">
                {item.image_url && (
                  <img src={item.image_url} alt={item.title} className="w-full h-44 object-cover" />
                )}
                <div className="p-5">
                  <div className="flex gap-2 mb-3">
                    <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-semibold rounded uppercase">{item.type}</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs font-medium rounded truncate max-w-[140px]">{item.company}</span>
                  </div>
                  <h3 className="font-bold mb-2 line-clamp-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3 whitespace-pre-line">{item.description}</p>
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(item)} className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm">
                      <Edit3 size={14} /> Edit
                    </button>
                    <button onClick={() => remove(item.id)} className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100 sticky top-0 bg-white">
              <h3 className="text-xl font-bold">{editing ? 'Edit Content' : 'New Content'}</h3>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-gray-100 rounded-full"><X size={18} /></button>
            </div>
            <form onSubmit={submit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Company</label>
                  <select
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg"
                  >
                    {COMPANY_LIST.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
                    <option value="Anzo Holdings">Anzo Holdings</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg"
                  >
                    {CONTENT_TYPES.map((t) => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Title</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Date (optional)</label>
                <input
                  type="text"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  placeholder="e.g. March 8, 2026"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Description</label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Image / Media</label>
                {imagePreview ? (
                  <div className="relative inline-block">
                    <img src={imagePreview} alt="" className="w-full max-w-xs h-40 object-cover rounded-lg" />
                    <button
                      type="button"
                      onClick={() => { setImagePreview(null); setForm({ ...form, image_url: '' }); }}
                      className="absolute top-2 right-2 w-7 h-7 bg-white/90 rounded-full flex items-center justify-center text-red-500"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center gap-2 px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-orange-500 hover:bg-orange-50/50 transition-all">
                    <Upload size={18} className="text-gray-500" />
                    <span className="text-sm text-gray-600">{uploading ? 'Uploading...' : 'Upload image (max 10MB)'}</span>
                    <input type="file" accept="image/*,video/*" onChange={handleImageUpload} className="hidden" disabled={uploading} />
                  </label>
                )}
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-lg font-semibold">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold">{editing ? 'Save Changes' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
