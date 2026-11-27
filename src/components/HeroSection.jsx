import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8">
      {/* Background Rounded Purple Container matching Screenshot 1 */}
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-[36px] md:rounded-[44px] bg-gradient-to-b from-[#683feb] via-[#653aeb] to-[#7c5cf7] text-white pt-14 pb-48 md:pb-52 px-6 sm:px-12 text-center overflow-hidden shadow-2xl shadow-indigo-500/20">
          
          {/* Subtle concentric background radial ripples */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
            <div className="w-[800px] h-[800px] rounded-full border border-white/30" />
            <div className="absolute w-[1100px] h-[1100px] rounded-full border border-white/20" />
            <div className="absolute w-[1400px] h-[1400px] rounded-full border border-white/10" />
          </div>

          {/* Top Pill Badge */}
          <div className="relative inline-flex items-center space-x-2 bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-[12px] sm:text-[13px] font-semibold text-white/95 mb-6 border border-white/15">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-200"></span>
            <span>BUSINESS FUNDING FOR PAKISTAN</span>
          </div>

          {/* Headline */}
          <h1 className="relative text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1] mb-6">
            Fund your business. <br />
            Share the <span className="italic font-serif font-normal text-purple-200">growth.</span>
          </h1>

          {/* Subtitle */}
          <p className="relative text-base sm:text-lg md:text-xl text-purple-100 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
            Apply for PKR 50,000 to PKR 10,000,000 from GWF or registered investors.
            Transparent fees, tracked progress, and profit shared only from verified net profit.
          </p>

          {/* CTA Buttons */}
          <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
            <a
              href="#who-it-is-for"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white text-[#111827] px-7 py-3.5 rounded-full font-bold text-[15px] hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl group"
            >
              <span>Apply for Funding</span>
              <div className="w-6 h-6 rounded-full bg-[#111827] text-white flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </a>

            <a
              href="#for-investors"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/20 px-7 py-3.5 rounded-full font-bold text-[15px] transition-all duration-200"
            >
              <span>Become an Investor</span>
              <ArrowUpRight className="w-4 h-4 text-white/80" />
            </a>
          </div>

          {/* Small disclaimer text */}
          <p className="relative text-[12px] text-purple-200/80 font-medium">
            Funding is subject to review and approval and is not guaranteed.
          </p>
        </div>

        {/* 3 Overlapping Preview Cards - Bottom Offset matching Screenshot 1 */}
        <div className="relative -mt-36 md:-mt-40 max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 z-10 items-end">
          
          {/* Card 1: Small Business Applicant Preview */}
          <div className="bg-white rounded-2xl p-4 shadow-2xl border border-gray-100 transition-transform duration-300 hover:-translate-y-1">
            <div className="relative rounded-xl overflow-hidden h-32 mb-3 bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1556742049-0a67e5572293?auto=format&fit=crop&w=600&q=80"
                alt="Small business owner"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="inline-block bg-purple-50 text-[#683feb] text-[11px] font-semibold px-2.5 py-1 rounded-full mb-2">
              Small Business · Lahore
            </div>
            <div className="text-[12px] text-gray-500 font-medium">Requested</div>
            <div className="text-xl font-extrabold text-gray-900 mb-2">PKR 500,000</div>
            <div className="inline-flex items-center space-x-1.5 bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md text-[11px] font-medium mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
              <span>Under initial review</span>
            </div>
            <div className="border-t border-gray-100 pt-2 flex items-center justify-between text-[11px] text-gray-500 font-medium">
              <span>Application progress</span>
              <span className="font-bold text-gray-800">Step 3 of 6</span>
            </div>
            {/* 6 Step Progress bar */}
            <div className="flex gap-1 mt-1.5">
              <div className="h-1 flex-1 rounded-full bg-[#683feb]"></div>
              <div className="h-1 flex-1 rounded-full bg-[#683feb]"></div>
              <div className="h-1 flex-1 rounded-full bg-[#683feb]"></div>
              <div className="h-1 flex-1 rounded-full bg-gray-200"></div>
              <div className="h-1 flex-1 rounded-full bg-gray-200"></div>
              <div className="h-1 flex-1 rounded-full bg-gray-200"></div>
            </div>
          </div>

          {/* Card 2: Center Dark Profit Share Example Card */}
          <div className="bg-[#14161f] text-white rounded-2xl p-5 shadow-2xl border border-gray-800 transition-transform duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-sm text-white">Profit share example</span>
              <span className="bg-white/10 text-gray-300 text-[10px] font-semibold px-2 py-0.5 rounded">
                EXAMPLE ONLY
              </span>
            </div>
            <div className="text-[12px] text-gray-400 mb-4">
              On PKR 200,000 verified net distributable profit
            </div>

            {/* Split Bar */}
            <div className="h-2 rounded-full w-full flex overflow-hidden mb-4">
              <div className="bg-[#683feb] w-[40%]"></div>
              <div className="bg-[#c4b5fd] w-[60%]"></div>
            </div>

            {/* Numbers box */}
            <div className="grid grid-cols-2 gap-3 bg-[#1e212b] p-3 rounded-xl mb-4 border border-white/5">
              <div>
                <div className="flex items-center space-x-1.5 text-[11px] text-gray-400 font-medium mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#683feb]"></span>
                  <span>GWF 40%</span>
                </div>
                <div className="text-base font-extrabold text-white">PKR 80,000</div>
              </div>
              <div className="border-l border-white/10 pl-3">
                <div className="flex items-center space-x-1.5 text-[11px] text-gray-400 font-medium mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#c4b5fd]"></span>
                  <span>Business 60%</span>
                </div>
                <div className="text-base font-extrabold text-white">PKR 120,000</div>
              </div>
            </div>

            <div className="text-[10px] text-gray-400 leading-tight">
              Company-funded deal. Never calculated on revenue or sales.
            </div>
          </div>

          {/* Card 3: Freelancer Applicant Card */}
          <div className="bg-white rounded-2xl p-4 shadow-2xl border border-gray-100 transition-transform duration-300 hover:-translate-y-1">
            <div className="relative rounded-xl overflow-hidden h-32 mb-3 bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"
                alt="Freelancer at computer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="inline-block bg-purple-50 text-[#683feb] text-[11px] font-semibold px-2.5 py-1 rounded-full mb-2">
              Freelancer · Karachi
            </div>
            <div className="text-[12px] text-gray-500 font-medium">Requested</div>
            <div className="text-xl font-extrabold text-gray-900 mb-2">PKR 150,000</div>
            <div className="inline-flex items-center space-x-1.5 bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md text-[11px] font-medium mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
              <span>Offer sent</span>
            </div>
            <div className="border-t border-gray-100 pt-2 flex items-center justify-between text-[11px] text-gray-500 font-medium">
              <span className="flex items-center space-x-1">
                <span>🏛️</span>
                <span>GWF capital</span>
              </span>
              <span>🕒 6 days left</span>
            </div>
          </div>
        </div>

        {/* Demo Data Tag */}
        <div className="flex justify-center mt-6">
          <span className="text-[10px] font-bold tracking-wider text-gray-400 bg-gray-200/70 px-2.5 py-0.5 rounded-full">
            DEMO DATA
          </span>
        </div>
      </div>
    </section>
  );
}
