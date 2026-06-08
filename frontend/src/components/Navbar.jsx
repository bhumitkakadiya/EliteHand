import { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    type: "booking",
    title: "Booking Confirmed",
    message: "Ramesh Kumar accepted your plumbing request for June 12.",
    time: "2 min ago",
    read: false,
    icon: "✅",
  },
  {
    id: 2,
    type: "promo",
    title: "Limited Offer 🎉",
    message: "Get 20% off your next AC repair booking. Use code COOL20.",
    time: "1 hr ago",
    read: false,
    icon: "🎁",
  },
  {
    id: 3,
    type: "review",
    title: "Rate Your Experience",
    message: "How was your cleaning session with Anita? Share your feedback.",
    time: "2 days ago",
    read: true,
    icon: "⭐",
  },
];

function BellIcon({ hasUnread }) {
  return (
    <div className="relative">
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
      {hasUnread && (
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white animate-pulse" />
      )}
    </div>
  );
}

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const navigate = useNavigate();
  const location = useLocation();
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setNotifOpen(false);
  }, [location.pathname]);

  // Close notification panel on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const markRead = (id) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border-b border-slate-100"
          : "bg-white border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-gradient-to-tr from-brand-600 to-indigo-500 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
              E
            </div>
            <span className="text-xl font-extrabold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent group-hover:from-brand-600 group-hover:to-brand-800 transition-all duration-300">
              EliteHand
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:gap-7">
            <Link
              to="/"
              className={`text-sm font-semibold tracking-wide transition-all relative py-1 ${
                isActive("/")
                  ? "text-brand-600"
                  : "text-slate-600 hover:text-brand-600"
              }`}
            >
              Home
              {isActive("/") && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-600 rounded-full" />
              )}
            </Link>
            <Link
              to="/workers"
              className={`text-sm font-semibold tracking-wide transition-all relative py-1 ${
                isActive("/workers")
                  ? "text-brand-600"
                  : "text-slate-600 hover:text-brand-600"
              }`}
            >
              Find Workers
              {isActive("/workers") && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-600 rounded-full" />
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-4 border-l border-slate-200 pl-6 ml-2">
                <Link
                  to={user.role === "worker" ? "/worker/dashboard" : "/dashboard"}
                  className={`text-sm font-semibold tracking-wide transition-colors ${
                    isActive(user.role === "worker" ? "/worker/dashboard" : "/dashboard")
                      ? "text-brand-600"
                      : "text-slate-600 hover:text-brand-600"
                  }`}
                >
                  Dashboard
                </Link>

                {/* Notification Bell */}
                <div ref={notifRef} className="relative">
                  <button
                    onClick={() => setNotifOpen((o) => !o)}
                    className="relative w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 hover:text-brand-600 hover:bg-brand-50 transition-all duration-200 cursor-pointer"
                    aria-label="Notifications"
                  >
                    <BellIcon hasUnread={unreadCount > 0} />
                    {unreadCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[9px] font-extrabold rounded-full flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {/* Notification Dropdown */}
                  {notifOpen && (
                    <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white rounded-2xl border border-slate-100 shadow-2xl shadow-slate-200/60 overflow-hidden z-50 animate-fade-in">
                      {/* Header */}
                      <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100 bg-slate-50/80">
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-sm text-slate-900">Notifications</h4>
                          {unreadCount > 0 && (
                            <span className="bg-brand-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                              {unreadCount} new
                            </span>
                          )}
                        </div>
                        {unreadCount > 0 && (
                          <button
                            onClick={markAllRead}
                            className="text-xs font-bold text-brand-600 hover:text-brand-700 cursor-pointer transition-colors"
                          >
                            Mark all read
                          </button>
                        )}
                      </div>

                      {/* Notification List */}
                      <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
                        {notifications.map((notif) => (
                          <div
                            key={notif.id}
                            onClick={() => markRead(notif.id)}
                            className={`flex gap-3 px-4 py-3.5 cursor-pointer transition-colors ${
                              notif.read
                                ? "bg-white hover:bg-slate-50/60"
                                : "bg-brand-50/40 hover:bg-brand-50/70"
                            }`}
                          >
                            <div className="w-8 h-8 rounded-xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-base shrink-0 mt-0.5">
                              {notif.icon}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <p className={`text-xs font-extrabold truncate ${notif.read ? "text-slate-700" : "text-slate-900"}`}>
                                  {notif.title}
                                </p>
                                {!notif.read && (
                                  <span className="w-2 h-2 bg-brand-500 rounded-full shrink-0 mt-0.5" />
                                )}
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed line-clamp-2">
                                {notif.message}
                              </p>
                              <p className="text-[10px] text-slate-400 mt-1 font-semibold">{notif.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="border-t border-slate-100 px-4 py-2.5 text-center">
                        <button className="text-xs font-bold text-brand-600 hover:text-brand-700 transition-colors cursor-pointer">
                          View all activity →
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleLogout}
                  className="text-sm font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100/80 px-4 py-2 rounded-xl transition-all duration-200 active:scale-95 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-5 border-l border-slate-200 pl-6 ml-2">
                <Link
                  to="/login"
                  className="text-sm font-semibold text-slate-600 hover:text-brand-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="text-sm font-bold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 px-5 py-2.5 rounded-xl shadow-sm shadow-brand-500/10 hover:shadow-md hover:shadow-brand-500/20 transition-all duration-300 active:scale-95 cursor-pointer"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            {user && (
              <div ref={notifRef} className="relative">
                <button
                  onClick={() => setNotifOpen((o) => !o)}
                  className="relative w-9 h-9 flex items-center justify-center rounded-xl text-slate-500 hover:text-brand-600 hover:bg-brand-50 transition-all cursor-pointer"
                >
                  <BellIcon hasUnread={unreadCount > 0} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[9px] font-extrabold rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 top-12 w-72 bg-white rounded-2xl border border-slate-100 shadow-2xl overflow-hidden z-50">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50">
                      <h4 className="font-extrabold text-sm text-slate-900">Notifications</h4>
                      {unreadCount > 0 && (
                        <button onClick={markAllRead} className="text-xs font-bold text-brand-600 cursor-pointer">
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-64 overflow-y-auto divide-y divide-slate-50">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markRead(notif.id)}
                          className={`flex gap-3 px-3 py-3 cursor-pointer ${notif.read ? "bg-white" : "bg-brand-50/40"}`}
                        >
                          <div className="w-7 h-7 rounded-lg bg-white border border-slate-100 flex items-center justify-center text-sm shrink-0">
                            {notif.icon}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">{notif.title}</p>
                            <p className="text-xs text-slate-500 line-clamp-1">{notif.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-600 hover:text-brand-600 hover:bg-brand-50 focus:outline-none transition-all duration-200"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-96 border-b border-slate-100 shadow-xl bg-white" : "max-h-0"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1.5 sm:px-3 bg-white">
          <Link
            to="/"
            className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
              isActive("/") ? "bg-brand-50 text-brand-700" : "text-slate-800 hover:bg-slate-50"
            }`}
          >
            Home
          </Link>
          <Link
            to="/workers"
            className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
              isActive("/workers") ? "bg-brand-50 text-brand-700" : "text-slate-800 hover:bg-slate-50"
            }`}
          >
            Find Workers
          </Link>

          <div className="border-t border-slate-100 my-3 pt-3">
            {user ? (
              <div className="space-y-2">
                <Link
                  to={user.role === "worker" ? "/worker/dashboard" : "/dashboard"}
                  className="block px-4 py-3 rounded-xl text-base font-bold text-brand-700 bg-brand-50/80 hover:bg-brand-50 text-center"
                >
                  My Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-center px-4 py-3 rounded-xl text-base font-semibold text-rose-600 bg-rose-50/50 hover:bg-rose-50 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 p-1">
                <Link
                  to="/login"
                  className="w-full text-center px-4 py-3 rounded-xl text-base font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="w-full text-center px-4 py-3 rounded-xl text-base font-bold text-white bg-gradient-to-r from-brand-600 to-indigo-600 shadow-md transition-colors"
                >
                  Create Account
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;