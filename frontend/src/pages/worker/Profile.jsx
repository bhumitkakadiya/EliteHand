import React, { useState } from 'react';

const Profile = () => {
  const [profile] = useState({
    name: 'Worker Test',
    category: 'Plumber',
    price: 500,
    about: 'Experienced professional with 5 years of field work.',
    phone: '+91 9876543210'
  });

  return (
    <div className="max-w-3xl mx-auto w-full px-4 py-8">
      <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 overflow-hidden">
        {/* Cover image area */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 h-36 relative">
          <div className="absolute top-0 right-0 w-80 h-full bg-brand-600/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="absolute -bottom-12 left-6 md:left-8 w-24 h-24 bg-white rounded-2xl shadow-md border-4 border-white overflow-hidden">
            <img 
              src={`https://ui-avatars.com/api/?name=${profile.name}&background=0D8ABC&color=fff`} 
              alt="Profile" 
              className="w-full h-full object-cover" 
            />
          </div>
        </div>
        
        {/* Form Body */}
        <div className="pt-16 pb-8 px-6 md:px-8">
          <div className="mb-8">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{profile.name}</h1>
            <p className="text-brand-600 font-bold text-xs mt-1 uppercase tracking-wider">{profile.category} Specialist</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Display Name</label>
                <input 
                  type="text" 
                  defaultValue={profile.name}
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 font-medium text-sm focus:outline-none cursor-not-allowed"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Category</label>
                <input 
                  type="text" 
                  defaultValue={profile.category}
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 font-medium text-sm focus:outline-none cursor-not-allowed"
                  readOnly
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Base Price (₹ / hr)</label>
                <input 
                  type="number" 
                  defaultValue={profile.price}
                  className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Phone Number</label>
                <input 
                  type="text" 
                  defaultValue={profile.phone}
                  className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">About Section</label>
              <textarea 
                rows="4"
                defaultValue={profile.about}
                className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all resize-none font-medium leading-relaxed"
              />
            </div>

            <button 
              type="button"
              onClick={() => alert("Profile updated successfully (Simulated)")}
              className="px-8 py-3.5 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-sm rounded-xl shadow-md shadow-brand-500/10 hover:shadow-lg hover:shadow-brand-500/20 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Save Profile Values
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
