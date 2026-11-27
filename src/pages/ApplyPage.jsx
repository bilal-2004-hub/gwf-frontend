import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Rocket, Laptop, Store, Lightbulb, AlertCircle, Check } from 'lucide-react';
import {
  ELIGIBILITY_CRITERIA,
  APPLICANT_CATEGORY_CARDS,
  DOCUMENT_CHECKLIST_TABLE,
  FEE_BULLETS,
} from '../data/applyPageData';

export default function ApplyPage() {
  const [activeBandTab, setActiveBandTab] = useState('Up to 1M');
  const [requestedAmount, setRequestedAmount] = useState(500000);

  // Fee Calculation
  const feeRate = 10;
  const feeAmount = Math.round((requestedAmount * feeRate) / 100);
  const totalPayable = feeAmount;

  const handleSliderChange = (e) => {
    setRequestedAmount(Number(e.target.value));
  };

  const handleInputChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    const num = Number(raw);
    if (!isNaN(num)) {
      setRequestedAmount(num);
    }
  };

  const formatPKR = (val) => {
    return `PKR ${val.toLocaleString('en-US')}`;
  };

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'rocket': return <Rocket className="w-5 h-5 text-[#683feb]" />;
      case 'laptop': return <Laptop className="w-5 h-5 text-[#683feb]" />;
      case 'store': return <Store className="w-5 h-5 text-[#683feb]" />;
      case 'lightbulb': return <Lightbulb className="w-5 h-5 text-[#683feb]" />;
      default: return <Rocket className="w-5 h-5 text-[#683feb]" />;
    }
  };

  const renderBadge = (status) => {
    if (status === 'Required') {
      return (
        <span className="inline-flex items-center space-x-1 bg-purple-50 text-[#683feb] px-2.5 py-1 rounded-full text-[11px] font-bold">
          <Check className="w-3 h-3" />
          <span>Required</span>
        </span>
      );
    }
    if (status === 'If available') {
      return (
        <span className="inline-flex items-center space-x-1 bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full text-[11px] font-medium">
          <span className="w-2.5 h-2.5 rounded-full border border-gray-400"></span>
          <span>If available</span>
        </span>
      );
    }
    return (
      <span className="text-gray-400 text-xs font-normal">
        — Not needed
      </span>
    );
  };

  return (
    <div className="bg-[#f8f9fc] min-h-screen">
      
      {/* 1. Hero Section (Screenshot 1) */}
      <section className="pt-8 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[36px] md:rounded-[44px] bg-gradient-to-b from-[#683feb] via-[#653aeb] to-[#7c5cf7] text-white pt-14 pb-20 px-6 sm:px-12 text-center overflow-hidden shadow-2xl shadow-indigo-500/20">
            
            {/* Concentric ripples */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-[800px] h-[800px] rounded-full border border-white/30" />
              <div className="absolute w-[1100px] h-[1100px] rounded-full border border-white/20" />
            </div>

            {/* Pill Tag */}
            <div className="relative inline-flex items-center space-x-2 bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-white/95 mb-6 border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-200"></span>
              <span>APPLY FOR FUNDING</span>
            </div>

            {/* Title */}
            <h1 className="relative text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1] mb-6">
              Request PKR 50,000 to 10 <br />
              <span className="italic font-serif font-normal text-purple-200">million</span>
            </h1>

            {/* Subtitle */}
            <p className="relative text-base sm:text-lg text-purple-100 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
              Check eligibility, see the documents for your category, understand the fee, then start your application.
            </p>

            {/* CTA Buttons */}
            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#categories-section"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white text-[#111827] px-7 py-3.5 rounded-full font-bold text-sm hover:bg-gray-50 transition-all duration-200 shadow-lg group"
              >
                <span>Start application</span>
                <div className="w-5 h-5 rounded-full bg-[#111827] text-white flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </a>

              <a
                href="#document-checklist"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/20 px-7 py-3.5 rounded-full font-bold text-sm transition-all duration-200"
              >
                <span>See documents</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Who Can Apply & Eligibility (Screenshot 1) */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-white border border-gray-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-gray-700 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#683feb]"></span>
              <span>ELIGIBILITY</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
              Who can apply
            </h2>
            <p className="text-sm sm:text-base text-gray-500">
              You can apply if you meet all of the following.
            </p>
          </div>

          {/* Right Column (7 cols): Eligibility Card with Checkmarks */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-8 border border-gray-100 shadow-sm space-y-4">
            {ELIGIBILITY_CRITERIA.map((criterion, idx) => (
              <div key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                <CheckCircle2 className="w-5 h-5 text-[#683feb] flex-shrink-0 mt-0.5" />
                <span>{criterion}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Choose Your Applicant Category (Screenshot 1) */}
      <section id="categories-section" className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 bg-white border border-gray-200/80 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-gray-700 shadow-sm mb-4">
              <span className="w-2 h-2 rounded-full bg-[#683feb]"></span>
              <span>CATEGORIES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
              Choose your applicant category
            </h2>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {APPLICANT_CATEGORY_CARDS.map((cat) => (
              <div
                key={cat.id}
                className="bg-[#fcfdff] rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center mb-5">
                    {getCategoryIcon(cat.icon)}
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900 mb-2">{cat.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-6">{cat.description}</p>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">TYPICAL BAND</div>
                  <div className="text-xs font-black text-gray-900 mt-0.5 mb-3">{cat.typicalBand}</div>
                  <a href="#document-checklist" className="text-xs font-bold text-[#683feb] hover:underline">
                    Learn more
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <span className="text-[10px] font-bold tracking-wider text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
              SAMPLE BANDS, SET BY ADMIN
            </span>
          </div>

        </div>
      </section>

      {/* 4. Document Checklist Matrix (Screenshot 2) */}
      <section id="document-checklist" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#f8f9fc]">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center space-x-2 bg-white border border-gray-200/80 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-gray-700 shadow-sm mb-4">
              <span className="w-2 h-2 rounded-full bg-[#683feb]"></span>
              <span>DOCUMENTS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight mb-3">
              Document checklist
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Requirements change with your applicant type and the amount you request.
            </p>
          </div>

          {/* Amount Filter Pills (Up to 1M, 1M to 5M, Above 5M) */}
          <div className="flex justify-center mb-10">
            <div className="bg-white p-1 rounded-full border border-gray-200 shadow-sm flex items-center space-x-1">
              {['Up to 1M', '1M to 5M', 'Above 5M'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveBandTab(tab)}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    activeBandTab === tab
                      ? 'bg-[#111827] text-white shadow'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Checklist Table */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/70 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    <th className="py-4 px-6 font-bold">DOCUMENT</th>
                    <th className="py-4 px-4 font-bold text-center">STARTUP</th>
                    <th className="py-4 px-4 font-bold text-center">FREELANCER</th>
                    <th className="py-4 px-4 font-bold text-center">SMALL BUSINESS</th>
                    <th className="py-4 px-4 font-bold text-center">ENTREPRENEUR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                  {DOCUMENT_CHECKLIST_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-purple-50/30 transition-colors">
                      <td className="py-3.5 px-6 font-semibold text-gray-800">
                        {row.document}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {renderBadge(row.startup)}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {renderBadge(row.freelancer)}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {renderBadge(row.smallBusiness)}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {renderBadge(row.entrepreneur)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>

      {/* 5. How The Application Fee Works (Screenshot 2) */}
      <section className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column (5 cols): Fee Bullets */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white border border-gray-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-gray-700 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#683feb]"></span>
              <span>FEES</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight">
              How the application <br />
              fee works
            </h2>

            <div className="space-y-4 pt-2">
              {FEE_BULLETS.map((bullet, idx) => (
                <div key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-[#683feb] flex-shrink-0 mt-0.5" />
                  <span>
                    {idx === 3 ? (
                      <>
                        <strong className="font-bold text-gray-900">The fee is non-refundable</strong>, including if your application is declined or withdrawn.
                      </>
                    ) : (
                      bullet
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a href="#fee-policy" className="text-xs font-bold text-[#683feb] underline hover:text-[#592ed6]">
                Read the Fee & Refund Policy
              </a>
            </div>
          </div>

          {/* Right Column (7 cols): Interactive Fee Calculator Card matching Screenshot 2 */}
          <div className="lg:col-span-7 bg-[#fcfdff] rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-md space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Requested amount
              </label>
              <div className="relative flex items-center border-2 border-gray-200 rounded-2xl px-4 py-3 bg-white focus-within:border-[#683feb] transition-all">
                <span className="text-sm font-bold text-gray-400 mr-2">PKR</span>
                <input
                  type="text"
                  value={requestedAmount.toLocaleString('en-US')}
                  onChange={handleInputChange}
                  className="w-full text-2xl font-extrabold text-gray-900 bg-transparent focus:outline-none"
                />
              </div>
              <div className="flex justify-between items-center text-[11px] text-gray-400 mt-2 font-medium">
                <span>PKR 50,000 to PKR 10,000,000</span>
              </div>
            </div>

            {/* Slider */}
            <div>
              <input
                type="range"
                min="50000"
                max="10000000"
                step="50000"
                value={requestedAmount}
                onChange={handleSliderChange}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#683feb]"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-semibold">
                <span>50K</span>
                <span>10M</span>
              </div>
            </div>

            {/* Fee Breakdown */}
            <div className="bg-gray-50/80 rounded-2xl p-5 border border-gray-100 space-y-3">
              <div className="flex justify-between items-center text-xs sm:text-sm">
                <div>
                  <div className="font-semibold text-gray-800">Fee rate</div>
                  <div className="text-[10px] text-gray-400">Up to 10%, set by category</div>
                </div>
                <div className="font-bold text-gray-900">{feeRate}%</div>
              </div>

              <div className="flex justify-between items-center text-xs sm:text-sm">
                <div className="text-gray-600">Fee amount</div>
                <div className="font-extrabold text-gray-900">{formatPKR(feeAmount)}</div>
              </div>

              <div className="flex justify-between items-center text-xs sm:text-sm">
                <div className="text-gray-600">Taxes or charges</div>
                <div className="text-xs text-gray-500 font-medium">As applicable</div>
              </div>

              <div className="border-t border-gray-200 pt-3 flex justify-between items-baseline">
                <div>
                  <div className="font-extrabold text-base text-gray-900">Total payable</div>
                  <div className="text-[10px] text-gray-400">plus taxes or charges as applicable</div>
                </div>
                <div className="text-2xl font-black text-gray-900">
                  {formatPKR(totalPayable)}
                </div>
              </div>
            </div>

            {/* Non-refundable Warning Callout */}
            <div className="bg-amber-50 border border-amber-200/60 rounded-2xl p-4 flex items-start space-x-3 text-xs text-amber-800">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold">The application fee is non-refundable.</strong> It is not returned if your application is declined or you withdraw it. Payment errors or duplicate charges are corrected.
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Ready to start your application CTA (Screenshot 3) */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[36px] md:rounded-[44px] bg-gradient-to-b from-[#683feb] via-[#653aeb] to-[#7c5cf7] text-white py-16 sm:py-20 px-6 sm:px-12 text-center overflow-hidden shadow-2xl shadow-indigo-500/20">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-[600px] h-[600px] rounded-full border border-white/30" />
              <div className="absolute w-[900px] h-[900px] rounded-full border border-white/20" />
            </div>

            <h2 className="relative text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto mb-4">
              Ready to start your application?
            </h2>

            <p className="relative text-sm sm:text-base md:text-lg text-purple-100 max-w-xl mx-auto mb-8 font-normal">
              Register as an applicant, verify your email and mobile, and your application wizard opens.
            </p>

            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a
                href="#register"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white text-[#111827] px-8 py-3.5 rounded-full font-bold text-sm hover:bg-gray-50 transition-all duration-200 shadow-lg group"
              >
                <span>Apply for Funding</span>
                <div className="w-5 h-5 rounded-full bg-[#111827] text-white flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </a>

              <a
                href="#for-investors"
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
