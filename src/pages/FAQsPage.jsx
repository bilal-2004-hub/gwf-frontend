import React, { useState, useMemo } from 'react';
import { Search, Plus, Minus } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_GROUPS } from '../data/faqsPageData';

/* ─── Single accordion item ─── */
function AccordionItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none"
      >
        <span className="text-sm font-semibold text-gray-900 leading-snug">
          {question}
        </span>
        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-purple-50 border border-purple-100 flex items-center justify-center">
          {open
            ? <Minus className="w-3.5 h-3.5 text-[#683feb]" />
            : <Plus  className="w-3.5 h-3.5 text-[#683feb]" />}
        </span>
      </button>

      {open && (
        <div className="px-5 pb-5">
          <div className="border-t border-gray-100 pt-4">
            <p className="text-sm text-gray-500 leading-relaxed">{answer}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Main page ─── */
export default function FAQsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  /* total question count */
  const totalQuestions = FAQ_GROUPS.reduce((sum, g) => sum + g.questions.length, 0);

  /* filter groups by active category + search */
  const filteredGroups = useMemo(() => {
    return FAQ_GROUPS
      .filter((group) =>
        activeCategory === 'all' || group.id === activeCategory
      )
      .map((group) => ({
        ...group,
        questions: group.questions.filter((q) => {
          if (!searchQuery.trim()) return true;
          const lq = searchQuery.toLowerCase();
          return (
            q.question.toLowerCase().includes(lq) ||
            q.answer.toLowerCase().includes(lq)
          );
        }),
      }))
      .filter((group) => group.questions.length > 0);
  }, [activeCategory, searchQuery]);

  const visibleCount = filteredGroups.reduce((s, g) => s + g.questions.length, 0);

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
              FAQS
            </div>

            {/* Headline */}
            <h1 className="relative text-4xl sm:text-5xl md:text-[3.4rem] font-extrabold tracking-tight max-w-3xl mx-auto leading-[1.15] mb-5">
              Answers,{' '}
              <span className="italic font-serif font-normal text-purple-200">plainly</span>{' '}
              put
            </h1>

            {/* Sub */}
            <p className="relative text-base sm:text-lg text-purple-100 max-w-xl mx-auto font-normal leading-relaxed mb-8">
              Search or browse by topic. If you cannot find what you need, our team is
              happy to help.
            </p>

            {/* Search bar */}
            <div className="relative max-w-sm mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search, for example 'refund' or 'profit'"
                  className="w-full bg-white text-gray-900 placeholder-gray-400 text-sm pl-10 pr-5 py-3.5 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-[#683feb]/30"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          2. CATEGORY FILTER TABS
      ══════════════════════════════════════ */}
      <div className="flex justify-center px-4 -mt-8 relative z-10 mb-10">
        <div className="flex flex-wrap justify-center gap-2">
          {FAQ_CATEGORIES.map((cat) => (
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
          3. FAQ ACCORDION SECTIONS
      ══════════════════════════════════════ */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">

          {/* Question count */}
          <p className="text-sm text-gray-400 font-medium mb-8">
            {searchQuery.trim()
              ? `${visibleCount} result${visibleCount !== 1 ? 's' : ''} for "${searchQuery}"`
              : `${totalQuestions} questions`}
          </p>

          {filteredGroups.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-400 text-sm">
                No questions match your search. Try different keywords or{' '}
                <button
                  className="text-[#683feb] font-semibold hover:underline"
                  onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                >
                  clear filters
                </button>.
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {filteredGroups.map((group) => (
                <div key={group.id}>
                  {/* Group heading */}
                  <h2 className="text-xl font-extrabold text-gray-900 mb-4">
                    {group.label}
                  </h2>
                  {/* Accordion items */}
                  <div className="space-y-3">
                    {group.questions.map((q) => (
                      <AccordionItem
                        key={q.id}
                        question={q.question}
                        answer={q.answer}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
