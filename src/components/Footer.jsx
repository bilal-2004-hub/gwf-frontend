import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0b0c10] text-white pt-20 pb-12 overflow-hidden border-t border-gray-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top 4-Column Grid matching Screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-16 border-b border-gray-800/80">
          
          {/* Col 1 & 2: Brand and Contact details */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#683feb] flex items-center justify-center text-white shadow-md">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 19h4v-7H4v7zm6 0h4v-11h-4v11zm6 0h4V3h-4v16z" />
                </svg>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                GWF
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-gray-400 max-w-sm leading-relaxed">
              Business funding and profit-sharing for startups, freelancers, small businesses and entrepreneurs in Pakistan.
            </p>

            <div className="space-y-3 pt-2 text-xs text-gray-300">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>Office 4, Block B, Gulberg III, Lahore, Pakistan (demo address)</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <a href="mailto:support@gwf.demo" className="hover:text-purple-300 transition-colors">support@gwf.demo</a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <span>+92 42 0000 0000</span>
              </div>
            </div>
          </div>

          {/* Col 3: Platform */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
              PLATFORM
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li><Link to="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/insights" className="hover:text-white transition-colors">Insights</Link></li>
              <li><Link to="/faqs" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Col 4: Applicants & Investors */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
              APPLICANTS
            </h4>
            <ul className="space-y-2 text-xs text-gray-300 mb-6">
              <li><Link to="/apply" className="hover:text-white transition-colors">Apply for Funding</Link></li>
              <li><Link to="/categories" className="hover:text-white transition-colors">Funding Categories</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Document checklist</Link></li>
              <li><Link to="/#calculator" className="hover:text-white transition-colors">Fees</Link></li>
              <li><Link to="/apply" className="hover:text-white transition-colors">Register as Applicant</Link></li>
            </ul>

            <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pt-2">
              INVESTORS
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li><Link to="/invest" className="hover:text-white transition-colors">Become an Investor</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Verification</Link></li>
              <li><Link to="/#calculator" className="hover:text-white transition-colors">Investor fees</Link></li>
              <li><Link to="/risk-disclosure" className="hover:text-white transition-colors">Risk Disclosure</Link></li>
              <li><Link to="/invest" className="hover:text-white transition-colors">Register as Investor</Link></li>
            </ul>
          </div>

          {/* Col 5: Legal */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
              LEGAL
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li><Link to="/#privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/#terms" className="hover:text-white transition-colors">Terms of Use</Link></li>
              <li><Link to="/fee-policy" className="hover:text-white transition-colors">Fee & Refund Policy</Link></li>
              <li><Link to="/risk-disclosure" className="hover:text-white transition-colors">Risk Disclosure</Link></li>
              <li><Link to="/#complaints" className="hover:text-white transition-colors">Complaints Policy</Link></li>
              <li><Link to="/#regulatory" className="hover:text-white transition-colors">Regulatory Disclosures</Link></li>
            </ul>
          </div>

        </div>

        {/* Regulatory Banner Box */}
        <div className="my-8 bg-white/5 border border-white/10 rounded-2xl p-4 text-xs text-gray-400 text-center sm:text-left">
          GWF operates subject to applicable legal and regulatory approvals. Funding is not guaranteed. Capital may be at risk.
        </div>

        {/* Copyright & Sandbox info */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4 mb-10">
          <div>
            © 2026 Growing With Funds. All figures, people and companies shown are demo data.
          </div>
          <div>
            Preview build, sandbox mode
          </div>
        </div>

        {/* Giant Watermark Typography "GWF" */}
        <div className="relative text-center select-none pointer-events-none mt-4 overflow-hidden">
          <div className="text-[140px] sm:text-[220px] md:text-[300px] font-black tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white/15 to-transparent">
            GWF
          </div>
        </div>

      </div>
    </footer>
  );
}
