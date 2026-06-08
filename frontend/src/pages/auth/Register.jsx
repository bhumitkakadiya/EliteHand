import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      return setError('Please fill in all fields');
    }
    
    setError('');
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      navigate('/login');
    }, 1000);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Left panel: Hidden on mobile, beautiful graphics on desktop */}
      <div className="hidden lg:flex lg:col-span-5 bg-slate-950 text-white p-12 flex-col justify-between relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-600/30 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse-slow"></div>

        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-gradient-to-tr from-brand-600 to-indigo-500 rounded-xl flex items-center justify-center text-white font-extrabold text-2xl shadow-lg shadow-brand-500/20">
              E
            </div>
            <span className="text-2xl font-extrabold text-white">EliteHand</span>
          </Link>
        </div>

        <div className="relative z-10 my-auto space-y-6 max-w-md">
          <h1 className="text-4xl font-extrabold leading-tight text-white">
            Grow your skills or hire the best.
          </h1>
          <p className="text-slate-400 text-base leading-relaxed">
            Create an account to join the fastest-growing network of home services professionals and satisfied clients.
          </p>
          
          {/* Info checklist */}
          <div className="space-y-4 pt-6 border-t border-slate-900 text-sm">
            <div className="flex items-center gap-3">
              <span className="w-5 h-5 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-xs">✓</span>
              <span>Secure, direct booking & scheduling</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-5 h-5 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-xs">✓</span>
              <span>Fully-vetted local service experts</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-500">
          &copy; {new Date().getFullYear()} EliteHand. All rights reserved.
        </div>
      </div>

      {/* Right panel: Form */}
      <div className="lg:col-span-7 flex items-center justify-center p-8 bg-slate-50/50">
        <div className="max-w-md w-full">
          <div className="mb-6 text-center lg:text-left">
            <div className="lg:hidden w-12 h-12 bg-gradient-to-tr from-brand-600 to-indigo-500 rounded-2xl mx-auto flex items-center justify-center text-white font-extrabold text-2xl mb-4">
              E
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Create Account</h2>
            <p className="text-sm text-slate-500 mt-2">Join us today to get premium service</p>
          </div>

          {error && (
            <div className="bg-rose-50 text-rose-600 p-4 rounded-2xl text-sm mb-6 border border-rose-100 flex items-center gap-2">
              <span className="shrink-0">⚠️</span>
              <span className="font-semibold">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Switcher */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Select Account Type</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: 'user'})}
                  className={`py-3 rounded-xl text-sm font-bold border transition-all duration-200 cursor-pointer ${
                    formData.role === 'user' 
                      ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-sm' 
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Customer
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: 'worker'})}
                  className={`py-3 rounded-xl text-sm font-bold border transition-all duration-200 cursor-pointer ${
                    formData.role === 'worker' 
                      ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-sm' 
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Worker / Provider
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Full Name</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all text-sm text-slate-800"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Email Address</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all text-sm text-slate-800"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Password</label>
              <input 
                type="password" 
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all text-sm text-slate-800"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
            
            <button 
              disabled={loading}
              className="w-full bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-md shadow-brand-500/10 hover:shadow-lg hover:shadow-brand-500/25 transition-all duration-200 active:scale-[0.98] mt-4 flex justify-center items-center h-12 cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : "Sign Up"}
            </button>
          </form>

          <p className="text-center lg:text-left text-sm text-slate-600 mt-6">
            Already have an account? <Link to="/login" className="text-brand-600 font-bold hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
