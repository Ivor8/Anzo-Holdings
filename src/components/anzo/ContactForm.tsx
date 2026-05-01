import React, { useState } from 'react';
import { Send, Upload, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface ContactFormProps {
  source?: string;
  companyName?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ source = 'contact-form', companyName = 'Anzo Holdings' }) => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 10 * 1024 * 1024) {
      alert('File too large. Maximum 10MB.');
      return;
    }
    setFile(f);
    if (f.type.startsWith('image/')) {
      const url = URL.createObjectURL(f);
      setPreview(url);
    } else {
      setPreview(null);
    }
  };

  const removeFile = () => {
    setFile(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email.includes('@') || !form.name || !form.message) {
      setStatus('error');
      return;
    }
    setStatus('loading');

    try {
      let fileUrl: string | undefined;
      if (file) {
        const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
        const { data, error } = await supabase.storage
          .from('anzo-uploads')
          .upload(`contact/${fileName}`, file);
        if (!error && data) {
          const { data: pub } = supabase.storage.from('anzo-uploads').getPublicUrl(data.path);
          fileUrl = pub.publicUrl;
        }
      }

      await fetch('https://famous.ai/api/crm/69f354091a0b710c5a103a3c/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          name: form.name,
          source,
          tags: ['contact-form', companyName.toLowerCase().replace(/\s+/g, '-')],
        }),
      });

      // Save the contact message
      await supabase.from('anzo_content').insert({
        company: companyName,
        type: 'contact',
        title: form.subject || `Message from ${form.name}`,
        description: `${form.message}\n\nFrom: ${form.name} <${form.email}>${fileUrl ? `\nAttachment: ${fileUrl}` : ''}`,
        image_url: fileUrl || null,
      });

      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      removeFile();
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={submit} className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors"
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
        <input
          type="text"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors"
          placeholder="How can we help?"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
          rows={5}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors resize-none"
          placeholder="Tell us more..."
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Attach a file (optional)</label>
        {!file ? (
          <label className="flex items-center justify-center gap-2 px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-orange-500 hover:bg-orange-50/50 transition-all">
            <Upload size={20} className="text-gray-500" />
            <span className="text-sm text-gray-600">Click to upload (max 10MB)</span>
            <input type="file" onChange={handleFile} className="hidden" accept="image/*,video/*,.pdf,.doc,.docx" />
          </label>
        ) : (
          <div className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
            {preview ? (
              <img src={preview} alt="" className="w-14 h-14 object-cover rounded" />
            ) : (
              <div className="w-14 h-14 bg-orange-100 rounded flex items-center justify-center">
                <Upload size={20} className="text-orange-500" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
              <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
            <button type="button" onClick={removeFile} className="p-2 hover:bg-red-50 rounded-full text-red-500">
              <X size={16} />
            </button>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-semibold rounded-lg transition-all hover:scale-[1.01] shadow-lg shadow-orange-500/30"
      >
        <Send size={18} />
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>

      {status === 'success' && (
        <div className="p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg text-sm text-center">
          Thank you! Your message has been received.
        </div>
      )}
      {status === 'error' && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg text-sm text-center">
          Please fill in all required fields with valid information.
        </div>
      )}
    </form>
  );
};

export default ContactForm;
