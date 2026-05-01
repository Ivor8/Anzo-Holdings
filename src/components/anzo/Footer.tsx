import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { COMPANY_LIST } from '@/data/companies';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    try {
      await fetch('https://famous.ai/api/crm/69f354091a0b710c5a103a3c/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source: 'footer-signup',
          tags: ['newsletter', 'anzo-holdings'],
        }),
      });
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer id="contact" className="bg-black text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center font-bold text-lg">A</div>
              <span className="font-bold text-xl">Anzo Holdings</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A premier holdings group building Africa's future across entertainment, empowerment, sustainability and infrastructure.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-orange-500 flex items-center justify-center transition-all hover:scale-110"
                  aria-label="Social link"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-5 text-orange-400">Our Companies</h4>
            <ul className="space-y-3">
              {COMPANY_LIST.map((c) => (
                <li key={c.slug}>
                  <Link to={`/${c.slug}`} className="text-gray-400 hover:text-orange-400 text-sm transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-5 text-orange-400">Get In Touch</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-orange-400 flex-shrink-0 mt-0.5" />
                <span>Yaoundé, Cameroon</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-orange-400 flex-shrink-0 mt-0.5" />
                <a href="tel:+237621730361" className="hover:text-orange-400 transition-colors">+237 6 21 73 03 61</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-orange-400 flex-shrink-0 mt-0.5" />
                <a href="mailto:anzosweets@gmail.com" className="hover:text-orange-400 transition-colors break-all">anzosweets@gmail.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-5 text-orange-400">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe for news and updates from across our group.</p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setStatus('idle'); }}
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors text-sm"
                required
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full px-4 py-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 rounded-lg font-semibold text-sm transition-all hover:scale-[1.02]"
              >
                {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
              </button>
              {status === 'success' && <p className="text-green-400 text-xs">Thank you for subscribing!</p>}
              {status === 'error' && <p className="text-red-400 text-xs">Please enter a valid email.</p>}
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 Anzo Holdings. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-orange-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
