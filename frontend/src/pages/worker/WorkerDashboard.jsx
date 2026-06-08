import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MOCK_REQUESTS = [
  { id: 'REQ-01', user: 'Sunita Sharma', userImage: 'https://ui-avatars.com/api/?name=Sunita+Sharma&background=f43f5e&color=fff', date: '2026-06-20', time: '11:00 AM', status: 'Pending', price: 500, category: 'Plumbing', address: '12-B Nehruganj, Lucknow' },
  { id: 'REQ-02', user: 'Vikram Singh', userImage: 'https://ui-avatars.com/api/?name=Vikram+Singh&background=0ea5e9&color=fff', date: '2026-06-22', time: '04:00 PM', status: 'Pending', price: 750, category: 'Plumbing', address: '45 MG Road, Kanpur' },
];

const MOCK_COMPLETED = [
  { id: 'REQ-00', user: 'Pooja Verma', userImage: 'https://ui-avatars.com/api/?name=Pooja+Verma&background=a855f7&color=fff', date: '2026-06-10', time: '09:00 AM', status: 'Completed', price: 500, category: 'Plumbing', address: '78 Civil Lines, Allahabad' },
];

const ALL_JOBS = [...MOCK_REQUESTS, ...MOCK_COMPLETED];

// Initial messages per request
const INITIAL_MESSAGES = {
  'REQ-01': [
    { from: 'user', text: 'Hi! I have a leaking pipe under my sink that needs urgent attention.', time: '10:35 AM' },
    { from: 'worker', text: 'Hello Sunita! I will be there on June 20 at 11 AM. Please make sure the area is accessible.', time: '10:42 AM' },
  ],
  'REQ-02': [
    { from: 'user', text: 'Good afternoon. My kitchen tap is dripping constantly. Can you fix it?', time: '01:15 PM' },
  ],
  'REQ-00': [
    { from: 'user', text: 'Thank you so much! The pipeline is working perfectly now.', time: '11:30 AM' },
    { from: 'worker', text: 'Happy to help, Pooja! Call me anytime if you face any issues.', time: '11:35 AM' },
  ],
};

const AUTO_REPLIES = [
  "Sure, I will be there on time with all the necessary tools.",
  "Understood. I will take care of it right away.",
  "No problem at all! Let me know if you have any other concerns.",
  "Got it! I will inspect the issue thoroughly when I arrive.",
  "Thank you for letting me know. I will plan accordingly.",
];

const EARNINGS_HISTORY = [
  { month: 'June 2026', jobs: 2, earned: 1250, pending: 750 },
  { month: 'May 2026', jobs: 8, earned: 4200, pending: 0 },
  { month: 'April 2026', jobs: 6, earned: 3100, pending: 0 },
];

// --- Worker Chat Panel Component ---
function WorkerChatPanel({ job, onClose }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES[job.id] || []);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const workerMsg = {
      from: 'worker',
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, workerMsg]);
    setInput('');

    // Simulate user auto-reply
    setIsTyping(true);
    setTimeout(() => {
      const reply = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
      setIsTyping(false);
      setMessages(prev => [...prev, {
        from: 'user',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    }, 1500 + Math.random() * 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full sm:w-[400px] h-[90vh] sm:h-[570px] sm:mr-6 sm:mb-6 bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-100 animate-slide-up">

        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100 shrink-0 bg-slate-900 text-white">
          <div className="relative">
            <img src={job.userImage} alt={job.user} className="w-10 h-10 rounded-xl object-cover" />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-slate-900 rounded-full" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-extrabold truncate">{job.user}</p>
            <p className="text-xs text-emerald-400 font-semibold">{job.category} · {job.address}</p>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-slate-400 bg-white/10 px-2 py-1 rounded-lg font-bold">#{job.id}</span>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer ml-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Info bar */}
        <div className="bg-slate-800 border-b border-slate-700 px-5 py-2.5 flex items-center gap-3 text-xs font-semibold text-slate-300 shrink-0">
          <span>📅 {job.date}</span>
          <span className="text-slate-600">·</span>
          <span>⏰ {job.time}</span>
          <span className={`ml-auto px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
            job.status === 'Pending' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
          }`}>
            {job.status}
          </span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50/60">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-2 ${msg.from === 'worker' ? 'justify-end' : 'justify-start'}`}>
              {msg.from === 'user' && (
                <img src={job.userImage} alt="" className="w-7 h-7 rounded-lg object-cover shrink-0 self-end" />
              )}
              <div className={`max-w-[75%] space-y-1 flex flex-col ${msg.from === 'worker' ? 'items-end' : 'items-start'}`}>
                <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.from === 'worker'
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
              <img src={job.userImage} alt="" className="w-7 h-7 rounded-lg object-cover shrink-0 self-end" />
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
            placeholder="Reply to customer..."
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

// --- Main Worker Dashboard ---
const WorkerDashboard = () => {
  const [activeTab, setActiveTab] = useState('Requests');
  const [chatJob, setChatJob] = useState(null);
  const [acceptedJobs, setAcceptedJobs] = useState(new Set());
  const [declinedJobs, setDeclinedJobs] = useState(new Set());

  const items = activeTab === 'Requests' ? MOCK_REQUESTS : activeTab === 'Earnings' ? MOCK_COMPLETED : ALL_JOBS;

  const totalEarned = MOCK_COMPLETED.reduce((acc, j) => acc + j.price, 0);
  const pendingEarnings = MOCK_REQUESTS.reduce((acc, j) => acc + j.price, 0);

  const handleAccept = (id) => setAcceptedJobs(prev => new Set([...prev, id]));
  const handleDecline = (id) => setDeclinedJobs(prev => new Set([...prev, id]));

  return (
    <>
      {chatJob && <WorkerChatPanel job={chatJob} onClose={() => setChatJob(null)} />}

      <div className="max-w-6xl mx-auto w-full px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Worker Dashboard</h1>
            <p className="text-slate-500 text-sm mt-1">Manage your incoming job requests, chats, and earnings.</p>
          </div>
          <div className="flex gap-3 items-center flex-wrap">
            <div className="bg-emerald-50 px-5 py-3 rounded-2xl border border-emerald-100 shrink-0">
              <span className="block text-[10px] font-bold text-emerald-500 uppercase tracking-wider">Earned This Month</span>
              <span className="text-xl font-extrabold text-emerald-700">₹{totalEarned.toLocaleString()}</span>
            </div>
            <div className="bg-amber-50 px-5 py-3 rounded-2xl border border-amber-100 shrink-0">
              <span className="block text-[10px] font-bold text-amber-500 uppercase tracking-wider">Pending</span>
              <span className="text-xl font-extrabold text-amber-700">₹{pendingEarnings.toLocaleString()}</span>
            </div>
            <Link to="/worker/profile" className="bg-white px-5 py-3 rounded-2xl border border-slate-200 text-slate-700 text-sm font-bold hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 shadow-sm shrink-0">
              My Profile
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mb-8">
          {[
            { label: 'New Requests', value: MOCK_REQUESTS.length, icon: '📥', color: 'bg-brand-50 text-brand-600' },
            { label: 'Jobs Completed', value: MOCK_COMPLETED.length, icon: '✓', color: 'bg-emerald-50 text-emerald-600' },
            { label: 'Avg Rating', value: '4.8 ★', icon: '⭐', color: 'bg-amber-50 text-amber-600' },
            { label: 'Response Rate', value: '97%', icon: '⚡', color: 'bg-indigo-50 text-indigo-600' },
          ].map(stat => (
            <div key={stat.label} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md hover:border-brand-100 transition-all duration-300">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">{stat.label}</span>
                <span className="text-2xl font-extrabold text-slate-900 mt-1 block">{stat.value}</span>
              </div>
              <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center text-lg`}>{stat.icon}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 mb-6 gap-6 overflow-x-auto hide-scrollbar">
          {['Requests', 'Earnings', 'Messages'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 font-bold text-sm transition-all relative cursor-pointer shrink-0 ${
                activeTab === tab ? 'text-brand-600' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              {tab === 'Requests' ? `New Requests` : tab === 'Earnings' ? 'Job History' : 'Messages'}
              {tab === 'Requests' && MOCK_REQUESTS.length > 0 && (
                <span className="ml-1.5 text-[10px] bg-brand-600 text-white rounded-full px-1.5 py-0.5 font-extrabold align-middle">
                  {MOCK_REQUESTS.length}
                </span>
              )}
              {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-600 rounded-t-full" />}
            </button>
          ))}
        </div>

        {/* Tab Content: Requests */}
        {activeTab === 'Requests' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MOCK_REQUESTS.map((req) => {
              const accepted = acceptedJobs.has(req.id);
              const declined = declinedJobs.has(req.id);
              return (
                <div key={req.id} className={`bg-white p-6 rounded-2xl border shadow-sm transition-all duration-300 ${declined ? 'opacity-50 border-slate-100' : 'border-slate-100 hover:shadow-md hover:border-brand-100'}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <img src={req.userImage} alt={req.user} className="w-11 h-11 rounded-xl object-cover" />
                      <div>
                        <h3 className="font-extrabold text-base text-slate-900">{req.user}</h3>
                        <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">{req.category}</span>
                      </div>
                    </div>
                    <span className="font-extrabold text-emerald-600 text-lg">₹{req.price}</span>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-3 space-y-1.5 text-xs text-slate-500 font-medium mb-4">
                    <p className="flex items-center gap-2"><span>📅</span>{req.date} · {req.time}</p>
                    <p className="flex items-center gap-2"><span>📍</span>{req.address}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setChatJob(req)}
                      className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-brand-600 bg-slate-50 hover:bg-brand-50 px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-200 transition-all cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                      </svg>
                      Chat
                    </button>

                    {accepted ? (
                      <div className="flex-1 text-center text-xs font-extrabold text-emerald-600 bg-emerald-50 py-2 rounded-xl uppercase tracking-widest border border-emerald-100">
                        Accepted ✓
                      </div>
                    ) : declined ? (
                      <div className="flex-1 text-center text-xs font-extrabold text-rose-400 bg-rose-50 py-2 rounded-xl uppercase tracking-widest border border-rose-100">
                        Declined
                      </div>
                    ) : (
                      <div className="flex flex-1 gap-2">
                        <button
                          onClick={() => handleDecline(req.id)}
                          className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs py-2.5 rounded-xl border border-slate-200 transition-all cursor-pointer"
                        >
                          Decline
                        </button>
                        <button
                          onClick={() => handleAccept(req.id)}
                          className="flex-1 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-xs py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer"
                        >
                          Accept
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab Content: Earnings */}
        {activeTab === 'Earnings' && (
          <div className="space-y-5">
            {/* Monthly Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-2">
              {EARNINGS_HISTORY.map((row) => (
                <div key={row.month} className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md hover:border-brand-100 transition-all">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{row.month}</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">₹{row.earned.toLocaleString()}</p>
                  <p className="text-xs text-slate-500 mt-1">{row.jobs} jobs completed</p>
                  {row.pending > 0 && (
                    <p className="text-xs text-amber-600 font-semibold mt-1">₹{row.pending} pending</p>
                  )}
                </div>
              ))}
            </div>

            {/* Job History List */}
            <h3 className="text-sm font-extrabold text-slate-500 uppercase tracking-widest">Job History</h3>
            {MOCK_COMPLETED.map((req) => (
              <div key={req.id} className="group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-brand-100 transition-all flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img src={req.userImage} alt={req.user} className="w-11 h-11 rounded-xl object-cover" />
                  <div>
                    <h4 className="font-extrabold text-slate-900">{req.user}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">📅 {req.date} · ⏰ {req.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => setChatJob(req)}
                    className="text-xs font-bold text-slate-500 hover:text-brand-600 bg-slate-50 hover:bg-brand-50 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-brand-200 transition-all cursor-pointer"
                  >
                    Chat
                  </button>
                  <span className="text-sm font-extrabold text-emerald-600">₹{req.price}</span>
                  <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">Paid</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab Content: Messages */}
        {activeTab === 'Messages' && (
          <div className="space-y-3">
            <p className="text-xs text-slate-400 font-semibold mb-4">All active conversations with your customers.</p>
            {ALL_JOBS.map((job) => {
              const msgs = INITIAL_MESSAGES[job.id] || [];
              const lastMsg = msgs[msgs.length - 1];
              return (
                <button
                  key={job.id}
                  onClick={() => setChatJob(job)}
                  className="w-full bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-4 hover:shadow-md hover:border-brand-100 transition-all cursor-pointer text-left group"
                >
                  <div className="relative shrink-0">
                    <img src={job.userImage} alt={job.user} className="w-12 h-12 rounded-xl object-cover" />
                    <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 border-2 border-white rounded-full ${job.status === 'Pending' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-extrabold text-sm text-slate-900 group-hover:text-brand-600 transition-colors">{job.user}</p>
                      <span className="text-[10px] text-slate-400 font-semibold shrink-0 ml-2">{lastMsg?.time || ''}</span>
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{lastMsg?.text || 'No messages yet'}</p>
                  </div>
                  <div className="shrink-0">
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${job.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
                      {job.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default WorkerDashboard;
