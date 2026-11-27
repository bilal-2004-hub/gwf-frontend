import React from 'react';
import { Store, Laptop, Factory, ArrowUpRight, AlertTriangle } from 'lucide-react';
import { INVESTOR_OPPORTUNITIES } from '../data/homepageData';

export default function InvestorOpportunities() {
  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'store':
        return <Store className="w-5 h-5 text-purple-300" />;
      case 'laptop':
        return <Laptop className="w-5 h-5 text-purple-300" />;
      case 'factory':
        return <Factory className="w-5 h-5 text-purple-300" />;
      default:
        return <Store className="w-5 h-5 text-purple-300" />;
    }
  };

  return (
    <section id="for-investors" className="py-20 md:py-28 bg-[#0c0d12] text-white border-t border-gray-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/10 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-purple-200 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
            <span>FOR INVESTORS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Opportunities reviewed <span className="italic font-serif text-[#a78bfa]">before</span> <br />
            they reach you
          </h2>
          <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
            Verified investors see anonymised summaries. Applicant identity and documents stay private.
          </p>
        </div>

        {/* 3 Opportunity Cards matching Screenshot 7 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {INVESTOR_OPPORTUNITIES.map((deal) => (
            <div
              key={deal.id}
              className="bg-[#14161f] rounded-3xl p-6 border border-gray-800 shadow-xl hover:border-purple-500/50 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header with category icon, location & status badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-9 h-9 rounded-xl bg-purple-900/40 border border-purple-500/30 flex items-center justify-center">
                      {getCategoryIcon(deal.icon)}
                    </div>
                    <div>
                      <div className="font-extrabold text-sm text-white">{deal.category}</div>
                      <div className="text-[11px] text-gray-400">📍 {deal.location}</div>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      deal.badgeType === 'complete'
                        ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/40'
                        : 'bg-purple-950/60 text-purple-300 border border-purple-800/40'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    <span>{deal.badge}</span>
                  </span>
                </div>

                {/* Amount */}
                <div className="mb-4">
                  <div className="text-[11px] text-gray-400 font-medium">Amount sought</div>
                  <div className="text-2xl font-black text-white tracking-tight">{deal.amount}</div>
                </div>

                {/* Proposed Use */}
                <div className="mb-3">
                  <div className="text-[11px] text-gray-400 font-medium">Proposed use of funds</div>
                  <div className="text-xs text-gray-200 mt-0.5">{deal.purpose}</div>
                </div>

                {/* Deal structure */}
                <div className="mb-4">
                  <div className="text-[11px] text-gray-400 font-medium">Deal structure</div>
                  <div className="text-xs text-gray-300 mt-0.5">{deal.dealStructure}</div>
                </div>

                {/* Note / Warning box */}
                <div className="bg-[#1b1e2a] rounded-xl p-3 text-[11px] text-gray-300 flex items-start space-x-2 border border-white/5 mb-5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{deal.note}</span>
                </div>
              </div>

              {/* Interest received progress */}
              <div>
                <div className="flex justify-between items-center text-[11px] text-gray-400 mb-1.5 font-medium">
                  <span>Interest received</span>
                  <span className="text-white font-bold">{deal.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#7c5cf7] rounded-full transition-all duration-500"
                    style={{ width: `${deal.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Button matching Screenshot 7 */}
        <div className="text-center">
          <a
            href="#login-investor"
            className="inline-flex items-center space-x-2 bg-[#683feb] hover:bg-[#592ed6] text-white px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-200 shadow-xl shadow-purple-600/30 group"
          >
            <span>Log in as an investor to view details</span>
            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </a>

          <div className="mt-4">
            <span className="text-[10px] font-bold tracking-wider text-gray-400 bg-white/5 px-3 py-1 rounded-full border border-white/5">
              SAMPLE CONTENT
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
