import React from 'react';
import { ShieldCheck, FileCheck, Users, Clock, CheckCircle } from 'lucide-react';

export default function FeaturesClarity() {
  return (
    <section className="py-16 md:py-24 bg-[#f8f9fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading matching Screenshot 3 */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-purple-50 text-[#683feb] px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]"></span>
            <span>WHY GWF</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            Funding that is clear from the <br />
            <span className="italic font-serif text-[#683feb]">first step</span>
          </h2>
        </div>

        {/* Grid layout matching Screenshot 3 */}
        {/* Row 1: 2 large feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          
          {/* Card 1: Two funding sources */}
          <div className="bg-white rounded-3xl p-5 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            {/* Visual element */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50/50 rounded-2xl min-h-[11rem] sm:h-44 flex items-center justify-center p-4 sm:p-6 mb-6 relative overflow-hidden">
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 sm:gap-0 sm:space-x-3">
                <div className="bg-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-md border border-gray-100 flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-lg bg-[#683feb] text-white flex items-center justify-center text-xs">🏛️</span>
                  <span className="text-xs font-bold text-gray-800 whitespace-nowrap">GWF capital</span>
                </div>
                <div className="hidden sm:block w-6 h-0.5 bg-purple-200"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#683feb]"></div>
                <div className="hidden sm:block w-6 h-0.5 bg-purple-200"></div>
                <div className="bg-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-md border border-gray-100 flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-lg bg-gray-900 text-white flex items-center justify-center text-xs">👥</span>
                  <span className="text-xs font-bold text-gray-800 whitespace-nowrap">Investor capital</span>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-[#111827] mb-2">Two funding sources</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Each deal is funded by GWF capital or by verified investors, and the source is shown in your offer.
            </p>
          </div>

          {/* Card 2: Transparent fees */}
          <div className="bg-white rounded-3xl p-5 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            {/* Visual element: Mini fee receipt */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50/50 rounded-2xl h-44 flex items-center justify-center p-4 sm:p-6 mb-6">
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-3.5 w-full max-w-[240px] text-xs">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-gray-800">Application fee</span>
                  <span className="bg-amber-100 text-amber-700 text-[9px] font-bold px-1.5 py-0.5 rounded">Non-refundable</span>
                </div>
                <div className="flex justify-between text-gray-500 text-[11px] mt-1">
                  <span>Requested</span>
                  <span>500,000</span>
                </div>
                <div className="flex justify-between text-gray-500 text-[11px]">
                  <span>Rate</span>
                  <span>10%</span>
                </div>
                <div className="flex justify-between text-gray-500 text-[11px]">
                  <span>Taxes</span>
                  <span>As applicable</span>
                </div>
                <div className="border-t border-gray-100 mt-2 pt-1.5 flex justify-between font-extrabold text-gray-900">
                  <span>Total</span>
                  <span>PKR 50,000</span>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-[#111827] mb-2">Transparent fees</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Rate, amount, taxes and total payable are shown before you pay, with a plain non-refundable notice.
            </p>
          </div>
        </div>

        {/* Row 2: 3 feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          
          {/* Card 3: Profit on verified net profit */}
          <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-purple-50/50 rounded-2xl h-36 flex items-end justify-center p-5 mb-5 space-x-3">
              <div className="w-8 bg-[#c4b5fd] rounded-t-lg h-24 flex flex-col justify-end p-1 text-[9px] text-center text-purple-900 font-semibold">
                Rev
              </div>
              <div className="w-8 bg-[#a78bfa] rounded-t-lg h-16 flex flex-col justify-end p-1 text-[9px] text-center text-white font-semibold">
                Net
              </div>
              <div className="w-8 bg-[#8b5cf6] rounded-t-lg h-12 flex flex-col justify-end p-1 text-[9px] text-center text-white font-semibold">
                Res
              </div>
              <div className="w-8 bg-[#683feb] rounded-t-lg h-8 flex flex-col justify-end p-1 text-[8px] text-center text-white font-bold">
                Dist
              </div>
            </div>
            <h3 className="text-lg font-bold text-[#111827] mb-2">Profit on verified net profit</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Shares come from what is left after expenses, taxes, reserves and prior losses. Never from sales.
            </p>
          </div>

          {/* Card 4: Secure KYC, private documents */}
          <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-purple-50/50 rounded-2xl h-36 flex items-center justify-center p-5 mb-5 relative">
              <div className="relative">
                <div className="w-14 h-16 bg-white rounded-lg shadow-sm border border-gray-200 rotate-[-8deg] absolute -left-4 top-0" />
                <div className="w-14 h-16 bg-white rounded-lg shadow-sm border border-gray-200 rotate-[8deg] absolute left-4 top-0" />
                <div className="w-16 h-18 bg-[#683feb] text-white rounded-xl shadow-lg relative z-10 flex flex-col items-center justify-center p-3">
                  <ShieldCheck className="w-7 h-7" />
                  <span className="text-[9px] mt-0.5 font-bold">Encrypted</span>
                </div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-[#111827] mb-2">Secure KYC, private documents</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Encrypted storage and role-based access. Investors never see your identity documents.
            </p>
          </div>

          {/* Card 5: Tracked workflow */}
          <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-purple-50/50 rounded-2xl h-36 flex items-center justify-center p-4 mb-5">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 w-48 text-[10px] space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center space-x-1 text-purple-700 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                    <span>Submitted</span>
                  </span>
                  <span className="text-gray-400">16 Nov</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center space-x-1 text-purple-700 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                    <span>Fee Paid</span>
                  </span>
                  <span className="text-gray-400">16 Nov</span>
                </div>
                <div className="flex items-center justify-between bg-blue-50 px-1.5 py-0.5 rounded text-blue-700 font-bold">
                  <span className="flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                    <span>Under Initial Review</span>
                  </span>
                  <span>Now</span>
                </div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-[#111827] mb-2">Tracked workflow</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Every status change is recorded with who, when and why, so you always know what comes next.
            </p>
          </div>
        </div>

        {/* Row 3: Wide card with human review team */}
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-xl font-bold text-[#111827] mb-2">Human review team</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Real analysts review each application and due-diligence checklist before any decision.
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-4 sm:px-8 flex flex-col items-center justify-center">
              <div className="flex -space-x-2 overflow-hidden mb-2">
                <div className="w-10 h-10 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center text-xs border-2 border-white shadow">SM</div>
                <div className="w-10 h-10 rounded-full bg-gray-900 text-white font-bold flex items-center justify-center text-xs border-2 border-white shadow">OF</div>
                <div className="w-10 h-10 rounded-full bg-[#683feb] text-white font-bold flex items-center justify-center text-xs border-2 border-white shadow">ZR</div>
                <div className="w-10 h-10 rounded-full bg-black text-white font-bold flex items-center justify-center text-xs border-2 border-white shadow">KA</div>
              </div>
              <span className="bg-white text-gray-700 font-bold text-[11px] px-3 py-1 rounded-full shadow-sm border border-gray-100">
                Reviewed by 2 analysts
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
