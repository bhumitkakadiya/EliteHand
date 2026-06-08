import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import WorkerCard from '../../components/WorkerCard';
import Loader from '../../components/Loader';

const MOCK_CATEGORIES = [
  { id: 1, name: 'Plumber', basePrice: 500, icon: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )},
  { id: 2, name: 'Electrician', basePrice: 400, icon: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  )},
  { id: 3, name: 'Cleaner', basePrice: 300, icon: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  )},
  { id: 4, name: 'Carpenter', basePrice: 600, icon: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 4a2 2 0 114 0v1a2 2 0 01-2 2H11V4zM4 11a2 2 0 114 0v1a2 2 0 01-2 2H4v-3zM18 11a2 2 0 114 0v1a2 2 0 01-2 2h-2v-3z" />
    </svg>
  )},
  { id: 5, name: 'Painter', basePrice: 800, icon: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  )},
  { id: 6, name: 'AC Repair', basePrice: 700, icon: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 9a3 3 0 100 6 3 3 0 000-6z" />
    </svg>
  )},
];

const MOCK_WORKERS = [
  { _id: '1', name: 'Ramesh Kumar', category: 'Plumber', rating: 4.8, price: 500, image: 'https://ui-avatars.com/api/?name=Ramesh+Kumar&background=0D8ABC&color=fff' },
  { _id: '2', name: 'Suresh Electrician', category: 'Electrician', rating: 4.5, price: 300, image: 'https://ui-avatars.com/api/?name=Suresh+E&background=random' },
  { _id: '3', name: 'Anita Cleaning', category: 'Cleaner', rating: 4.9, price: 600, image: 'https://ui-avatars.com/api/?name=Anita&background=E040FB&color=fff' },
];

const URGENCY_OPTIONS = [
  { label: 'Standard', multiplier: 1.0, badge: 'bg-slate-100 text-slate-600', desc: '2–4 hrs scheduling' },
  { label: 'Priority', multiplier: 1.25, badge: 'bg-amber-100 text-amber-700', desc: 'Within 2 hrs' },
  { label: 'Emergency', multiplier: 1.6, badge: 'bg-rose-100 text-rose-700', desc: 'Within 1 hr' },
];

const TESTIMONIALS = [
  { name: 'Priya M.', role: 'Homeowner', text: 'Found a great plumber in minutes. The pricing was transparent and the work was excellent.', rating: 5 },
  { name: 'Arjun K.', role: 'Apartment Tenant', text: 'The electrician was punctual and professional. Will definitely use EliteHand again!', rating: 5 },
  { name: 'Sneha R.', role: 'Business Owner', text: 'Deep cleaning service was thorough and well priced. Highly recommended!', rating: 5 },
];

// Cost Estimator Component
function CostEstimator() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(MOCK_CATEGORIES[0]);
  const [duration, setDuration] = useState(2);
  const [urgency, setUrgency] = useState(URGENCY_OPTIONS[0]);

  const baseTotal = selectedCategory.basePrice * duration;
  const finalPrice = Math.round(baseTotal * urgency.multiplier);
  const savings = urgency.multiplier === 1.0 ? Math.round(baseTotal * 0.15) : 0;

  const handleFindWorkers = () => {
    navigate(`/workers?category=${selectedCategory.name}`);
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-slate-950 to-slate-900 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-bold bg-brand-500/10 text-brand-400 border border-brand-500/20 px-3.5 py-1.5 rounded-full tracking-wider uppercase mb-3">
            💰 Instant Price Calculator
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">How much will it cost?</h2>
          <p className="text-slate-400 mt-2 text-sm md:text-base">Get a real-time estimate before booking. No surprises.</p>
        </div>

        <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-3xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-6">
            {/* Category Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                1. Select Service Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {MOCK_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-bold transition-all duration-200 cursor-pointer ${
                      selectedCategory.id === cat.id
                        ? 'bg-brand-600 border-brand-500 text-white shadow-lg shadow-brand-600/30'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="opacity-80 scale-75">{cat.icon}</span>
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration Slider */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  2. Work Duration
                </label>
                <span className="text-sm font-extrabold text-white bg-brand-600/20 px-3 py-1 rounded-lg">
                  {duration} hr{duration > 1 ? 's' : ''}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                step={1}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer accent-brand-500"
                style={{
                  background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${((duration - 1) / 7) * 100}%, rgba(255,255,255,0.1) ${((duration - 1) / 7) * 100}%, rgba(255,255,255,0.1) 100%)`
                }}
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1.5 font-semibold">
                <span>1 hr</span><span>4 hrs</span><span>8 hrs</span>
              </div>
            </div>

            {/* Urgency */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                3. Urgency Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {URGENCY_OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => setUrgency(opt)}
                    className={`p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                      urgency.label === opt.label
                        ? 'bg-white/15 border-white/30'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${opt.badge}`}>
                      {opt.label}
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1.5">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Price Preview Panel */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-brand-600 to-indigo-700 rounded-2xl p-6 text-white shadow-2xl shadow-brand-900/30">
            <div>
              <p className="text-brand-200 text-xs font-bold uppercase tracking-widest mb-1">Estimated Cost</p>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-5xl font-black tracking-tight">₹{finalPrice.toLocaleString()}</span>
              </div>
              <p className="text-brand-200 text-xs mt-1">
                ₹{selectedCategory.basePrice}/hr × {duration} hr{duration > 1 ? 's' : ''}
                {urgency.multiplier > 1 && ` × ${urgency.multiplier}x ${urgency.label}`}
              </p>
            </div>

            <div className="space-y-3 my-6">
              <div className="flex justify-between text-sm border-t border-white/20 pt-4">
                <span className="text-brand-200">Service</span>
                <span className="font-bold">{selectedCategory.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-brand-200">Duration</span>
                <span className="font-bold">{duration} hr{duration > 1 ? 's' : ''}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-brand-200">Priority</span>
                <span className="font-bold">{urgency.label}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-brand-200">Platform Fee</span>
                <span className="font-bold text-emerald-300">₹0 Free</span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-sm bg-emerald-500/20 px-2 py-1 rounded-lg">
                  <span className="text-emerald-300 font-semibold">You Save vs Priority</span>
                  <span className="font-extrabold text-emerald-300">₹{savings}</span>
                </div>
              )}
            </div>

            <button
              onClick={handleFindWorkers}
              className="w-full bg-white text-brand-700 font-extrabold text-sm py-3.5 rounded-xl hover:bg-brand-50 transition-all shadow-lg active:scale-[0.98] cursor-pointer"
            >
              Find {selectedCategory.name}s Near Me →
            </button>

            <p className="text-center text-[10px] text-brand-300 mt-3">
              Estimates are approximate. Final price agreed with worker.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader fullScreen />;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/workers?search=${searchQuery}`);
    else navigate('/workers');
  };

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="bg-slate-950 text-white px-4 py-16 md:py-24 text-center relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-600/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-600/25 rounded-full blur-3xl animate-pulse-slow" />

        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <span className="inline-block text-xs font-bold bg-brand-500/10 text-brand-400 border border-brand-500/20 px-3.5 py-1.5 rounded-full tracking-wider uppercase">
            ⚡ Professional Home Services
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
            Elite Professionals, <br className="hidden md:block"/>Right at Your Doorstep
          </h1>
          <p className="text-slate-400 text-base md:text-xl max-w-xl mx-auto font-medium">
            Book trusted plumbers, electricians, cleaners, and carpenters with upfront pricing and satisfaction guarantee.
          </p>

          <form onSubmit={handleSearch} className="bg-white/5 border border-white/10 rounded-2xl md:rounded-full p-2 max-w-lg mx-auto flex flex-col md:flex-row shadow-2xl backdrop-blur-md gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for plumber, electrician..."
              className="flex-grow px-5 py-3.5 bg-transparent border-0 outline-none text-white text-sm placeholder-slate-400 rounded-full"
            />
            <button type="submit" className="bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white px-8 py-3.5 rounded-xl md:rounded-full font-bold text-sm tracking-wide transition-all shadow-md shadow-brand-600/20 active:scale-95 cursor-pointer">
              Search Services
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 pt-10 text-slate-400 text-xs font-bold uppercase tracking-wider">
            <div className="flex items-center gap-2"><span className="text-brand-400 text-lg">✓</span> 100% Vetted Experts</div>
            <div className="flex items-center gap-2"><span className="text-brand-400 text-lg">✓</span> Upfront Pricing</div>
            <div className="flex items-center gap-2"><span className="text-brand-400 text-lg">✓</span> 24/7 Support</div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 px-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-1">Categories</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight">What do you need help with?</h2>
          </div>
          <Link to="/workers" className="text-sm font-bold text-brand-600 hover:text-brand-800 transition-colors flex items-center gap-1">
            Browse all services <span className="text-lg">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {MOCK_CATEGORIES.map((cat) => (
            <Link
              to={`/workers?category=${cat.name}`}
              key={cat.id}
              className="group flex flex-col items-center justify-center text-center p-6 bg-white border border-slate-100 rounded-2xl hover:shadow-[0_8px_20px_-6px_rgba(79,70,229,0.12)] hover:border-brand-200 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-slate-50 text-slate-600 group-hover:bg-brand-50 group-hover:text-brand-600 rounded-2xl flex items-center justify-center transition-all duration-300">
                {cat.icon}
              </div>
              <span className="text-sm font-bold text-slate-700 mt-4 group-hover:text-brand-600 transition-colors">{cat.name}</span>
              <span className="text-xs text-slate-400 mt-1">from ₹{cat.basePrice}/hr</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Cost Estimator */}
      <CostEstimator />

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto w-full text-center mb-12">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-1">Our Values</span>
          <h2 className="text-3xl font-extrabold text-slate-900">Why book with EliteHand?</h2>
          <p className="text-slate-500 mt-2">We strive to deliver the highest quality home support experience.</p>
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
              title: 'Certified & Insured',
              desc: 'Every worker is background checked, credential verified, and covered to ensure your complete peace of mind.',
            },
            {
              icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
              title: 'No Hidden Fees',
              desc: 'Get clear hourly or job rates before booking. You only pay the agreed rate upon successful task completion.',
            },
            {
              icon: <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
              title: 'Satisfaction Guaranteed',
              desc: 'Not happy with the work quality? We will send another professional to make it right, free of charge.',
            },
          ].map((item) => (
            <div key={item.title} className="bg-white p-6 rounded-2xl border border-slate-100 space-y-4 hover:shadow-md hover:border-brand-100 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  {item.icon}
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top Rated Workers */}
      <section className="py-16 px-4 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-1">Meet the Experts</span>
          <h2 className="text-3xl font-extrabold text-slate-900">Top Rated Near You</h2>
          <p className="text-slate-500 mt-2">Book our most highly-acclaimed professionals today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_WORKERS.map(worker => (
            <WorkerCard key={worker._id} worker={worker} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/workers"
            className="inline-block bg-white text-brand-600 font-bold border border-slate-200 hover:border-brand-300 px-8 py-3.5 rounded-xl hover:bg-slate-50 transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            Explore More Workers
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-1">Reviews</span>
            <h2 className="text-3xl font-extrabold text-slate-900">What our customers say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-brand-100 transition-all duration-300 space-y-4">
                <div className="flex gap-0.5 text-amber-400">
                  {'★'.repeat(t.rating)}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-slate-50">
                  <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-extrabold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-40 right-20 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-brand-400 uppercase tracking-widest block mb-1">Process</span>
            <h2 className="text-3xl font-extrabold text-white">How EliteHand works</h2>
            <p className="text-slate-400 mt-2">Hire professionals in 3 simple steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { step: 1, title: 'Select Service', desc: 'Choose from our list of services and describe the specific repair or task details.' },
              { step: 2, title: 'Book Professional', desc: 'Compare verified local workers, check reviews, and schedule a convenient booking time.' },
              { step: 3, title: 'Job Completed', desc: 'The professional arrives on time and resolves your issue. Pay securely upon completion.' },
            ].map((item) => (
              <div key={item.step} className="space-y-4">
                <div className="w-14 h-14 bg-brand-600 text-white rounded-2xl flex items-center justify-center font-extrabold text-xl mx-auto shadow-lg shadow-brand-600/30">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-slate-400 max-w-xs mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;