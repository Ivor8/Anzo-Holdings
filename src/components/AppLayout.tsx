import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Heart, Globe, Sparkles, Building2, Recycle, Users } from 'lucide-react';
import Header from '@/components/anzo/Header';
import Footer from '@/components/anzo/Footer';
import HeroSlider from '@/components/anzo/HeroSlider';
import FadeInSection from '@/components/anzo/FadeInSection';
import StatCounter from '@/components/anzo/StatCounter';
import ContactForm from '@/components/anzo/ContactForm';
import { COMPANY_LIST } from '@/data/companies';

const companyIcons: Record<string, React.ReactNode> = {
  'anzo-sweets': <Sparkles size={28} />,
  'matsinda-corporation': <Users size={28} />,
  'recycling': <Recycle size={28} />,
  'construction': <Building2 size={28} />,
};

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSlider />

      {/* Intro / About */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeInSection direction="left">
              <span className="text-sm uppercase tracking-[0.25em] text-orange-500 font-bold mb-4 block">
                Welcome to Anzo Holdings
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-6 leading-tight">
                One Vision. Four Companies. Endless Impact.
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Anzo Holdings is a premier multi-sector group based in Yaoundé, Cameroon, uniting four distinct companies under one bold vision: to build a better, more empowered, more sustainable Africa.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                From transforming entertainment with Anzo Sweets and Fun, to championing women through Matsinda Corporation, to leading sustainability with Anzo Recycling and shaping skylines with Anzo Construction — we are building tomorrow, today.
              </p>
              <a
                href="#companies"
                className="inline-flex items-center gap-2 text-orange-500 font-bold hover:gap-4 transition-all"
              >
                Discover Our Companies <ArrowRight size={18} />
              </a>
            </FadeInSection>
            <FadeInSection direction="right" delay={150}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <Award size={24} />, title: 'Excellence', text: 'Uncompromising quality in everything we do.' },
                  { icon: <Heart size={24} />, title: 'Empowerment', text: 'Lifting communities and creating opportunity.' },
                  { icon: <Globe size={24} />, title: 'Sustainability', text: 'Building a future that endures for generations.' },
                  { icon: <Sparkles size={24} />, title: 'Innovation', text: 'Bold ideas that transform industries.' },
                ].map((v, i) => (
                  <div
                    key={i}
                    className="p-6 bg-gradient-to-br from-orange-50 to-white border border-orange-100 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all"
                  >
                    <div className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center mb-4">
                      {v.icon}
                    </div>
                    <h3 className="font-bold text-lg text-black mb-2">{v.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{v.text}</p>
                  </div>
                ))}
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Companies */}
      <section id="companies" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <span className="text-sm uppercase tracking-[0.25em] text-orange-500 font-bold mb-3 block">Our Companies</span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-5">A Family of Brands. A Shared Purpose.</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Each of our companies operates with full autonomy and brand identity, while drawing strength from the shared values and resources of Anzo Holdings.
              </p>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-2 gap-8">
            {COMPANY_LIST.map((c, i) => (
              <FadeInSection key={c.slug} delay={i * 100}>
                <Link
                  to={`/${c.slug}`}
                  className="group block relative h-[420px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                >
                  <img
                    src={c.hero}
                    alt={c.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
                  <div className="relative h-full flex flex-col justify-end p-8 text-white">
                    <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      {companyIcons[c.slug]}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">{c.name}</h3>
                    <p className="text-orange-300 text-sm uppercase tracking-wider mb-3 font-semibold">{c.tagline}</p>
                    <p className="text-gray-200 leading-relaxed mb-5 line-clamp-2">{c.description}</p>
                    <span className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                      Visit Website <ArrowRight size={18} />
                    </span>
                  </div>
                </Link>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Impact / Stats */}
      <section id="impact" className="py-24 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <span className="text-sm uppercase tracking-[0.25em] text-orange-500 font-bold mb-3 block">Our Impact</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-5">Numbers That Tell Our Story</h2>
              <p className="text-lg text-gray-300">Real impact, measured and validated across every company in our group.</p>
            </div>
          </FadeInSection>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '500K+', label: 'Lives Touched' },
              { value: '15+', label: 'Years of Impact' },
              { value: '4', label: 'Companies' },
              { value: '1000+', label: 'Team Members' },
            ].map((s, i) => (
              <FadeInSection key={i} delay={i * 100}>
                <StatCounter value={s.value} label={s.label} />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured spotlight - Matsinda */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeInSection direction="left">
              <div className="relative">
                <img src={COMPANY_LIST[1].hero} alt="Matsinda" className="rounded-3xl shadow-2xl" />
                <div className="absolute -bottom-6 -right-6 bg-orange-500 text-white p-6 rounded-2xl shadow-xl max-w-[200px]">
                  <div className="text-3xl font-bold">10K+</div>
                  <div className="text-sm">Women Empowered</div>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection direction="right" delay={100}>
              <span className="text-sm uppercase tracking-[0.25em] text-orange-500 font-bold mb-3 block">Featured Initiative</span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-6 leading-tight">Matsinda Corporation: Where Women Rise</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                At the heart of our group is an unwavering commitment to women's empowerment. Through Matsinda Corporation Sarl, we deliver leadership development, mentorship, advocacy and community programmes that transform lives.
              </p>
              <ul className="space-y-3 mb-8">
                {['Leadership development programmes', 'Cross-industry mentorship network', 'Advocacy for women\'s rights', 'Grassroots community outreach'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-white text-xs flex-shrink-0 mt-0.5">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/matsinda-corporation"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-black hover:bg-orange-500 text-white font-semibold rounded-full transition-all hover:scale-105"
              >
                Visit Matsinda <ArrowRight size={18} />
              </Link>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Featured spotlight - Anzo Sweets */}
      <section className="py-24 bg-gradient-to-br from-orange-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeInSection direction="left" delay={100}>
              <span className="text-sm uppercase tracking-[0.25em] text-orange-500 font-bold mb-3 block">Featured Destination</span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-6 leading-tight">Anzo Sweets and Fun: A World of Wonder</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Step into a world of thrilling rides, joyful family experiences and unforgettable entertainment. Anzo Sweets and Fun is Cameroon's premier destination for amusement, celebration and connection.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { v: '40+', l: 'Attractions' },
                  { v: '500K', l: 'Visitors/Yr' },
                  { v: '120', l: 'Events' },
                ].map((s, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-orange-100 text-center">
                    <div className="text-2xl font-bold text-orange-500">{s.v}</div>
                    <div className="text-xs uppercase tracking-wider text-gray-500 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
              <Link
                to="/anzo-sweets"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all hover:scale-105 shadow-lg shadow-orange-500/30"
              >
                Explore the Park <ArrowRight size={18} />
              </Link>
            </FadeInSection>
            <FadeInSection direction="right">
              <div className="relative">
                <img src={COMPANY_LIST[0].hero} alt="Anzo Sweets" className="rounded-3xl shadow-2xl" />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Booking CTA - Anzo Holdings */}
      <section className="relative py-20 bg-gradient-to-br from-orange-500 to-orange-600 text-white overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2">
                <h2 className="text-3xl md:text-4xl font-bold mb-3 leading-tight">
                  Ready to Talk? Schedule a Meeting Today.
                </h2>
                <p className="text-lg text-white/90 max-w-2xl">
                  Whether you're exploring partnerships, considering a project, or looking to learn more about any of our companies — book a time directly with our team.
                </p>
              </div>
              <div className="flex md:justify-end">
                <a
                  href="https://famous.ai/api/crm/69f354091a0b710c5a103a3c/calendar/public?calendarId=698c2c3b-6008-464b-bd06-f98c4ee6399b&view=booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-orange-600 hover:bg-black hover:text-white font-bold rounded-full transition-all hover:scale-105 shadow-xl"
                >
                  Book a Meeting <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>


      {/* Contact */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <span className="text-sm uppercase tracking-[0.25em] text-orange-500 font-bold mb-3 block">Get in Touch</span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-5">Let's Build Something Together</h2>
              <p className="text-lg text-gray-600">Whether you're interested in partnership, careers, or simply want to learn more — we'd love to hear from you.</p>
            </div>
          </FadeInSection>
          <FadeInSection delay={150}>
            <ContactForm source="anzo-holdings-contact" companyName="Anzo Holdings" />
          </FadeInSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AppLayout;
