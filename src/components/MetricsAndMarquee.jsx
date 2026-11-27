import React from 'react';
import { Wallet, LayoutGrid, GitFork, ListOrdered } from 'lucide-react';
import { METRICS_DATA, CATEGORY_TAGS } from '../data/homepageData';

export default function MetricsAndMarquee() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'wallet':
        return <Wallet className="w-5 h-5 text-[#683feb]" />;
      case 'grid':
        return <LayoutGrid className="w-5 h-5 text-[#683feb]" />;
      case 'split':
        return <GitFork className="w-5 h-5 text-[#683feb]" />;
      case 'flow':
        return <ListOrdered className="w-5 h-5 text-[#683feb]" />;
      default:
        return <Wallet className="w-5 h-5 text-[#683feb]" />;
    }
  };

  return (
    <section className="pt-8 pb-12">
      {/* 4 Stat Cards */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {METRICS_DATA.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center mb-4">
                {getIcon(item.icon)}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-500 mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Double Row Continuous Marquee Badges matching Screenshot 2 */}
      <div className="w-full overflow-hidden space-y-3 py-2 opacity-95">
        {/* Row 1 */}
        <div className="flex space-x-3 animate-marquee whitespace-nowrap">
          {[...CATEGORY_TAGS, ...CATEGORY_TAGS, ...CATEGORY_TAGS].map((tag, i) => (
            <div
              key={`row1-${i}`}
              className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-gray-200 text-xs sm:text-sm font-medium text-gray-700 shadow-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]" />
              <span>{tag}</span>
            </div>
          ))}
        </div>

        {/* Row 2 (offset) */}
        <div className="flex space-x-3 animate-marquee-reverse whitespace-nowrap">
          {[...CATEGORY_TAGS.slice().reverse(), ...CATEGORY_TAGS, ...CATEGORY_TAGS].map((tag, i) => (
            <div
              key={`row2-${i}`}
              className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-gray-200 text-xs sm:text-sm font-medium text-gray-700 shadow-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]" />
              <span>{tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
