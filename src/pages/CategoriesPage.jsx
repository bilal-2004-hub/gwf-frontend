import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle2,
  Rocket,
  Laptop,
  Store,
  Lightbulb,
  FileText,
} from 'lucide-react';
import {
  CATEGORIES_NAV_TABS,
  CATEGORIES_DETAILED_DATA,
} from '../data/categoriesPageData';

/* ─── Helper: resolve icon name → JSX ─── */
function CategoryIcon({ name }) {
  const cls = 'w-5 h-5 text-white';
  switch (name) {
    case 'rocket':    return <Rocket    className={cls} />;
    case 'laptop':    return <Laptop    className={cls} />;
    case 'store':     return <Store     className={cls} />;
    case 'lightbulb': return <Lightbulb className={cls} />;
    default:          return <Rocket    className={cls} />;
  }
}

export default function CategoriesPage() {
  const [activeTab, setActiveTab] = useState('Startup');

  const scrollToSection = (tab) => {
    setActiveTab(tab);
    const id = tab.toLowerCase().replace(/\s+/g, '-');
    const el = document.getElementById(id);
    if (el) {
      // offset for sticky header (~72 px)
      const y = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#f8f9fc] min-h-screen">

      {/* ══════════════════════════════════
          HERO SECTION
      ══════════════════════════════════ */}
      <section className="pt-8 pb-0 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          {/* Purple gradient hero card */}
          <div className="relative rounded-[36px] md:rounded-[44px] bg-gradient-to-b from-[#683feb] via-[#653aeb] to-[#7c5cf7] text-white pt-16 pb-24 px-6 sm:px-12 text-center overflow-hidden">
            {/* Concentric circle rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[500px] h-[500px] rounded-full border border-white/10" />
              <div className="absolute w-[700px] h-[700px] rounded-full border border-white/10" />
              <div className="absolute w-[900px] h-[900px] rounded-full border border-white/[0.07]" />
            </div>

            {/* Pill badge */}
            <div className="relative inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-white/95 mb-6 border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-200" />
              <span>FUNDING CATEGORIES</span>
            </div>

            {/* Headline */}
            <h1 className="relative text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto leading-[1.15] mb-5">
              Four categories, one{' '}
              <span className="italic font-serif font-normal text-purple-200">fair</span>
              <br />process
            </h1>

            {/* Subtitle */}
            <p className="relative text-base sm:text-lg text-purple-100 max-w-xl mx-auto font-normal leading-relaxed">
              Each category has a typical funding band, common uses and its own document
              checklist. Bands are samples set by the admin team.
            </p>
          </div>

          {/* ── Floating nav pill (overlaps hero bottom) ── */}
          <div className="flex justify-center -mt-6 relative z-20">
            <div className="bg-white px-3 py-2 rounded-full border border-gray-100 shadow-xl flex items-center flex-wrap justify-center gap-1">
              {CATEGORIES_NAV_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => scrollToSection(tab)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    activeTab === tab
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          CATEGORY DETAIL SECTIONS
      ══════════════════════════════════ */}
      <section className="pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-28">
          {CATEGORIES_DETAILED_DATA.map((item) => {
            const imageLeft = item.imagePosition === 'left';

            /* ── Image card ── */
            const ImageCard = (
              <div className="w-full">
                <div
                  className="rounded-[28px] overflow-hidden shadow-lg bg-gray-200"
                  style={{ aspectRatio: '4/3' }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            );

            /* ── Text + specs block ── */
            const TextBlock = (
              <div className="flex flex-col gap-5 w-full">
                {/* Icon square */}
                <div className="w-11 h-11 rounded-2xl bg-[#683feb] flex items-center justify-center shadow-md shadow-purple-400/20 flex-shrink-0">
                  <CategoryIcon name={item.icon} />
                </div>

                {/* Title */}
                <div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-3">
                    {item.title}
                  </h2>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-lg">
                    {item.subtitle}
                  </p>
                </div>

                {/* Funding band card */}
                <div className="bg-white rounded-2xl px-5 py-4 border border-gray-100 shadow-sm flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 mb-1">
                      Funding band
                    </div>
                    <div className="text-lg font-extrabold text-gray-900 leading-tight">
                      {item.fundingBand}
                    </div>
                  </div>
                  <span className="flex-shrink-0 text-[10px] font-bold text-gray-400 tracking-wider">
                    SAMPLE, SET BY ADMIN
                  </span>
                </div>

                {/* Typical uses  +  Required documents — side by side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">

                  {/* Left: Typical Use of Funds */}
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
                      TYPICAL USE OF FUNDS
                    </div>
                    <div className="space-y-2.5">
                      {item.typicalUses.map((use, i) => (
                        <div key={i} className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#683feb] flex-shrink-0" />
                          <span className="text-sm text-gray-700">{use}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Required Documents card */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
                      REQUIRED DOCUMENTS
                    </div>
                    <div className="space-y-2">
                      {item.requiredDocuments.map((doc, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2.5 bg-gray-50 rounded-xl px-3 py-2"
                        >
                          <FileText className="w-3.5 h-3.5 text-[#683feb] flex-shrink-0" />
                          <span className="text-xs text-gray-700 font-medium">{doc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA button */}
                <div className="pt-1">
                  <Link
                    to="/apply"
                    className="inline-flex items-center gap-2.5 bg-[#683feb] hover:bg-[#592ed6] active:scale-95 text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-md shadow-purple-500/20 transition-all"
                  >
                    <span>{item.ctaText}</span>
                    <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </div>
              </div>
            );

            return (
              <div
                key={item.id}
                id={item.id}
              >
                {/* Desktop: side-by-side layout (image left or right) */}
                <div className="hidden md:grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
                  {imageLeft ? (
                    <>
                      <div className="pt-2">{ImageCard}</div>
                      <div>{TextBlock}</div>
                    </>
                  ) : (
                    <>
                      <div>{TextBlock}</div>
                      <div className="pt-2">{ImageCard}</div>
                    </>
                  )}
                </div>

                {/* Mobile: always image on top, text below */}
                <div className="md:hidden flex flex-col gap-8">
                  {ImageCard}
                  {TextBlock}
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
