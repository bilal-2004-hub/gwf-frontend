import React, { useState } from 'react';
import { TrendingUp, Receipt, Landmark, Calculator, FileX, CheckCircle2, PieChart } from 'lucide-react';
import { PROFIT_SHARE_STEPS } from '../data/homepageData';

export default function ProfitSharingSection() {
  const [activeStep, setActiveStep] = useState('sharedbase');
  const [distributableAmount, setDistributableAmount] = useState(200000);

  const gwfShare = Math.round(distributableAmount * 0.4);
  const businessShare = Math.round(distributableAmount * 0.6);

  const getStepIcon = (id) => {
    switch (id) {
      case 'revenue': return <TrendingUp className="w-4 h-4" />;
      case 'expenses': return <Receipt className="w-4 h-4" />;
      case 'taxes': return <Landmark className="w-4 h-4" />;
      case 'netprofit': return <Calculator className="w-4 h-4" />;
      case 'reserves': return <FileX className="w-4 h-4" />;
      case 'sharedbase': return <CheckCircle2 className="w-4 h-4" />;
      case 'shares': return <PieChart className="w-4 h-4" />;
      default: return <CheckCircle2 className="w-4 h-4" />;
    }
  };

  return (
    <section id="profit-sharing" className="py-20 md:py-28 bg-[#0c0d12] text-white overflow-hidden relative">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#683feb]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/10 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-purple-200 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
            <span>PROFIT SHARING</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Profit is shared on what is <br />
            <span className="italic font-serif text-[#a78bfa]">actually left</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
            Every profit share is calculated on verified net distributable profit. Never on revenue or sales.
          </p>
        </div>

        {/* Linear Step Pipeline matching Screenshot 6 */}
        <div className="mb-14 overflow-x-auto pb-4 scrollbar-none">
          <div className="flex items-center justify-between min-w-[760px] max-w-5xl mx-auto relative px-4">
            
            {/* Connecting line */}
            <div className="absolute top-1/2 left-8 right-8 h-0.5 bg-gray-800 -translate-y-1/2 z-0" />

            {PROFIT_SHARE_STEPS.map((step) => {
              const isSelected = activeStep === step.id;
              return (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`relative z-10 flex flex-col items-center cursor-pointer transition-transform duration-200 hover:scale-105 ${
                    isSelected ? 'scale-105' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  <div
                    className={`w-28 sm:w-32 p-3 rounded-2xl flex flex-col items-center text-center transition-all ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#7c5cf7] to-[#683feb] text-white shadow-xl shadow-purple-600/40 ring-2 ring-purple-400'
                        : 'bg-[#181a22] text-gray-400 border border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    <div className="mb-1.5 opacity-90">{getStepIcon(step.id)}</div>
                    <span className="text-[9px] font-bold tracking-wider uppercase opacity-75 mb-0.5">
                      {step.tag}
                    </span>
                    <span className="text-xs font-bold leading-tight line-clamp-2">
                      {step.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Verified Net Distributable Profit Split Box matching Screenshot 6 */}
        <div className="max-w-3xl mx-auto bg-[#13151c] rounded-3xl p-6 sm:p-8 border border-gray-800 shadow-2xl relative">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold text-gray-300">
              Verified net distributable profit: <span className="text-white font-extrabold text-base">PKR {distributableAmount.toLocaleString()}</span>
            </div>
            <span className="bg-white/10 text-gray-300 text-[10px] font-bold px-2.5 py-1 rounded">
              EXAMPLE ONLY
            </span>
          </div>

          {/* Interactive Split Bar */}
          <div className="h-3 w-full rounded-full overflow-hidden flex mb-6 bg-gray-800 shadow-inner">
            <div className="h-full bg-[#683feb] w-[40%] transition-all duration-300"></div>
            <div className="h-full bg-[#c4b5fd] w-[60%] transition-all duration-300"></div>
          </div>

          {/* 2 Partition Cards */}
          <div className="grid grid-cols-2 gap-4 bg-[#1a1d27] p-5 rounded-2xl border border-white/5 mb-6">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-xs text-gray-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-[#683feb]"></span>
                <span>GWF 40%</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-white">
                PKR {gwfShare.toLocaleString()}
              </div>
            </div>

            <div className="space-y-1 border-l border-white/10 pl-5">
              <div className="flex items-center space-x-2 text-xs text-gray-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-[#c4b5fd]"></span>
                <span>Business 60%</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-white">
                PKR {businessShare.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Legal/Contract Note */}
          <p className="text-[11px] sm:text-xs text-gray-400 leading-relaxed text-center sm:text-left">
            If net distributable profit is zero or negative, no profit share is calculated for that period unless the signed agreement says otherwise. Company-funded deals start from a proposed 40/60 split; investor-funded splits are set per deal.
          </p>
        </div>

      </div>
    </section>
  );
}
