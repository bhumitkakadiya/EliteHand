import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import WorkerCard from '../../components/WorkerCard';
import Loader from '../../components/Loader';

const MOCK_WORKERS = [
  { _id: '1', name: 'Ramesh Kumar', category: 'Plumber', rating: 4.8, price: 500, image: 'https://ui-avatars.com/api/?name=Ramesh+Kumar&background=0D8ABC&color=fff' },
  { _id: '2', name: 'Suresh Electrician', category: 'Electrician', rating: 4.5, price: 300, image: 'https://ui-avatars.com/api/?name=Suresh+E&background=random' },
  { _id: '3', name: 'Anita Cleaning', category: 'Cleaner', rating: 4.9, price: 600, image: 'https://ui-avatars.com/api/?name=Anita&background=E040FB&color=fff' },
  { _id: '4', name: 'Kishore Carpenter', category: 'Carpenter', rating: 4.2, price: 800, image: 'https://ui-avatars.com/api/?name=Kishore+C&background=random' },
  { _id: '5', name: 'Raju Painter', category: 'Painter', rating: 4.7, price: 1200, image: 'https://ui-avatars.com/api/?name=Raju+P&background=random' },
];

const CATEGORIES = ['All', 'Plumber', 'Electrician', 'Cleaner', 'Carpenter', 'Painter'];

const Workers = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(categoryParam || 'All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Keep internal filter state in sync with URL queries
    if (categoryParam) {
      setFilter(categoryParam);
    } else {
      setFilter('All');
    }
  }, [categoryParam]);

  useEffect(() => {
    // Simulate network delay
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [filter, searchQuery]);

  const filteredWorkers = MOCK_WORKERS.filter(w => {
    const matchesCategory = filter === 'All' || w.category === filter;
    const matchesSearch = w.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          w.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) return <Loader fullScreen={false} />;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      {/* Header and Search */}
      <div className="bg-slate-900 rounded-3xl p-6 md:p-8 mb-8 text-white relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-600/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 text-center md:text-left">
          <span className="text-xs font-bold text-brand-400 uppercase tracking-widest block mb-1">Services Directory</span>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Find Services</h1>
          <p className="text-slate-400 text-sm mt-1">Discover elite, verified professionals around your area.</p>
        </div>

        <div className="relative z-10 w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-1.5 flex shadow-lg backdrop-blur-md">
          <input 
            type="text" 
            placeholder="Search by name or service..." 
            className="flex-grow px-4 py-2 bg-transparent border-0 outline-none text-white text-sm placeholder-slate-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="text-slate-400 hover:text-white px-2 text-sm"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2.5 pb-4 mb-8">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => {
              setFilter(cat);
              if (cat === 'All') {
                setSearchParams({});
              } else {
                setSearchParams({ category: cat });
              }
            }}
            className={`shrink-0 px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
              filter === cat 
                ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20' 
                : 'bg-white text-slate-600 border border-slate-100 hover:bg-slate-50 hover:text-slate-800 shadow-sm'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results Title */}
      <div className="mb-6 flex justify-between items-center">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">
          Results ({filteredWorkers.length})
        </h3>
      </div>

      {/* Results */}
      {filteredWorkers.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-slate-100 shadow-sm max-w-md mx-auto space-y-4">
          <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center text-2xl mx-auto">
            🔍
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">No workers found</h3>
            <p className="text-slate-500 text-sm mt-1">Try adjusting your filters or search query.</p>
          </div>
          <button 
            onClick={() => { setFilter('All'); setSearchQuery(''); setSearchParams({}); }}
            className="bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkers.map(worker => (
            <WorkerCard key={worker._id} worker={worker} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Workers;
