import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { LEGAL_TABS, RISK_DISCLOSURE_SECTIONS } from '../data/riskDisclosureData';

export default function RiskDisclosurePage() {
  const [activeSection, setActiveSection] = useState('capital-risk');

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#f8f9fc] min-h-screen py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* 1. Legal Tabs Navigation (Screenshot 1) */}
        <div className="flex items-center flex-wrap gap-2.5 mb-10">
          {LEGAL_TABS.map((tab) => (
            <Link
              key={tab.id}
              to={tab.path}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                tab.active
                  ? 'bg-[#0c0d12] text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-200/80 hover:border-gray-300 hover:text-gray-900 shadow-sm'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>

        {/* 2. Page Header (Screenshot 1) */}
        <div className="mb-12">
          {/* Tag */}
          <div className="inline-flex items-center gap-1.5 bg-purple-50 text-[#683feb] px-3 py-1 rounded-full text-[11px] font-bold tracking-wider mb-4 border border-purple-100/60">
            <FileText className="w-3.5 h-3.5 text-[#683feb]" />
            <span>LEGAL</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#111827] tracking-tight mb-4">
            Risk Disclosure
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed mb-3">
            Capital may be at risk. Profits are not guaranteed. Outcomes depend on actual business performance and the signed agreement.
          </p>

          {/* Timestamp */}
          <p className="text-xs text-gray-400">
            Last updated 16 Nov 2026 · Draft pending legal review
          </p>
        </div>

        {/* 3. Main Document Layout (Screenshots 1 & 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Table of Contents */}
          <div className="lg:col-span-3 lg:sticky lg:top-28 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400 block mb-3">
              ON THIS PAGE
            </span>
            <nav className="space-y-2">
              {RISK_DISCLOSURE_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={`block text-left text-sm transition-all py-1 w-full ${
                    activeSection === sec.id
                      ? 'border-l-2 border-[#683feb] pl-3 font-semibold text-[#683feb]'
                      : 'border-l-2 border-transparent pl-3 text-gray-500 hover:text-gray-900 font-medium'
                  }`}
                >
                  {sec.title}
                </button>
              ))}
            </nav>
          </div>

          {/* Right Document Card */}
          <div className="lg:col-span-9 bg-white rounded-[32px] p-8 sm:p-12 border border-gray-100 shadow-sm space-y-10">
            {RISK_DISCLOSURE_SECTIONS.map((sec) => (
              <div key={sec.id} id={sec.id} className="scroll-mt-28">
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-3 flex items-baseline gap-2">
                  <span className="text-gray-400 font-bold">{sec.num}.</span>
                  <span>{sec.title}</span>
                </h2>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                  {sec.content}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
