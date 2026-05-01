import React, { useState, useEffect } from 'react';
import { useLocation, Navigate } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import Header from '@/components/anzo/Header';
import Footer from '@/components/anzo/Footer';
import FadeInSection from '@/components/anzo/FadeInSection';
import StatCounter from '@/components/anzo/StatCounter';
import ContactForm from '@/components/anzo/ContactForm';
import Lightbox from '@/components/anzo/Lightbox';
import BookingButton from '@/components/anzo/BookingButton';
import { COMPANIES, BOOKING_URL } from '@/data/companies';
import { supabase } from '@/lib/supabase';


const CompanyPage: React.FC = () => {
  const location = useLocation();
  const slug = location.pathname.replace(/^\//, '').split('/')[0];
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [dynamicEvents, setDynamicEvents] = useState<any[]>([]);
  const [dynamicGallery, setDynamicGallery] = useState<string[]>([]);

  const company = slug ? COMPANIES[slug] : undefined;


  useEffect(() => {
    if (!company) return;
    const load = async () => {
      const { data: events } = await supabase
        .from('anzo_content')
        .select('*')
        .eq('company', company.name)
        .in('type', ['event', 'blog'])
        .order('created_at', { ascending: false });
      if (events) setDynamicEvents(events);

      const { data: gallery } = await supabase
        .from('anzo_content')
        .select('image_url')
        .eq('company', company.name)
        .eq('type', 'gallery')
        .not('image_url', 'is', null);
      if (gallery) setDynamicGallery(gallery.map((g: any) => g.image_url).filter(Boolean));
    };
    load();
  }, [company]);

  if (!company) return <Navigate to="/" replace />;

  const allEvents = [
    ...dynamicEvents.map((e) => ({
      title: e.title,
      date: e.date || new Date(e.created_at).toLocaleDateString(),
      description: e.description || '',
      image: e.image_url || company.hero,
    })),
    ...company.events,
  ];
  const galleryImages = [...dynamicGallery, ...company.gallery];

  const navItems = [
    { label: 'Home', href: '#top' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Events', href: '#events' },
    { label: 'Media', href: '#media' },
    { label: 'Book', href: '#book' },
    { label: 'Contact', href: '#contact' },
  ];

  // Per-company booking copy
  const bookingConfig: Record<string, { label: string; heading: string; subtitle: string; secondary?: string }> = {
    'anzo-sweets': {
      label: 'Book a Visit',
      heading: 'Plan Your Visit or Book a Private Event',
      subtitle: 'Reserve a date for your park visit, birthday party, corporate gathering or special celebration. Our team will tailor an unforgettable experience just for you.',
      secondary: 'Book Private Event',
    },
    'matsinda-corporation': {
      label: 'Schedule a Consultation',
      heading: 'Connect With Our Empowerment Team',
      subtitle: 'Schedule a one-on-one consultation to learn about our programmes, partnership opportunities or how to get involved in our community.',
    },
    'recycling': {
      label: 'Schedule a Consultation',
      heading: 'Discuss Your Sustainability Goals',
      subtitle: 'Book a consultation to design a tailored recycling or sustainability programme for your business or community.',
    },
    'construction': {
      label: 'Schedule a Consultation',
      heading: 'Bring Your Project to Life',
      subtitle: 'Schedule a consultation with our construction experts to discuss your residential, commercial or infrastructure project.',
    },
  };
  const booking = bookingConfig[company.slug] || { label: 'Book a Meeting', heading: 'Get in Touch', subtitle: 'Schedule a meeting with our team.' };


  return (
    <div className="min-h-screen bg-white" id="top">
      <Header companySlug={company.slug} companyName={company.name} navItems={navItems} />

      {/* Hero */}
      <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden">
        <img src={company.hero} alt={company.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/30" />
        <div className="relative z-10 h-full flex items-center pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <span className="inline-block px-4 py-1.5 bg-orange-500 text-white text-xs uppercase tracking-[0.2em] font-bold rounded-full mb-6">
                {company.name}
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
                {company.tagline}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
                {company.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all hover:scale-105 shadow-lg shadow-orange-500/30"
                >
                  <Calendar size={18} /> {booking.label}
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur text-white font-semibold rounded-full border border-white/30 transition-all"
                >
                  Learn More <ArrowRight size={18} />
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeInSection direction="left">
              <span className="text-sm uppercase tracking-[0.25em] text-orange-500 font-bold mb-3 block">About Us</span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-6 leading-tight">Our Story, Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-5">{company.longDescription}</p>
              <p className="text-gray-600 leading-relaxed mb-6">
                As a proud member of the Anzo Holdings family, we draw on a deep network of expertise, resources and shared values to deliver exceptional outcomes for everyone we serve.
              </p>
              <ul className="space-y-3">
                {['Excellence at every level', 'People-first approach', 'Sustainable impact', 'Trusted partnerships'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </FadeInSection>
            <FadeInSection direction="right" delay={100}>
              <div className="grid grid-cols-2 gap-4">
                {company.stats.map((s, i) => (
                  <div key={i} className="bg-gradient-to-br from-orange-50 to-white border border-orange-100 rounded-2xl p-6 hover:shadow-xl transition-all">
                    <StatCounter value={s.value} label={s.label} />
                  </div>
                ))}
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <span className="text-sm uppercase tracking-[0.25em] text-orange-500 font-bold mb-3 block">What We Offer</span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-5">Our Services & Programmes</h2>
              <p className="text-lg text-gray-600">Comprehensive offerings designed to deliver real, measurable impact.</p>
            </div>
          </FadeInSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {company.services.map((s, i) => (
              <FadeInSection key={i} delay={i * 80}>
                <div className="group h-full bg-white p-8 rounded-2xl shadow-sm hover:shadow-2xl border border-gray-100 hover:border-orange-200 transition-all hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-all text-xl font-bold">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3 group-hover:text-orange-500 transition-colors">{s.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{s.description}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <span className="text-sm uppercase tracking-[0.25em] text-orange-500 font-bold mb-3 block">Upcoming Events</span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-5">Join Us at Our Next Event</h2>
              <p className="text-lg text-gray-600">Stay connected with the latest happenings, programmes and gatherings.</p>
            </div>
          </FadeInSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allEvents.slice(0, 6).map((e, i) => (
              <FadeInSection key={i} delay={i * 100}>
                <article className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all hover:-translate-y-1 border border-gray-100">
                  <div className="relative h-56 overflow-hidden">
                    <img src={e.image} alt={e.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 px-3 py-1.5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center gap-1.5">
                      <Calendar size={12} /> {e.date}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-black mb-2 group-hover:text-orange-500 transition-colors">{e.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">{e.description}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin size={14} className="mr-1.5 text-orange-500" />
                      Yaoundé, Cameroon
                    </div>
                  </div>
                </article>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Media / Gallery */}
      <section id="media" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <span className="text-sm uppercase tracking-[0.25em] text-orange-500 font-bold mb-3 block">Media Gallery</span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-5">Moments That Matter</h2>
              <p className="text-lg text-gray-600">Glimpses of our work, our people and our impact.</p>
            </div>
          </FadeInSection>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((src, i) => (
              <FadeInSection key={i} delay={i * 60}>
                <button
                  onClick={() => setLightbox(i)}
                  className="group relative aspect-square w-full overflow-hidden rounded-2xl bg-gray-200"
                >
                  <img src={src} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 font-semibold transition-opacity">View</span>
                  </div>
                </button>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section id="book" className="relative py-24 bg-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={company.hero} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/70" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeInSection direction="left">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs uppercase tracking-[0.2em] font-bold rounded-full mb-5">
                <Sparkles size={12} /> Book Now
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight">
                {booking.heading}
              </h2>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
                {booking.subtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <BookingButton label={booking.label} variant="primary" size="lg" />
                {booking.secondary && (
                  <BookingButton label={booking.secondary} variant="light" size="lg" />
                )}
              </div>
            </FadeInSection>
            <FadeInSection direction="right" delay={100}>
              <div className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-8 sm:p-10">
                <h3 className="text-xl font-bold mb-6 text-orange-400">Why Book With Us</h3>
                <ul className="space-y-5">
                  {[
                    { title: 'Quick & Easy', text: 'Pick a time that works for you in seconds.' },
                    { title: 'Personalised', text: 'Every session is tailored to your needs and goals.' },
                    { title: 'Confirmed Instantly', text: 'Receive an email confirmation as soon as you book.' },
                    { title: 'Free Reschedule', text: 'Plans change — reschedule easily if you need to.' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 size={18} />
                      </div>
                      <div>
                        <div className="font-semibold mb-1">{item.title}</div>
                        <p className="text-sm text-gray-400">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>


      {/* Contact */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <span className="text-sm uppercase tracking-[0.25em] text-orange-500 font-bold mb-3 block">Contact Us</span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-5">Get in Touch with {company.name}</h2>
              <p className="text-lg text-gray-600">We'd love to hear from you. Reach out for inquiries, partnerships or visits.</p>
            </div>
          </FadeInSection>
          <div className="grid lg:grid-cols-3 gap-8">
            <FadeInSection direction="left">
              <div className="bg-black text-white rounded-2xl p-8 h-full">
                <h3 className="text-xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-5 text-sm">
                  <div>
                    <div className="text-orange-400 uppercase tracking-wider text-xs font-bold mb-1">Address</div>
                    <p className="text-gray-300">Yaoundé, Cameroon</p>
                  </div>
                  <div>
                    <div className="text-orange-400 uppercase tracking-wider text-xs font-bold mb-1">Phone</div>
                    <a href="tel:+237621730361" className="text-gray-300 hover:text-orange-400">+237 6 21 73 03 61</a>
                  </div>
                  <div>
                    <div className="text-orange-400 uppercase tracking-wider text-xs font-bold mb-1">Email</div>
                    <a href="mailto:anzosweets@gmail.com" className="text-gray-300 hover:text-orange-400 break-all">anzosweets@gmail.com</a>
                  </div>
                  <div>
                    <div className="text-orange-400 uppercase tracking-wider text-xs font-bold mb-1">Hours</div>
                    <p className="text-gray-300">Mon–Fri: 9:00 – 18:00<br />Sat: 10:00 – 16:00</p>
                  </div>
                </div>
              </div>
            </FadeInSection>
            <div className="lg:col-span-2">
              <FadeInSection direction="right" delay={100}>
                <ContactForm source={`${company.slug}-contact`} companyName={company.name} />
              </FadeInSection>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {lightbox !== null && (
        <Lightbox
          images={galleryImages}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onChange={setLightbox}
        />
      )}
    </div>
  );
};

export default CompanyPage;
