import React from 'react';
import { Shield, Lock, KeyRound, AlertOctagon, CheckCircle2 } from 'lucide-react';
import { SAFEGUARDS } from '../data/homepageData';

export default function DashboardAndSafeguards() {
  const getSafeguardIcon = (iconName) => {
    switch (iconName) {
      case 'user-check':
        return <Shield className="w-5 h-5 text-[#683feb]" />;
      case 'lock':
        return <Lock className="w-5 h-5 text-[#683feb]" />;
      case 'key':
        return <KeyRound className="w-5 h-5 text-[#683feb]" />;
      case 'alert-triangle':
        return <AlertOctagon className="w-5 h-5 text-[#683feb]" />;
      default:
        return <Shield className="w-5 h-5 text-[#683feb]" />;
    }
  };

  return (
    <section id="dashboard" className="py-20 md:py-28 bg-[#f8f9fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Sub-section 1: Everything tracked in one place */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 bg-purple-50 text-[#683feb] px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]"></span>
            <span>YOUR DASHBOARD</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            Everything tracked in <span className="italic font-serif text-[#683feb]">one</span> place
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            Applicants and investors each get a portal with live status, documents, offers, agreements and statements.
          </p>
        </div>

        {/* Dual Mockup Portal Windows matching Screenshot 8 */}
        <div className="relative max-w-5xl mx-auto mb-24">
          
          {/* Decorative Callout Pills */}
          <div className="hidden md:flex absolute -top-5 left-1/2 -translate-x-12 z-20 items-center space-x-1.5 bg-[#111827] text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-[#683feb] animate-ping" />
            <span>Live status tracker</span>
          </div>

          <div className="hidden md:flex absolute top-10 right-10 z-20 items-center space-x-1.5 bg-[#111827] text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            <span>Offers and agreements</span>
          </div>

          <div className="hidden md:flex absolute bottom-12 left-0 z-20 items-center space-x-1.5 bg-[#111827] text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Document checklist</span>
          </div>

          {/* Overlapping Mockup Cards Container */}
          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Applicant Portal Window (Left, 8 cols) */}
            <div className="md:col-span-8 bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden z-10">
              {/* Window Header */}
              <div className="bg-gray-50 border-b border-gray-100 px-4 py-2.5 flex items-center space-x-2">
                <div className="flex space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                </div>
                <span className="text-[11px] text-gray-500 font-medium ml-2">Applicant portal · Overview</span>
              </div>

              {/* Portal Content */}
              <div className="p-6">
                <div className="text-xs text-gray-400 font-medium">Overview</div>
                <div className="text-lg font-bold text-gray-900 mt-1 mb-4">Good morning, Ayesha</div>

                {/* Banner */}
                <div className="bg-[#683feb] text-white rounded-xl p-3.5 mb-4 text-xs">
                  <div className="text-[10px] text-purple-200 font-bold uppercase">NEXT STEP</div>
                  <div className="font-semibold text-sm">2 documents pending on GWF-2026-0142</div>
                </div>

                {/* Metrics row */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                    <div className="text-[10px] text-gray-400">Requested</div>
                    <div className="font-extrabold text-sm text-gray-800">PKR 500K</div>
                  </div>
                  <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                    <div className="text-[10px] text-gray-400">Fee status</div>
                    <div className="font-extrabold text-sm text-emerald-600">Paid</div>
                  </div>
                </div>

                {/* Checklist mini list */}
                <div className="space-y-1.5 text-[11px] text-gray-600">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#683feb]" />
                    <span>CNIC verification</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#683feb]" />
                    <span>Bank statements</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3.5 h-3.5 rounded-full border border-gray-300 flex items-center justify-center text-[8px]"></div>
                    <span>Business plan</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Investor Portal Window (Right, overlapping, 6 cols on desktop) */}
            <div className="md:col-span-6 md:-ml-20 bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden relative z-15 mt-[-40px] md:mt-12">
              {/* Window Header */}
              <div className="bg-gray-50 border-b border-gray-100 px-4 py-2.5 flex items-center space-x-2">
                <div className="flex space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                </div>
                <span className="text-[11px] text-gray-500 font-medium ml-2">Investor portal · Overview</span>
              </div>

              {/* Portal Content */}
              <div className="p-6">
                <div className="text-[10px] text-amber-700 bg-amber-50 p-2 rounded-lg font-medium mb-3">
                  Capital may be at risk. Profits are not guaranteed.
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50 border border-gray-100 text-xs">
                    <span className="font-semibold text-gray-800">🛍️ Retail · Lahore</span>
                    <span className="text-gray-500 text-[11px]">PKR 1,500,000 sought</span>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50 border border-gray-100 text-xs">
                    <span className="font-semibold text-gray-800">💻 Tech · Karachi</span>
                    <span className="text-gray-500 text-[11px]">PKR 3,000,000 sought</span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3 flex justify-between items-center text-xs">
                  <span className="font-bold text-gray-700">Distributions received</span>
                  <span className="w-8 h-8 rounded-lg bg-[#683feb] flex items-center justify-center text-white text-xs font-bold">
                    ✓
                  </span>
                </div>
                <div className="text-[10px] text-gray-400 mt-2">
                  ✓ Offer under admin review
                </div>
              </div>
            </div>

          </div>

          <div className="flex justify-center mt-6">
            <span className="text-[10px] font-bold tracking-wider text-gray-400 bg-gray-200 px-3 py-1 rounded-full">
              DEMO DATA ONLY
            </span>
          </div>
        </div>

        {/* Sub-section 2: Built with safeguards from day one */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 bg-purple-50 text-[#683feb] px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]"></span>
            <span>TRUST</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            Built with safeguards from <span className="italic font-serif text-[#683feb]">day one</span>
          </h2>
        </div>

        {/* 4 Safeguards Cards matching Screenshot 8 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {SAFEGUARDS.map((card, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center mb-5">
                {getSafeguardIcon(card.icon)}
              </div>
              <h3 className="text-base font-bold text-[#111827] mb-2">{card.title}</h3>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* Purple Banner at bottom of safeguards matching Screenshot 8 */}
        <div className="bg-purple-100/70 border border-purple-200/60 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#592ed6]">
          <div className="flex items-center space-x-2 font-medium">
            <AlertOctagon className="w-4 h-4 text-[#683feb] flex-shrink-0" />
            <span>Funding is not guaranteed. Capital may be at risk. Profits are not guaranteed.</span>
          </div>
          <a href="#risk-disclosure" className="font-bold underline hover:text-[#3c208e] flex-shrink-0">
            Read the risk disclosure
          </a>
        </div>

      </div>
    </section>
  );
}
