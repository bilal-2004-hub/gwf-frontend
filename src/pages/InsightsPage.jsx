import React, { useState, useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { INSIGHTS_CATEGORIES, INSIGHTS_ARTICLES } from '../data/insightsPageData';

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return INSIGHTS_ARTICLES;
    return INSIGHTS_ARTICLES.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-[#f8f9fc] min-h-screen">

      {/* ══════════════════════════════════════
          1. HERO
      ══════════════════════════════════════ */}
      <section className="pt-8 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[36px] md:rounded-[44px] bg-gradient-to-b from-[#683feb] via-[#653aeb] to-[#7c5cf7] text-white pt-16 pb-20 px-6 sm:px-12 text-center overflow-hidden">

            {/* Concentric rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[500px] h-[500px] rounded-full border border-white/10" />
              <div className="absolute w-[700px] h-[700px] rounded-full border border-white/10" />
              <div className="absolute w-[900px] h-[900px] rounded-full border border-white/[0.07]" />
            </div>

            {/* Pill badge */}
            <div className="relative inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-white/95 mb-6 border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-200" />
              INSIGHTS
            </div>

            {/* Headline */}
            <h1 className="relative text-4xl sm:text-5xl md:text-[3.4rem] font-extrabold tracking-tight max-w-3xl mx-auto leading-[1.15] mb-5">
              Guides and{' '}
              <span className="italic font-serif font-normal text-purple-200">updates</span>{' '}
              from GWF
            </h1>

            {/* Subtitle */}
            <p className="relative text-base sm:text-lg text-purple-100 max-w-xl mx-auto font-normal leading-relaxed">
              Practical reading on applications, fees, profit sharing and investing responsibly.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          2. CATEGORY FILTER TABS
      ══════════════════════════════════════ */}
      <div className="flex justify-center px-4 -mt-8 relative z-10 mb-12">
        <div className="flex flex-wrap justify-center gap-2">
          {INSIGHTS_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#683feb] text-white border-[#683feb] shadow-md shadow-purple-400/20'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-[#683feb] hover:text-[#683feb]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════
          3. ARTICLE CARDS GRID
      ══════════════════════════════════════ */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-400 text-sm">
                No articles in this category yet.{' '}
                <button
                  className="text-[#683feb] font-semibold hover:underline"
                  onClick={() => setActiveCategory('all')}
                >
                  Show all
                </button>
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-md transition-shadow"
                >
                  {/* Image */}
                  <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    {/* Category tag + date */}
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-bold text-[#683feb]">
                        {article.categoryLabel}
                      </span>
                      <span className="text-xs text-gray-400">{article.date}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-extrabold text-gray-900 leading-snug mb-2 line-clamp-2">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-4">
                      {article.excerpt}
                    </p>

                    {/* Read more */}
                    <button className="inline-flex items-center gap-1.5 text-sm font-bold text-[#683feb] hover:underline">
                      Read more
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
