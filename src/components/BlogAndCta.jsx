import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARTICLES_DATA } from '../data/homepageData';

export default function BlogAndCta() {
  return (
    <section id="latest" className="py-20 md:py-28 bg-[#f8f9fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Title and "View more" button matching Screenshot 10 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-14">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            Latest from GWF
          </h2>

          <a
            href="#all-articles"
            className="inline-flex items-center space-x-2 bg-[#111827] hover:bg-black text-white px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all self-start sm:self-auto group"
          >
            <span>View more</span>
            <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
              <ArrowUpRight className="w-2.5 h-2.5" />
            </div>
          </a>
        </div>

        {/* 3 Editorial Articles Stack matching Screenshot 10 */}
        <div className="space-y-8 divide-y divide-gray-200/80 mb-24">
          {ARTICLES_DATA.map((article) => (
            <div
              key={article.id}
              className="pt-8 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-6 items-center group cursor-pointer"
            >
              {/* Number prefix (1 col) */}
              <div className="md:col-span-1 text-xs font-bold text-gray-400">
                {article.id}
              </div>

              {/* Text content (7 cols) */}
              <div className="md:col-span-7 space-y-2">
                <span className="text-[11px] font-bold text-[#683feb] uppercase tracking-wider">
                  {article.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] group-hover:text-[#683feb] transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-xl">
                  {article.desc}
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center space-x-1 text-xs font-bold text-gray-900 group-hover:text-[#683feb] transition-colors">
                    <span>Read more</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </div>

              {/* Thumbnail image (4 cols) */}
              <div className="md:col-span-4 rounded-2xl overflow-hidden h-44 bg-gray-100 shadow-sm">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Big Purple Call to Action Card matching Screenshot 10 */}
        <div className="relative rounded-[36px] md:rounded-[44px] bg-gradient-to-b from-[#683feb] via-[#653aeb] to-[#7c5cf7] text-white py-16 sm:py-20 px-6 sm:px-12 text-center overflow-hidden shadow-2xl shadow-indigo-500/20">
          
          {/* Subtle concentric rings */}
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
              href="#who-it-is-for"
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
  );
}
