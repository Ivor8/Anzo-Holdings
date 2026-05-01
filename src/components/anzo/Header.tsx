import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import { COMPANY_LIST, BOOKING_URL } from '@/data/companies';


interface HeaderProps {
  companySlug?: string;
  companyName?: string;
  navItems?: { label: string; href: string }[];
}

const Header: React.FC<HeaderProps> = ({ companySlug, companyName, navItems }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [companiesOpen, setCompaniesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setCompaniesOpen(false);
  }, [location.pathname]);

  const homeLink = companySlug ? `/${companySlug}` : '/';
  const brand = companyName || 'Anzo Holdings';

  const defaultNav = [
    { label: 'Home', href: '/' },
    { label: 'Companies', href: '#companies' },
    { label: 'About', href: '#about' },
    { label: 'Impact', href: '#impact' },
    { label: 'Contact', href: '#contact' },
  ];
  const items = navItems || defaultNav;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link to={homeLink} className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform">
            A
          </div>
          <div className="leading-tight">
            <div className="font-bold text-black text-base sm:text-lg">{brand}</div>
            {companySlug && <div className="text-[10px] text-gray-500 uppercase tracking-wider">An Anzo Holdings Company</div>}
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <div className="relative">
            <button
              onClick={() => setCompaniesOpen(!companiesOpen)}
              className="text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors"
            >
              Our Companies ▾
            </button>
            {companiesOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2">
                {COMPANY_LIST.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/${c.slug}`}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-orange-500 text-white text-sm font-semibold rounded-full hover:bg-orange-600 transition-all hover:scale-105 shadow-md shadow-orange-500/30"
          >
            <Calendar size={14} /> Book
          </a>
          <Link
            to="/admin"
            className="px-5 py-2.5 bg-black text-white text-sm font-semibold rounded-full hover:bg-orange-500 transition-all hover:scale-105"
          >
            Admin
          </Link>

        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 text-black"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1 animate-in slide-in-from-top-2">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-gray-100 mt-2">
            <div className="px-3 py-1 text-xs uppercase tracking-wider text-gray-400 font-semibold">Our Companies</div>
            {COMPANY_LIST.map((c) => (
              <Link
                key={c.slug}
                to={`/${c.slug}`}
                className="block px-3 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded"
              >
                {c.name}
              </Link>
            ))}
          </div>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-2 px-3 py-2.5 text-sm font-semibold text-white bg-orange-500 rounded-lg text-center"
          >
            Book a Meeting
          </a>
          <Link
            to="/admin"
            className="block mt-2 px-3 py-2.5 text-sm font-semibold text-white bg-black rounded-lg text-center"
          >
            Admin Dashboard
          </Link>

        </div>
      )}
    </header>
  );
};

export default Header;
