import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('EN');
  const location = useLocation();

  const isHowItWorks = location.pathname === '/how-it-works';
  const isApply = location.pathname === '/apply';
  const isInvest = location.pathname === '/invest';
  const isCategories = location.pathname === '/categories';
  const isAbout = location.pathname === '/about';
  const isFaqs = location.pathname === '/faqs';
  const isInsights = location.pathname === '/insights';
  const isContact = location.pathname === '/contact';

  return (
    <>
      {/* Top Banner Notice */}
      <div className="bg-[#0b0c10] text-[#9ca3af] text-[12px] py-1.5 px-4 text-center font-medium border-b border-white/5">
        Preview build with demo data. Funding is subject to review and approval and is not guaranteed.
      </div>

      {/* Main Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#683feb] to-[#8d69fa] flex items-center justify-center text-white shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform duration-200">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 19h4v-7H4v7zm6 0h4v-11h-4v11zm6 0h4V3h-4v16z" />
                </svg>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-[#111827]">
                GWF
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link
                to="/how-it-works"
                className={`text-[14px] font-semibold transition-all px-3 py-1.5 rounded-full ${
                  isHowItWorks
                    ? 'bg-purple-50 text-[#683feb] shadow-sm'
                    : 'text-gray-700 hover:text-[#683feb]'
                }`}
              >
                How It Works
              </Link>
              <Link
                to="/apply"
                className={`text-[14px] font-semibold transition-all px-3 py-1.5 rounded-full ${
                  isApply
                    ? 'bg-purple-50 text-[#683feb] shadow-sm'
                    : 'text-gray-700 hover:text-[#683feb]'
                }`}
              >
                Apply
              </Link>
              <Link
                to="/invest"
                className={`text-[14px] font-semibold transition-all px-3 py-1.5 rounded-full ${
                  isInvest
                    ? 'bg-purple-50 text-[#683feb] shadow-sm'
                    : 'text-gray-700 hover:text-[#683feb]'
                }`}
              >
                Invest
              </Link>
              <Link
                to="/categories"
                className={`text-[14px] font-semibold transition-all px-3 py-1.5 rounded-full ${
                  isCategories
                    ? 'bg-purple-50 text-[#683feb] shadow-sm'
                    : 'text-gray-700 hover:text-[#683feb]'
                }`}
              >
                Categories
              </Link>
              <Link
                to="/about"
                className={`text-[14px] font-semibold transition-all px-3 py-1.5 rounded-full ${
                  isAbout
                    ? 'bg-purple-50 text-[#683feb] shadow-sm'
                    : 'text-gray-700 hover:text-[#683feb]'
                }`}
              >
                About
              </Link>
              <Link
                to="/faqs"
                className={`text-[14px] font-semibold transition-all px-3 py-1.5 rounded-full ${
                  isFaqs
                    ? 'bg-purple-50 text-[#683feb] shadow-sm'
                    : 'text-gray-700 hover:text-[#683feb]'
                }`}
              >
                FAQs
              </Link>

              {/* More Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                  className="flex items-center space-x-1 text-[14px] font-semibold text-gray-700 hover:text-[#683feb] transition-colors focus:outline-none"
                >
                  <span>More</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${moreDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {moreDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                    <Link to="/#calculator" onClick={() => setMoreDropdownOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-[#683feb]">Fee Calculator</Link>
                    <Link to="/#profit-sharing" onClick={() => setMoreDropdownOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-[#683feb]">Profit Sharing</Link>
                    <Link to="/#dashboard" onClick={() => setMoreDropdownOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-[#683feb]">Portals & Tracking</Link>
                    <Link to="/insights" onClick={() => setMoreDropdownOpen(false)} className={`block px-4 py-2 text-sm hover:bg-purple-50 hover:text-[#683feb] ${isInsights ? 'text-[#683feb] font-semibold bg-purple-50' : 'text-gray-700'}`}>Insights</Link>
                    <Link to="/contact" onClick={() => setMoreDropdownOpen(false)} className={`block px-4 py-2 text-sm hover:bg-purple-50 hover:text-[#683feb] ${isContact ? 'text-[#683feb] font-semibold bg-purple-50' : 'text-gray-700'}`}>Contact</Link>
                  </div>
                )}
              </div>
            </nav>

            {/* Right Action buttons & Language toggle */}
            <div className="hidden lg:flex items-center space-x-4">
              <div className="flex items-center bg-[#f3f4f6] p-1 rounded-full text-xs font-semibold">
                <button
                  onClick={() => setCurrentLang('EN')}
                  className={`px-3 py-1 rounded-full transition-all ${
                    currentLang === 'EN'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setCurrentLang('UR')}
                  className={`px-3 py-1 rounded-full font-serif transition-all ${
                    currentLang === 'UR'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  اردو
                </button>
              </div>

              <Link
                to="/login"
                className="text-[14px] font-semibold text-gray-800 hover:text-[#683feb] px-3 py-2 transition-colors"
              >
                Login
              </Link>

              <Link
                to="/apply"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-[14px] font-semibold text-white bg-[#683feb] hover:bg-[#592ed6] transition-all duration-200 shadow-sm shadow-purple-500/30 hover:shadow-md hover:shadow-purple-500/40"
              >
                Register
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-6 space-y-3">
            <Link to="/how-it-works" onClick={() => setMobileMenuOpen(false)} className={`block py-2 text-base font-semibold ${isHowItWorks ? 'text-[#683feb]' : 'text-gray-800'}`}>How It Works</Link>
            <Link to="/apply" onClick={() => setMobileMenuOpen(false)} className={`block py-2 text-base font-semibold ${isApply ? 'text-[#683feb]' : 'text-gray-800'}`}>Apply</Link>
            <Link to="/invest" onClick={() => setMobileMenuOpen(false)} className={`block py-2 text-base font-semibold ${isInvest ? 'text-[#683feb]' : 'text-gray-800'}`}>Invest</Link>
            <Link to="/categories" onClick={() => setMobileMenuOpen(false)} className={`block py-2 text-base font-semibold ${isCategories ? 'text-[#683feb]' : 'text-gray-800'}`}>Categories</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className={`block py-2 text-base font-semibold ${isAbout ? 'text-[#683feb]' : 'text-gray-800'}`}>About</Link>
            <Link to="/#calculator" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-semibold text-gray-800 hover:text-[#683feb]">Fee Calculator</Link>
            <Link to="/#profit-sharing" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-semibold text-gray-800 hover:text-[#683feb]">Profit Sharing</Link>
            <Link to="/faqs" onClick={() => setMobileMenuOpen(false)} className={`block py-2 text-base font-semibold ${isFaqs ? 'text-[#683feb]' : 'text-gray-800'}`}>FAQs</Link>
            <Link to="/insights" onClick={() => setMobileMenuOpen(false)} className={`block py-2 text-base font-semibold ${isInsights ? 'text-[#683feb]' : 'text-gray-800'}`}>Insights</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className={`block py-2 text-base font-semibold ${isContact ? 'text-[#683feb]' : 'text-gray-800'}`}>Contact</Link>
            <div className="pt-4 flex flex-col space-y-3 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Language</span>
                <div className="flex items-center bg-[#f3f4f6] p-1 rounded-full text-xs font-semibold">
                  <button
                    onClick={() => setCurrentLang('EN')}
                    className={`px-3 py-1 rounded-full transition-all ${
                      currentLang === 'EN'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => setCurrentLang('UR')}
                    className={`px-3 py-1 rounded-full font-serif transition-all ${
                      currentLang === 'UR'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    اردو
                  </button>
                </div>
              </div>
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="w-full text-center py-2.5 rounded-xl border border-gray-200 text-gray-800 font-semibold text-sm">Login</Link>
              <Link to="/apply" onClick={() => setMobileMenuOpen(false)} className="w-full text-center py-2.5 rounded-xl bg-[#683feb] text-white font-semibold text-sm">Register</Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
