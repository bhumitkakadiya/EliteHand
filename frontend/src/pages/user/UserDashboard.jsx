import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MOCK_BOOKINGS = [
  { id: 'B101', workerId: '1', workerName: 'Ramesh Kumar', workerImage: 'https://ui-avatars.com/api/?name=Ramesh+Kumar&background=0D8ABC&color=fff', category: 'Plumber', date: '2026-06-12', time: '10:00 AM', status: 'Upcoming', amount: 1000 },
  { id: 'B092', workerId: '3', workerName: 'Anita Cleaning', workerImage: 'https://ui-avatars.com/api/?name=Anita&background=E040FB&color=fff', category: 'Cleaner', date: '2026-05-28', time: '02:00 PM', status: 'Completed', amount: 600 },
  { id: 'B085', workerId: '2', workerName: 'Suresh Electrician', workerImage: 'https://ui-avatars.com/api/?name=Suresh+E&background=E0E0E0&color=000', category: 'Electrician', date: '2026-05-10', time: '11:00 AM', status: 'Completed', amount: 800 },
];

// Simulated conversation messages per booking
const INITIAL_MESSAGES = {
  B101: [
    { from: 'worker', text: 'Hello! I confirmed your booking for June 12 at 10 AM. I will arrive on time.', time: '09:14 AM' },
    { from: 'worker', text: 'Please make sure the main water valve is accessible before I arrive.', time: '09:15 AM' },
  ],
  B092: [
    { from: 'worker', text: 'Hi! The cleaning session went really well. Let me know if anything needs attention.', time: '02:45 PM' },
    { from: 'user', text: 'Everything looks great, thank you!', time: '03:01 PM' },
    { from: 'worker', text: "Glad to hear! Do rate us if you're happy with the service. 😊", time: '03:05 PM' },
  ],
  B085: [
    { from: 'worker', text: 'Work is done. The wiring issue has been fully resolved.', time: '12:30 PM' },
    { from: 'user', text: 'Perfect, thanks for the quick fix!', time: '12:35 PM' },
  ],
};

const AUTO_REPLIES = [
  "Sure, I'll take care of that right away!",
  "Thanks for letting me know. I'm on my way.",
  "Understood. I'll bring all the necessary tools.",
  "No problem at all! See you soon.",
  "Got it! I'll confirm once I arrive at the location.",
];

// --- Chat Drawer Component ---
function ChatDrawer({ booking, onClose }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES[booking.id] || []);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { from: 'user', text: input.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
      setIsTyping(false);
      setMessages(prev => [...prev, {
        from: 'worker',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    }, 1200 + Math.random() * 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full sm:w-[400px] h-[90vh] sm:h-[580px] sm:mr-6 sm:mb-6 bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-100 animate-slide-up">
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100 bg-white shrink-0">
          <div className="relative">
            <img src={booking.workerImage} alt={booking.workerName} className="w-10 h-10 rounded-xl object-cover" />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-extrabold text-slate-900 truncate">{booking.workerName}</p>
            <p className="text-xs text-emerald-600 font-semibold">Online · {booking.category}</p>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded-lg font-semibold">#{booking.id}</span>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all cursor-pointer ml-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Booking info bar */}
        <div className="bg-brand-50 border-b border-brand-100 px-5 py-2.5 flex items-center gap-3 text-xs font-semibold text-brand-700 shrink-0">
          <span>📅 {booking.date}</span>
          <span className="text-brand-300">·</span>
          <span>⏰ {booking.time}</span>
          <span className={`ml-auto px-2 py-0.5 rounded-full font-extrabold ${booking.status === 'Upcoming' ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
            {booking.status}
          </span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50/40">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-2 ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.from === 'worker' && (
                <img src={booking.workerImage} alt="" className="w-7 h-7 rounded-lg object-cover shrink-0 self-end" />
              )}
              <div className={`max-w-[75%] space-y-1 ${msg.from === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.from === 'user'
                    ? 'bg-gradient-to-br from-brand-600 to-indigo-600 text-white rounded-br-sm'
                    : 'bg-white text-slate-800 border border-slate-100 shadow-sm rounded-bl-sm'
                }`}>
                  {msg.text}
                </div>
                <span className="text-[10px] text-slate-400 font-semibold px-1">{msg.time}</span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-2 justify-start">
              <img src={booking.workerImage} alt="" className="w-7 h-7 rounded-lg object-cover shrink-0 self-end" />
              <div className="bg-white border border-slate-100 shadow-sm px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
                {[0,1,2].map(i => (
                  <span key={i} className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div className="px-4 py-3.5 border-t border-slate-100 bg-white shrink-0 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 transition-all"
          />
          <button
            onClick={sendMessage}
            className="w-10 h-10 bg-gradient-to-br from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white rounded-xl flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-md shadow-brand-500/20 shrink-0"
          >
            <svg className="w-4 h-4 rotate-90" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Feedback Modal Component ---
function FeedbackModal({ booking, onClose }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const QUICK_TAGS = ['On Time', 'Professional', 'Great Work', 'Clean', 'Friendly', 'Recommended'];
  const [selectedTags, setSelectedTags] = useState([]);

  const toggleTag = (tag) => setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating) { alert('Please select a star rating.'); return; }
    setSubmitted(true);
    setTimeout(onClose, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl space-y-5">
        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-4xl">⭐</div>
            <h3 className="text-2xl font-extrabold text-slate-900">Thank You!</h3>
            <p className="text-slate-500 text-sm">Your feedback helps us maintain our quality standards.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-slate-900">Rate Your Experience</h3>
              <button onClick={onClose} className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-all cursor-pointer">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Worker info */}
            <div className="flex items-center gap-3 bg-slate-50 rounded-2xl p-4">
              <img src={booking.workerImage} alt="" className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <p className="font-extrabold text-slate-900 text-sm">{booking.workerName}</p>
                <p className="text-xs text-slate-500">{booking.category} · {booking.date}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Stars */}
              <div className="text-center space-y-2">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Overall Rating</p>
                <div className="flex justify-center gap-2">
                  {[1,2,3,4,5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="text-4xl transition-transform hover:scale-110 cursor-pointer"
                    >
                      <span className={star <= (hoverRating || rating) ? 'text-amber-400' : 'text-slate-200'}>★</span>
                    </button>
                  ))}
                </div>
                <p className="text-sm font-bold text-slate-600 min-h-5">
                  {(hoverRating || rating) === 5 ? 'Excellent!' : (hoverRating || rating) === 4 ? 'Very Good' : (hoverRating || rating) === 3 ? 'Good' : (hoverRating || rating) === 2 ? 'Fair' : (hoverRating || rating) === 1 ? 'Poor' : ''}
                </p>
              </div>

              {/* Quick Tags */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Highlights</p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TAGS.map(tag => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                        selectedTags.includes(tag)
                          ? 'bg-brand-600 border-brand-600 text-white'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-600'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Write a Review <span className="text-slate-400 normal-case font-medium">(Optional)</span></label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 text-sm text-slate-800 resize-none transition-all"
                  placeholder="Share your experience with this professional..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-extrabold rounded-2xl transition-all active:scale-[0.98] cursor-pointer shadow-md shadow-brand-500/10"
              >
                Submit Review
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

// --- Main Dashboard Component ---
const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [chatBooking, setChatBooking] = useState(null);
  const [feedbackBooking, setFeedbackBooking] = useState(null);

  const filteredBookings = MOCK_BOOKINGS.filter(b =>
    activeTab === 'Upcoming' ? b.status === 'Upcoming' : b.status === 'Completed'
  );

  const totalSpent = MOCK_BOOKINGS.filter(b => b.status === 'Completed').reduce((acc, b) => acc + b.amount, 0);

  return (
    <>
      {chatBooking && <ChatDrawer booking={chatBooking} onClose={() => setChatBooking(null)} />}
      {feedbackBooking && <FeedbackModal booking={feedbackBooking} onClose={() => setFeedbackBooking(null)} />}

      <div className="max-w-6xl mx-auto w-full px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Dashboard</h1>
            <p className="text-slate-500 text-sm mt-1">Manage and track your home service requests.</p>
          </div>
          <Link
            to="/workers"
            className="bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md shadow-brand-500/10 hover:shadow-lg hover:shadow-brand-500/20 transition-all duration-200 active:scale-95 text-center cursor-pointer"
          >
            + Book New Service
          </Link>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          {[
            { label: 'Total Bookings', value: MOCK_BOOKINGS.length, icon: '📂', color: 'bg-brand-50 text-brand-600' },
            { label: 'Active Services', value: MOCK_BOOKINGS.filter(b => b.status === 'Upcoming').length, icon: '⚡', color: 'bg-indigo-50 text-indigo-600' },
            { label: 'Total Spent', value: `₹${totalSpent.toLocaleString()}`, icon: '₹', color: 'bg-emerald-50 text-emerald-600' },
          ].map(metric => (
            <div key={metric.label} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md hover:border-brand-100 transition-all duration-300">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">{metric.label}</span>
                <span className="text-2xl font-extrabold text-slate-900 mt-1 block">{metric.value}</span>
              </div>
              <div className={`w-11 h-11 ${metric.color} rounded-xl flex items-center justify-center font-bold text-lg`}>{metric.icon}</div>
            </div>
          ))}
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-200 mb-6 gap-6">
          {['Upcoming', 'Completed'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 font-bold text-sm transition-all relative cursor-pointer ${
                activeTab === tab ? 'text-brand-600' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              {tab} Bookings
              {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-600 rounded-t-full" />}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm max-w-md mx-auto space-y-3">
            <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center text-2xl mx-auto">📅</div>
            <p className="text-slate-800 font-bold">No bookings found</p>
            <p className="text-slate-400 text-xs">You have no {activeTab.toLowerCase()} jobs at this moment.</p>
            <Link to="/workers" className="inline-block text-xs font-bold text-brand-600 bg-brand-50 hover:bg-brand-100 px-4 py-2 rounded-xl transition-colors mt-2">
              Find a Worker →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className="group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:border-brand-100 hover:shadow-md transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                  {/* Left: Worker info */}
                  <div className="flex items-center gap-4">
                    <div className="relative shrink-0">
                      <img src={booking.workerImage} alt={booking.workerName} className="w-14 h-14 rounded-2xl object-cover border border-slate-100 shadow-sm" />
                      {booking.status === 'Upcoming' && (
                        <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" />
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded">#{booking.id}</span>
                        <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">{booking.category}</span>
                      </div>
                      <h3 className="font-extrabold text-lg text-slate-900 group-hover:text-brand-600 transition-colors leading-snug">{booking.workerName}</h3>
                      <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-4 gap-y-1 font-medium">
                        <span className="flex items-center gap-1.5"><span>📅</span>{booking.date}</span>
                        <span className="flex items-center gap-1.5"><span>⏰</span>{booking.time}</span>
                        <span className="flex items-center gap-1.5"><span>💰</span>₹{booking.amount}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0 pt-3 md:pt-0 border-t border-slate-50 md:border-0">
                    <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                      booking.status === 'Upcoming' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'
                    }`}>
                      {booking.status}
                    </span>

                    {/* Message button */}
                    <button
                      onClick={() => setChatBooking(booking)}
                      className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-brand-600 bg-slate-50 hover:bg-brand-50 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-brand-200 transition-all cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                      </svg>
                      Chat
                    </button>

                    {booking.status === 'Completed' ? (
                      <button
                        onClick={() => setFeedbackBooking(booking)}
                        className="text-xs font-bold text-brand-600 hover:text-brand-700 bg-brand-50 hover:bg-brand-100/80 px-3 py-1.5 rounded-xl border border-brand-100 hover:border-brand-200 transition-all cursor-pointer"
                      >
                        ⭐ Rate Service
                      </button>
                    ) : (
                      <button className="text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100/80 px-3 py-1.5 rounded-xl border border-rose-100 hover:border-rose-200 transition-all cursor-pointer">
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default UserDashboard;
