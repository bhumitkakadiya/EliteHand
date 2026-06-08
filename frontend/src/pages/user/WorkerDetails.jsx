import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Loader from '../../components/Loader';

const MOCK_WORKERS_DETAILS = {
  '1': { _id: '1', name: 'Ramesh Kumar', category: 'Plumber', rating: 4.8, reviews: 124, price: 500, experience: '10 yrs', completedJobs: 312, about: "I am a professional plumber with over 10 years of experience in fixing leaks, installing new pipelines, and bathroom fittings. Quality work guaranteed.", image: 'https://ui-avatars.com/api/?name=Ramesh+Kumar&background=0D8ABC&color=fff&size=512', skills: ['Pipe Repair', 'Bathroom Fitting', 'Leak Detection', 'Water Heater'] },
  '2': { _id: '2', name: 'Suresh Electrician', category: 'Electrician', rating: 4.5, reviews: 89, price: 400, experience: '7 yrs', completedJobs: 198, about: "Certified commercial and residential electrician. Specializing in home wiring, appliance installations, smart switch setups, and emergency repairs.", image: 'https://ui-avatars.com/api/?name=Suresh+E&background=E0E0E0&color=000&size=512', skills: ['Wiring', 'Appliance Install', 'Smart Switches', 'Emergency Fix'] },
  '3': { _id: '3', name: 'Anita Cleaning', category: 'Cleaner', rating: 4.9, reviews: 215, price: 300, experience: '5 yrs', completedJobs: 487, about: "Providing top-grade deep cleaning services. Eco-friendly cleaning products used. Home, office, and post-construction cleaning options available.", image: 'https://ui-avatars.com/api/?name=Anita&background=E040FB&color=fff&size=512', skills: ['Deep Clean', 'Eco Products', 'Office Clean', 'Post-Construction'] },
  '4': { _id: '4', name: 'Kishore Carpenter', category: 'Carpenter', rating: 4.2, reviews: 56, price: 600, experience: '12 yrs', completedJobs: 145, about: "Custom woodcrafting, furniture repair, cabinet assembly, and door installations. Passionate about woodworking details and solid construction.", image: 'https://ui-avatars.com/api/?name=Kishore+C&background=9C27B0&color=fff&size=512', skills: ['Furniture Repair', 'Cabinet Assembly', 'Door Install', 'Custom Wood'] },
  '5': { _id: '5', name: 'Raju Painter', category: 'Painter', rating: 4.7, reviews: 67, price: 800, experience: '8 yrs', completedJobs: 203, about: "Interior and exterior wall paint specialist. Smooth finishes, wallpaper removal, wall putty, and textured paint styles tailored to your taste.", image: 'https://ui-avatars.com/api/?name=Raju+P&background=3F51B5&color=fff&size=512', skills: ['Interior Paint', 'Exterior Paint', 'Wall Putty', 'Textured Finish'] },
};

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const TIME_SLOTS = ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM'];

// Pre-fill some slots as booked for realism
const BOOKED_SLOTS = new Set(['Mon-8:00 AM', 'Mon-2:00 PM', 'Tue-10:00 AM', 'Wed-12:00 PM', 'Thu-4:00 PM', 'Fri-8:00 AM', 'Fri-6:00 PM', 'Sat-10:00 AM', 'Sat-2:00 PM']);

const MOCK_REVIEWS = [
  { name: 'Priya S.', rating: 5, date: 'May 2026', comment: 'Excellent work! Arrived on time and fixed everything professionally. Will hire again.' },
  { name: 'Rohit M.', rating: 4, date: 'Apr 2026', comment: 'Good service overall. Took a bit longer than expected but the quality was great.' },
  { name: 'Kavitha N.', rating: 5, date: 'Mar 2026', comment: 'Very professional and courteous. Explained the issue clearly before starting work.' },
];

function StarRating({ value }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= value ? 'text-amber-400' : 'text-slate-200'}>★</span>
      ))}
    </div>
  );
}

const WorkerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [worker, setWorker] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setWorker(MOCK_WORKERS_DETAILS[id] || MOCK_WORKERS_DETAILS['1']);
      setLoading(false);
    }, 600);
  }, [id]);

  if (loading) return <Loader fullScreen />;
  if (!worker) return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-4">
      <h2 className="text-2xl font-bold text-slate-800">Worker not found</h2>
      <Link to="/workers" className="text-brand-600 mt-4 underline font-bold">Back to directory</Link>
    </div>
  );

  const handleSlotSelect = (day, time) => {
    const key = `${day}-${time}`;
    if (BOOKED_SLOTS.has(key)) return;
    setSelectedSlot(time);
    setSelectedDay(day);
  };

  const handleBook = () => {
    if (!selectedSlot || !selectedDay) {
      alert('Please select an available time slot first.');
      return;
    }
    navigate(`/booking?workerId=${worker._id}&slot=${encodeURIComponent(selectedSlot)}&day=${encodeURIComponent(selectedDay)}&price=${worker.price}&category=${encodeURIComponent(worker.category)}&worker=${encodeURIComponent(worker.name)}`);
  };

  const estimatedTotal = worker.price * 2;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider mb-6">
        <Link to="/" className="hover:text-brand-600">Home</Link>
        <span>/</span>
        <Link to="/workers" className="hover:text-brand-600">Workers</Link>
        <span>/</span>
        <span className="text-slate-600">{worker.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Details Area */}
        <div className="lg:col-span-8 space-y-6">

          {/* Header Card */}
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="h-44 md:h-52 bg-gradient-to-r from-slate-900 to-slate-800 relative">
              <div className="absolute top-0 right-0 w-80 h-full bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, rgba(99,102,241,0.3) 0%, transparent 60%)' }} />
            </div>
            <div className="px-6 md:px-8 pb-8 pt-4 relative">
              <div className="absolute -top-14 left-6 md:left-8">
                <div className="w-24 h-24 md:w-28 md:h-28 bg-white rounded-2xl shadow-lg p-1.5 border border-slate-100">
                  <img src={worker.image} alt={worker.name} className="w-full h-full rounded-xl object-cover" />
                </div>
              </div>

              <div className="pt-12 md:pt-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">{worker.name}</h1>
                    <span className="shrink-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white shadow" title="Online now" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-3 py-1 rounded-full">{worker.category}</span>
                    <span className="text-xs font-semibold text-slate-500 bg-slate-50 px-3 py-1 rounded-full">{worker.experience} exp.</span>
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">{worker.completedJobs}+ jobs done</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-xl border border-amber-100 shrink-0 w-fit">
                  <span className="text-amber-500 text-sm">★</span>
                  <span className="font-extrabold text-sm text-amber-700">{worker.rating}</span>
                  <span className="text-xs text-amber-600">({worker.reviews} reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* About */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 pb-2 border-b border-slate-50">About Professional</h3>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">{worker.about}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {worker.skills.map(skill => (
                <span key={skill} className="text-xs font-semibold bg-brand-50 text-brand-600 px-3 py-1.5 rounded-full border border-brand-100">{skill}</span>
              ))}
            </div>
          </div>

          {/* Availability Grid */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-2 border-b border-slate-50">
              <h3 className="text-lg font-bold text-slate-900">Availability This Week</h3>
              <div className="flex items-center gap-4 text-xs font-semibold">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-emerald-100 border border-emerald-300 inline-block" />Available</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-slate-100 border border-slate-200 inline-block" />Booked</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-brand-100 border border-brand-400 inline-block" />Selected</span>
              </div>
            </div>

            <div className="overflow-x-auto -mx-2 px-2">
              <div className="min-w-[520px]">
                {/* Day Headers */}
                <div className="grid gap-1.5 mb-1.5" style={{ gridTemplateColumns: '70px repeat(6, 1fr)' }}>
                  <div />
                  {DAYS.map(day => (
                    <div key={day} className={`text-center text-xs font-extrabold py-1.5 rounded-lg ${selectedDay === day ? 'bg-brand-50 text-brand-600' : 'text-slate-500'}`}>
                      {day}
                    </div>
                  ))}
                </div>

                {/* Slot Grid */}
                {TIME_SLOTS.map(time => (
                  <div key={time} className="grid gap-1.5 mb-1.5" style={{ gridTemplateColumns: '70px repeat(6, 1fr)' }}>
                    <div className="flex items-center text-[10px] font-bold text-slate-400 pr-2 text-right">{time}</div>
                    {DAYS.map(day => {
                      const key = `${day}-${time}`;
                      const isBooked = BOOKED_SLOTS.has(key);
                      const isSelected = selectedDay === day && selectedSlot === time;
                      return (
                        <button
                          key={key}
                          onClick={() => handleSlotSelect(day, time)}
                          disabled={isBooked}
                          title={isBooked ? 'Already booked' : `Select ${day} ${time}`}
                          className={`h-9 rounded-lg border text-[10px] font-bold transition-all duration-150 cursor-pointer ${
                            isBooked
                              ? 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed'
                              : isSelected
                              ? 'bg-brand-100 border-brand-400 text-brand-700 shadow-sm scale-105'
                              : 'bg-emerald-50 border-emerald-200 text-emerald-600 hover:bg-emerald-100 hover:scale-105 active:scale-95'
                          }`}
                        >
                          {isBooked ? '✕' : isSelected ? '✓' : ''}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {selectedSlot && selectedDay && (
              <div className="bg-brand-50 border border-brand-100 rounded-2xl px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-brand-600 text-sm">📅</span>
                  <span className="text-sm font-bold text-brand-800">
                    Selected: <span className="text-brand-600">{selectedDay}, {selectedSlot}</span>
                  </span>
                </div>
                <button
                  onClick={() => { setSelectedSlot(null); setSelectedDay(null); }}
                  className="text-xs text-brand-400 hover:text-rose-500 font-bold cursor-pointer transition-colors"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          {/* Trust & Safety */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 pb-2 border-b border-slate-50">Trust & Safety</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {[
                { title: 'Identity Verified', sub: 'Government ID checked' },
                { title: 'Background Checked', sub: 'Criminal record check cleared' },
                { title: 'Skill Certified', sub: `${worker.category} proficiency test passed` },
                { title: 'Insurance Covered', sub: 'Work damage covered up to ₹50,000' },
              ].map(item => (
                <div key={item.title} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 font-bold text-sm">✓</div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{item.title}</p>
                    <p className="text-xs text-slate-400">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews Section */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-2 border-b border-slate-50">
              <h3 className="text-lg font-bold text-slate-900">Customer Reviews</h3>
              <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full">{worker.reviews} total</span>
            </div>
            <div className="space-y-4">
              {MOCK_REVIEWS.map((review, i) => (
                <div key={i} className="bg-slate-50/60 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 font-extrabold text-xs flex items-center justify-center">{review.name[0]}</div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{review.name}</p>
                        <p className="text-xs text-slate-400">{review.date}</p>
                      </div>
                    </div>
                    <StarRating value={review.rating} />
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Booking Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-5">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Service Fee</span>
              <div className="flex items-baseline mt-1.5">
                <span className="text-4xl font-extrabold text-slate-900">₹{worker.price}</span>
                <span className="text-slate-400 text-sm font-medium ml-1">/ hour</span>
              </div>
            </div>

            {selectedSlot && selectedDay ? (
              <div className="bg-brand-50 rounded-2xl px-4 py-3 border border-brand-100 space-y-1">
                <p className="text-xs font-bold text-brand-600 uppercase tracking-wide">Your Selected Slot</p>
                <p className="text-sm font-extrabold text-slate-900">{selectedDay} • {selectedSlot}</p>
              </div>
            ) : (
              <div className="bg-amber-50 rounded-2xl px-4 py-3 border border-amber-100">
                <p className="text-xs text-amber-700 font-semibold">👆 Select a time slot from the grid above to proceed.</p>
              </div>
            )}

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-xs text-slate-500 space-y-2.5">
              <div className="flex justify-between font-medium">
                <span>Hourly rate</span>
                <span className="text-slate-800 font-bold">₹{worker.price}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Est. duration</span>
                <span className="text-slate-800 font-bold">2 hrs</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Service fee</span>
                <span className="text-emerald-600 font-bold">Free</span>
              </div>
              <div className="border-t border-slate-200 pt-2.5 flex justify-between font-bold text-sm text-slate-800">
                <span>Est. total</span>
                <span>₹{estimatedTotal}</span>
              </div>
            </div>

            <button
              onClick={handleBook}
              className={`w-full block text-center font-bold text-sm py-4 rounded-2xl transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                selectedSlot
                  ? 'bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white shadow-md shadow-brand-500/10 hover:shadow-lg hover:shadow-brand-500/20'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {selectedSlot ? `Book for ${selectedDay}, ${selectedSlot}` : 'Select a Time Slot'}
            </button>

            <p className="text-[10px] text-slate-400 text-center font-semibold">
              Payment is processed securely only after job completion.
            </p>
          </div>

          {/* Quick stats card */}
          <div className="bg-slate-900 rounded-3xl p-5 text-white space-y-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Worker Stats</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Jobs Done', value: worker.completedJobs + '+' },
                { label: 'Response', value: '< 15 min' },
                { label: 'Experience', value: worker.experience },
                { label: 'Repeat Rate', value: '87%' },
              ].map(stat => (
                <div key={stat.label} className="bg-white/5 rounded-xl p-3">
                  <p className="text-lg font-extrabold text-white">{stat.value}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerDetails;
