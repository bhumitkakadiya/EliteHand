import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';

const WORKER_MAP = {
  '1': { name: 'Ramesh Kumar', category: 'Plumber', price: 500, image: 'https://ui-avatars.com/api/?name=Ramesh+Kumar&background=0D8ABC&color=fff' },
  '2': { name: 'Suresh Electrician', category: 'Electrician', price: 400, image: 'https://ui-avatars.com/api/?name=Suresh+E&background=E0E0E0&color=000' },
  '3': { name: 'Anita Cleaning', category: 'Cleaner', price: 300, image: 'https://ui-avatars.com/api/?name=Anita&background=E040FB&color=fff' },
  '4': { name: 'Kishore Carpenter', category: 'Carpenter', price: 600, image: 'https://ui-avatars.com/api/?name=Kishore+C&background=9C27B0&color=fff' },
  '5': { name: 'Raju Painter', category: 'Painter', price: 800, image: 'https://ui-avatars.com/api/?name=Raju+P&background=3F51B5&color=fff' },
};

const TIME_SLOTS = ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM'];
const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

function SuccessModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl space-y-5 animate-fade-in">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto">
          <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-3xl">✅</div>
        </div>
        <div>
          <h3 className="text-2xl font-extrabold text-slate-900">Booking Confirmed!</h3>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed">
            Your service has been booked. The professional will contact you shortly to confirm arrival.
          </p>
        </div>
        <div className="bg-emerald-50 rounded-2xl px-4 py-3 text-sm text-emerald-700 font-semibold">
          Payment is collected after job completion.
        </div>
        <button
          onClick={onClose}
          className="w-full bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-extrabold py-3.5 rounded-2xl transition-all active:scale-[0.98] cursor-pointer"
        >
          Go to My Dashboard
        </button>
      </div>
    </div>
  );
}

const Booking = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);

  // Read URL params
  const workerId = searchParams.get('workerId');
  const slotParam = searchParams.get('slot');
  const dayParam = searchParams.get('day');
  const priceParam = searchParams.get('price');
  const categoryParam = searchParams.get('category');
  const workerNameParam = searchParams.get('worker');

  const workerInfo = WORKER_MAP[workerId] || null;
  const hourlyRate = priceParam ? Number(priceParam) : workerInfo?.price || 0;

  // Form state — pre-filled from URL params
  const [duration, setDuration] = useState(2);
  const [date, setDate] = useState('');
  const [selectedTime, setSelectedTime] = useState(slotParam || '');
  const [selectedDay, setSelectedDay] = useState(dayParam || '');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const displayWorkerName = workerNameParam || workerInfo?.name || 'Selected Professional';
  const displayCategory = categoryParam || workerInfo?.category || 'Service';
  const displayImage = workerInfo?.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayWorkerName)}&background=6366f1&color=fff`;

  const estimatedTotal = hourlyRate * duration;
  const platformFee = 0;

  const handleBooking = (e) => {
    e.preventDefault();
    if (!address.trim()) {
      alert('Please enter your service address.');
      return;
    }
    if (!selectedTime) {
      alert('Please select a time slot.');
      return;
    }
    setShowSuccess(true);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    navigate('/dashboard');
  };

  return (
    <>
      {showSuccess && <SuccessModal onClose={handleSuccessClose} />}

      <div className="max-w-5xl mx-auto w-full px-4 py-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider mb-6">
          <Link to="/" className="hover:text-brand-600">Home</Link>
          <span>/</span>
          {workerId && <Link to={`/workers/${workerId}`} className="hover:text-brand-600">Worker</Link>}
          {workerId && <span>/</span>}
          <span className="text-slate-600">Book Service</span>
        </div>

        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Complete Your Booking</h1>
          <p className="text-slate-500 text-sm mt-1">Review your details and confirm to schedule the service.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Column */}
          <div className="lg:col-span-8 space-y-6">

            {/* Worker Preview (if known) */}
            {(displayWorkerName || displayCategory) && (
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex items-center gap-4">
                <img src={displayImage} alt={displayWorkerName} className="w-14 h-14 rounded-xl object-cover border border-slate-100 shadow" />
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Booking with</p>
                  <p className="text-lg font-extrabold text-slate-900">{displayWorkerName}</p>
                  <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">{displayCategory}</span>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-xs text-slate-400 font-semibold">Rate</p>
                  <p className="text-xl font-extrabold text-slate-900">₹{hourlyRate}<span className="text-sm font-medium text-slate-400">/hr</span></p>
                </div>
              </div>
            )}

            {/* Scheduling Form */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-8 space-y-6">
              <div className="pb-4 border-b border-slate-50">
                <h2 className="text-xl font-extrabold text-slate-900">Schedule Details</h2>
                <p className="text-slate-500 text-sm mt-0.5">When should the professional arrive?</p>
              </div>

              <form onSubmit={handleBooking} className="space-y-6">
                {/* Date + Duration */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Service Date</label>
                    <input
                      type="date"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 text-sm text-slate-800 transition-all"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Duration</label>
                      <span className="text-xs font-extrabold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-lg">{duration} hr{duration > 1 ? 's' : ''}</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={8}
                      step={1}
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="w-full h-2 rounded-full appearance-none cursor-pointer accent-brand-600 mt-1"
                      style={{ background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${((duration - 1) / 7) * 100}%, #e2e8f0 ${((duration - 1) / 7) * 100}%, #e2e8f0 100%)` }}
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-semibold">
                      <span>1 hr</span><span>4 hrs</span><span>8 hrs</span>
                    </div>
                  </div>
                </div>

                {/* Time Slot Picker */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Preferred Time Slot</label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition-all duration-150 cursor-pointer text-center ${
                          selectedTime === slot
                            ? 'bg-brand-600 border-brand-600 text-white shadow-md shadow-brand-500/20'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  {slotParam && selectedTime === slotParam && (
                    <p className="text-xs text-brand-600 font-semibold mt-2 flex items-center gap-1">
                      <span>✓</span> Pre-filled from your selected slot
                    </p>
                  )}
                </div>

                {/* Day of Week */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Preferred Day</label>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {DAYS_OF_WEEK.map((day) => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setSelectedDay(day)}
                        className={`py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          selectedDay === day || (dayParam && day.startsWith(dayParam))
                            ? 'bg-brand-600 border-brand-600 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-brand-300 hover:text-brand-600 hover:bg-brand-50'
                        }`}
                      >
                        {day.slice(0, 3)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Service Address</label>
                  <textarea
                    rows="3"
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 text-sm text-slate-800 resize-none transition-all"
                    placeholder="Enter your full house address with landmark"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Special Instructions <span className="text-slate-400 normal-case font-medium">(Optional)</span></label>
                  <input
                    type="text"
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 text-sm text-slate-800 transition-all"
                    placeholder="E.g., Ring doorbell, call before arriving, bring extra parts"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block animate-pulse" />
                    <span>Pay after job completion</span>
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-3.5 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-extrabold rounded-xl shadow-md shadow-brand-500/10 hover:shadow-lg hover:shadow-brand-500/20 transition-all duration-200 active:scale-[0.98] cursor-pointer text-sm"
                  >
                    Confirm Booking →
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* Price Summary */}
            <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 space-y-5">
              <h3 className="font-extrabold text-base border-b border-slate-800 pb-3">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Hourly rate</span>
                  <span className="font-bold">₹{hourlyRate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Duration</span>
                  <span className="font-bold">{duration} hr{duration > 1 ? 's' : ''}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Service fee</span>
                  <span className="font-bold text-emerald-400">₹{platformFee} Free</span>
                </div>
                {selectedTime && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Time slot</span>
                    <span className="font-bold text-brand-400">{selectedDay ? `${selectedDay.slice(0,3)}, ` : ''}{selectedTime}</span>
                  </div>
                )}
                <div className="border-t border-slate-700 pt-3 flex justify-between text-lg font-extrabold">
                  <span>Estimated Total</span>
                  <span className="text-brand-400">₹{estimatedTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Safety Assurance */}
            <div className="bg-white rounded-3xl border border-slate-100 p-5 space-y-3 shadow-sm">
              <p className="text-xs font-extrabold text-slate-500 uppercase tracking-widest">Booking Protection</p>
              {[
                { icon: '🛡️', text: 'Verified, background-checked professional' },
                { icon: '💳', text: 'Pay only after job is done' },
                { icon: '🔁', text: 'Free re-service if not satisfied' },
                { icon: '📞', text: '24/7 support during service' },
              ].map(item => (
                <div key={item.text} className="flex items-start gap-3 text-xs">
                  <span className="text-base">{item.icon}</span>
                  <span className="text-slate-500 leading-relaxed">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Booking;
