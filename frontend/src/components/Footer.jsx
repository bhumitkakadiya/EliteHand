import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 mt-auto">
      {/* Upper Grid Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Information */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-tr from-brand-600 to-indigo-500 rounded-lg flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-brand-500/10">
              E
            </div>
            <span className="text-lg font-bold text-white group-hover:text-brand-400 transition-colors">
              EliteHand
            </span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Connecting homeowners with certified, top-tier service professionals for premium home maintenance and repair needs.
          </p>
          {/* Social Links */}
          <div className="flex gap-4 pt-2">
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-600 hover:text-white flex items-center justify-center transition-all duration-200">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
              </svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-600 hover:text-white flex items-center justify-center transition-all duration-200">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.95 4.57a10 10 0 01-2.82.78 4.96 4.96 0 002.16-2.72c-.95.55-2 1-3.13 1.2a4.92 4.92 0 00-8.38 4.48A14 14 0 011.67 3.15a4.93 4.93 0 001.52 6.57c-.8-.03-1.55-.25-2.2-.6v.06a4.92 4.92 0 003.95 4.8 4.97 4.97 0 01-2.22.08 4.93 4.93 0 004.6 3.42A9.87 9.87 0 010 19.54a13.94 13.94 0 007.55 2.21c9.05 0 14-7.5 14-14 0-.21 0-.43-.02-.65 1-.7 1.8-1.56 2.4-2.53z"/>
              </svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-600 hover:text-white flex items-center justify-center transition-all duration-200">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Categories / Services */}
        <div className="space-y-3.5">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Services</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/workers" className="hover:text-white transition-colors">Plumbing Solutions</Link></li>
            <li><Link to="/workers" className="hover:text-white transition-colors">Electrical Repairs</Link></li>
            <li><Link to="/workers" className="hover:text-white transition-colors">Cleaning Services</Link></li>
            <li><Link to="/workers" className="hover:text-white transition-colors">Painting & Decoration</Link></li>
          </ul>
        </div>

        {/* Company Info */}
        <div className="space-y-3.5">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="space-y-3.5">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Stay Updated</h3>
          <p className="text-sm text-slate-400">Subscribe for exclusive discounts and local service announcements.</p>
          <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-slate-900 border border-slate-800 text-slate-200 text-sm px-4 py-2.5 rounded-xl focus:outline-none focus:border-brand-500 w-full"
            />
            <button className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-all hover:shadow-lg shadow-brand-600/15 cursor-pointer">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Lower Footer */}
      <div className="border-t border-slate-900 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} EliteHand Services. All rights reserved. Made with excellence.
        </p>
        <div className="flex gap-4 text-xs text-slate-500">
          <a href="#" className="hover:underline">Cookies</a>
          <a href="#" className="hover:underline">Sitemap</a>
          <a href="#" className="hover:underline">Security</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
