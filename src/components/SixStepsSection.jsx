import React, { useState } from 'react';
import { ArrowRight, Check, FileText, Lock, ShieldCheck, PenTool, CheckCircle2 } from 'lucide-react';
import { STEPS_APPLICANTS, STEPS_INVESTORS } from '../data/homepageData';

export default function SixStepsSection() {
  const [activeTab, setActiveTab] = useState('applicants');

  const steps = activeTab === 'applicants' ? STEPS_APPLICANTS : STEPS_INVESTORS;

  const renderCardGraphic = (cardType, stepIndex) => {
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
                <Check className="w-3 h-3 text-[#683feb]" />
                <span>CNIC</span>
              </span>
              <span className="text-[9px] text-gray-400 font-medium">Uploaded</span>
            </div>
            <div className="flex items-center justify-between bg-purple-50/60 p-1 rounded">
              <span className="flex items-center space-x-1 font-semibold text-gray-700">
                <Check className="w-3 h-3 text-[#683feb]" />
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
              <Check className="w-3 h-3 text-purple-600" />
              <span>KYC verified</span>
            </div>
            <div className="flex items-center space-x-1.5 text-gray-700 font-medium">
              <Check className="w-3 h-3 text-purple-600" />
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
              <PenTool className="w-3 h-3" />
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
    <section id="how-it-works" className="py-16 md:py-24 bg-[#f8f9fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 bg-purple-50 text-[#683feb] px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]"></span>
            <span>HOW IT WORKS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            Six clear steps from application <br />
            to <span className="italic font-serif text-[#683feb]">funding</span>
          </h2>
        </div>

        {/* Tab Toggle: For applicants / For investors */}
        <div className="flex justify-center mb-14">
          <div className="bg-white p-1 rounded-full border border-gray-200 shadow-sm flex items-center">
            <button
              onClick={() => setActiveTab('applicants')}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'applicants'
                  ? 'bg-[#111827] text-white shadow'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              For applicants
            </button>
            <button
              onClick={() => setActiveTab('investors')}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'investors'
                  ? 'bg-[#111827] text-white shadow'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              For investors
            </button>
          </div>
        </div>

        {/* 6 Step Cards Grid matching Screenshot 4 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {steps.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Card visual mockup container */}
              <div className="bg-gradient-to-b from-gray-50 to-purple-50/30 rounded-2xl h-44 flex items-center justify-center p-4 mb-6 border border-gray-50">
                {renderCardGraphic(item.cardType, index)}
              </div>

              {/* Step info */}
              <div>
                <div className="text-[11px] font-bold tracking-wider text-[#683feb] uppercase mb-1.5">
                  {item.step}
                </div>
                <h3 className="text-lg font-extrabold text-[#111827] mb-2 group-hover:text-[#683feb] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
