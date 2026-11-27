import React from 'react';
import { ArrowUpRight, Store, Briefcase, FileText } from 'lucide-react';
import {
  APPLICANT_JOURNEY_STEPS,
  INVESTOR_JOURNEY_STEPS,
  APPLICANT_DOCUMENTS,
  INVESTOR_DOCUMENTS,
  APPLICANT_TIMELINE,
  INVESTOR_TIMELINE,
} from '../data/howItWorksData';
import { STEPS_APPLICANTS } from '../data/homepageData';

export default function HowItWorksPage() {
  const renderVisualMockup = (cardType) => {
    switch (cardType) {
      case 'otp':
        return (
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-3 w-48 mx-auto text-center">
            <div className="text-[10px] text-gray-500 font-medium mb-1.5">Enter the 6-digit code</div>
            <div className="flex justify-center space-x-1.5 mb-1.5">
              <span className="w-5 h-6 rounded bg-gray-50 border border-gray-200 text-xs font-bold flex items-center justify-center">1</span>
              <span className="w-5 h-6 rounded bg-gray-50 border border-gray-200 text-xs font-bold flex items-center justify-center">2</span>
              <span className="w-5 h-6 rounded bg-gray-50 border border-gray-200 text-xs font-bold flex items-center justify-center">3</span>
              <span className="w-5 h-6 rounded bg-gray-50 border border-gray-200 text-xs font-bold flex items-center justify-center">4</span>
              <span className="w-5 h-6 rounded border-2 border-[#683feb] flex items-center justify-center"></span>
              <span className="w-5 h-6 rounded bg-gray-50 border border-gray-200 flex items-center justify-center"></span>
            </div>
            <div className="text-[9px] text-gray-400">Resend in 0:24</div>
          </div>
        );
      case 'docs':
        return (
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-2.5 w-48 mx-auto text-[10px] space-y-1.5">
            <div className="flex items-center justify-between bg-purple-50/60 p-1 rounded">
              <span className="flex items-center space-x-1 font-semibold text-gray-700">
                <span className="text-[#683feb]">✓</span>
                <span>CNIC</span>
              </span>
              <span className="text-[9px] text-gray-400 font-medium">Uploaded</span>
            </div>
            <div className="flex items-center justify-between bg-purple-50/60 p-1 rounded">
              <span className="flex items-center space-x-1 font-semibold text-gray-700">
                <span className="text-[#683feb]">✓</span>
                <span>Bank statements</span>
              </span>
              <span className="text-[9px] text-gray-400 font-medium">Uploaded</span>
            </div>
            <div className="flex items-center justify-between p-1">
              <span className="flex items-center space-x-1 font-semibold text-gray-700">
                <span className="w-3 h-3 rounded-full border border-purple-400 flex items-center justify-center text-[7px] text-[#683feb]">⚙️</span>
                <span>Business plan</span>
              </span>
              <span className="text-[9px] text-purple-600 font-bold">64%</span>
            </div>
          </div>
        );
      case 'fee':
        return (
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-3 w-48 mx-auto text-[10px] space-y-1">
            <div className="flex justify-between text-gray-600 font-medium">
              <span>Fee (10%)</span>
              <span className="font-bold text-gray-900">PKR 50,000</span>
            </div>
            <div className="flex justify-between text-gray-400 text-[9px]">
              <span>Taxes</span>
              <span>As applicable</span>
            </div>
            <div className="border-t border-gray-100 pt-1 flex justify-between items-center font-bold text-gray-900">
              <span className="bg-amber-100 text-amber-800 text-[8px] font-semibold px-1 py-0.5 rounded">Non-refundable</span>
              <span>PKR 50,000</span>
            </div>
          </div>
        );
      case 'review':
        return (
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-2.5 w-48 mx-auto text-[10px] space-y-1">
            <div className="flex items-center space-x-1.5 text-gray-700 font-medium">
              <span className="text-purple-600">✓</span>
              <span>KYC verified</span>
            </div>
            <div className="flex items-center space-x-1.5 text-gray-700 font-medium">
              <span className="text-purple-600">✓</span>
              <span>Documents checked</span>
            </div>
            <div className="flex items-center space-x-1.5 text-gray-400">
              <div className="w-3 h-3 rounded-sm border border-gray-300"></div>
              <span>Financials review</span>
            </div>
            <div className="inline-flex items-center space-x-1 bg-purple-50 text-[#683feb] px-2 py-0.5 rounded-full text-[9px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#683feb] animate-pulse"></span>
              <span>Due Diligence</span>
            </div>
          </div>
        );
      case 'offer':
        return (
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-2.5 w-48 mx-auto text-center">
            <div className="text-[10px] font-extrabold text-gray-900">Offer · PKR 500,000</div>
            <div className="text-[9px] text-gray-500 mb-2">Profit share 40 / 60 · 24 months</div>
            <button className="w-full bg-[#683feb] text-white py-1 rounded-md text-[10px] font-bold flex items-center justify-center space-x-1 shadow-sm">
              <span>Sign agreement</span>
            </button>
          </div>
        );
      case 'disbursement':
        return (
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-2.5 w-48 mx-auto text-[10px] space-y-1.5">
            <div className="flex justify-between items-center font-bold text-gray-800">
              <span>Disbursement</span>
              <span className="text-gray-500 text-[9px] font-normal">Stage 2 of 3</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="w-2/3 h-full bg-[#683feb] rounded-full"></div>
            </div>
            <div className="flex justify-between items-center text-[9px]">
              <span className="text-gray-400">Next report: 30 Nov</span>
              <span className="bg-emerald-50 text-emerald-700 font-bold px-1.5 py-0.5 rounded">Partially Disbursed</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#f8f9fc] min-h-screen">
      
      {/* 1. Header Banner & Hero Section (Screenshot 1) */}
      <section className="pt-8 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[36px] md:rounded-[44px] bg-gradient-to-b from-[#683feb] via-[#653aeb] to-[#7c5cf7] text-white pt-14 pb-20 px-6 sm:px-12 text-center overflow-hidden shadow-2xl shadow-indigo-500/20">
            
            {/* Subtle concentric background ripples */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-[800px] h-[800px] rounded-full border border-white/30" />
              <div className="absolute w-[1100px] h-[1100px] rounded-full border border-white/20" />
            </div>

            {/* Pill Tag */}
            <div className="relative inline-flex items-center space-x-2 bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-white/95 mb-6 border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-200"></span>
              <span>HOW IT WORKS</span>
            </div>

            {/* Title */}
            <h1 className="relative text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.15] mb-6">
              Two journeys, one <span className="italic font-serif font-normal text-purple-200">clear</span> <br />
              process
            </h1>

            {/* Subtitle */}
            <p className="relative text-base sm:text-lg text-purple-100 max-w-2xl mx-auto font-normal leading-relaxed">
              Every step is tracked, every fee is disclosed and every decision is made by people. Here is what to expect.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Dual Side-by-Side Journeys (Screenshot 1 & 2) */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT COLUMN: Applicant journey */}
          <div className="space-y-6">
            {/* Top Card */}
            <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-[#683feb] flex items-center justify-center mb-5">
                <Store className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#111827] mb-2">
                Applicant journey
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                For startups, freelancers, small businesses and entrepreneurs.
              </p>
              <a
                href="#start-application"
                className="inline-flex items-center space-x-2 bg-[#683feb] hover:bg-[#592ed6] text-white px-6 py-3 rounded-full font-bold text-sm shadow-md transition-all group"
              >
                <span>Start an application</span>
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </a>
            </div>

            {/* Section label: Steps */}
            <div className="text-base font-extrabold text-[#111827] pt-2">
              Steps
            </div>

            {/* 6 Step Cards */}
            <div className="space-y-4">
              {APPLICANT_JOURNEY_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start space-x-4 hover:shadow-md transition-shadow"
                >
                  <div className="w-8 h-8 rounded-full bg-purple-50 text-[#683feb] flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-1">{step.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Documents you will need Card */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
              <div>
                <h3 className="text-base font-bold text-gray-900">Documents you will need</h3>
                <p className="text-xs text-gray-500">Exact requirements depend on your category and amount.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {APPLICANT_DOCUMENTS.map((doc, idx) => (
                  <div
                    key={idx}
                    className="flex items-center space-x-2 bg-gray-50/70 p-3 rounded-xl border border-gray-100 text-xs text-gray-700 font-medium"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#683feb] flex-shrink-0" />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Typical timeline Card */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-gray-900">Typical timeline</h3>
                <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                  ESTIMATE, NOT A PROMISE
                </span>
              </div>

              <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-purple-100">
                {APPLICANT_TIMELINE.map((item, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-6 top-1.5 w-2.5 h-2.5 rounded-full bg-[#683feb] ring-4 ring-purple-50"></span>
                    <div className="text-xs font-bold text-gray-900">{item.status}</div>
                    <div className="text-[11px] text-gray-500">{item.detail}</div>
                    <div className="text-[10px] text-purple-700 font-medium mt-0.5">{item.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Investor journey */}
          <div className="space-y-6">
            {/* Top Card */}
            <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-[#683feb] flex items-center justify-center mb-5">
                <Briefcase className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#111827] mb-2">
                Investor journey
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                For individuals and entities who want to fund reviewed businesses.
              </p>
              <a
                href="#register-investor"
                className="inline-flex items-center space-x-2 bg-[#683feb] hover:bg-[#592ed6] text-white px-6 py-3 rounded-full font-bold text-sm shadow-md transition-all group"
              >
                <span>Register as investor</span>
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </a>
            </div>

            {/* Section label: Steps */}
            <div className="text-base font-extrabold text-[#111827] pt-2">
              Steps
            </div>

            {/* 5 Step Cards */}
            <div className="space-y-4">
              {INVESTOR_JOURNEY_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start space-x-4 hover:shadow-md transition-shadow"
                >
                  <div className="w-8 h-8 rounded-full bg-purple-50 text-[#683feb] flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-1">{step.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Documents you will need Card */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
              <div>
                <h3 className="text-base font-bold text-gray-900">Documents you will need</h3>
                <p className="text-xs text-gray-500">Exact requirements depend on your category and amount.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {INVESTOR_DOCUMENTS.map((doc, idx) => (
                  <div
                    key={idx}
                    className="flex items-center space-x-2 bg-gray-50/70 p-3 rounded-xl border border-gray-100 text-xs text-gray-700 font-medium"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#683feb] flex-shrink-0" />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Typical timeline Card */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-gray-900">Typical timeline</h3>
                <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                  ESTIMATE, NOT A PROMISE
                </span>
              </div>

              <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-purple-100">
                {INVESTOR_TIMELINE.map((item, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-6 top-1.5 w-2.5 h-2.5 rounded-full bg-[#683feb] ring-4 ring-purple-50"></span>
                    <div className="text-xs font-bold text-gray-900">{item.status}</div>
                    <div className="text-[11px] text-gray-500">{item.detail}</div>
                    <div className="text-[10px] text-purple-700 font-medium mt-0.5">{item.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. The applicant steps, visually (Screenshot 3) */}
      <section className="py-16 md:py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 bg-purple-50 text-[#683feb] px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]"></span>
              <span>AT A GLANCE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
              The applicant steps, visually
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {STEPS_APPLICANTS.map((item, index) => (
              <div
                key={index}
                className="bg-[#fcfdff] rounded-3xl p-6 sm:p-7 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="bg-gradient-to-b from-gray-50 to-purple-50/30 rounded-2xl h-44 flex items-center justify-center p-4 mb-6 border border-gray-100/60">
                  {renderVisualMockup(item.cardType)}
                </div>

                <div>
                  <div className="text-[11px] font-bold tracking-wider text-[#683feb] uppercase mb-1.5">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-extrabold text-[#111827] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Big Purple Call to Action Card (Screenshot 3) */}
          <div className="relative rounded-[36px] md:rounded-[44px] bg-gradient-to-b from-[#683feb] via-[#653aeb] to-[#7c5cf7] text-white py-16 sm:py-20 px-6 sm:px-12 text-center overflow-hidden shadow-2xl shadow-indigo-500/20">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-[600px] h-[600px] rounded-full border border-white/30" />
              <div className="absolute w-[900px] h-[900px] rounded-full border border-white/20" />
            </div>

            <h2 className="relative text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto mb-4">
              Ready to grow with GWF?
            </h2>

            <p className="relative text-sm sm:text-base md:text-lg text-purple-100 max-w-xl mx-auto mb-8 font-normal">
              Apply for business funding or register as an investor. Both start with a quick, secure sign-up.
            </p>

            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a
                href="#apply-funding"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white text-[#111827] px-8 py-3.5 rounded-full font-bold text-sm hover:bg-gray-50 transition-all duration-200 shadow-lg group"
              >
                <span>Apply for Funding</span>
                <div className="w-5 h-5 rounded-full bg-[#111827] text-white flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </a>

              <a
                href="#become-investor"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/20 px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-200"
              >
                <span>Become an Investor</span>
                <ArrowUpRight className="w-4 h-4 text-white/80" />
              </a>
            </div>

            <p className="relative text-[11px] text-purple-200/80">
              Subject to review and approval.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
