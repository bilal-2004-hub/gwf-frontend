import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BUILDER_SECTORS } from '../data/homepageData';

export default function BuilderSection() {
  const [selectedApplicant, setSelectedApplicant] = useState('Small Business');
  const [selectedSector, setSelectedSector] = useState('Retail');
  const [selectedBand, setSelectedBand] = useState('250K to 1M');

  const currentDetails = BUILDER_SECTORS.details[selectedApplicant] || BUILDER_SECTORS.details['Small Business'];

  return (
    <section id="who-it-is-for" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center space-x-2 bg-purple-50 text-[#683feb] px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]"></span>
            <span>WHO IT IS FOR</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            Funding for every kind <br />
            of <span className="italic font-serif text-[#683feb]">builder</span>
          </h2>
          <p className="mt-3 text-base text-gray-600 max-w-xl">
            Pick what describes you. We show the typical band, uses and documents for your category.
          </p>
        </div>

        {/* Interactive Matrix & Dynamic Preview Card matching Screenshot 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Filter Selectors (7 cols) */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* 1. Applicant Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
                APPLICANT TYPE
              </label>
              <div className="flex flex-wrap gap-2">
                {BUILDER_SECTORS.applicantTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedApplicant(type)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                      selectedApplicant === type
                        ? 'bg-[#683feb] text-white shadow-md shadow-purple-500/20'
                        : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Sector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
                SECTOR
              </label>
              <div className="flex flex-wrap gap-2">
                {BUILDER_SECTORS.sectors.map((sector) => (
                  <button
                    key={sector}
                    onClick={() => setSelectedSector(sector)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                      selectedSector === sector
                        ? 'bg-[#683feb] text-white shadow-sm'
                        : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {sector}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Funding Band */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
                FUNDING BAND
              </label>
              <div className="flex flex-wrap gap-2">
                {BUILDER_SECTORS.fundingBands.map((band) => (
                  <button
                    key={band}
                    onClick={() => setSelectedBand(band)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                      selectedBand === band
                        ? 'bg-[#683feb] text-white shadow-sm'
                        : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {band}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Hero Category Glass Card (6 cols) matching Screenshot 2 */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[32px] overflow-hidden bg-[#0e1017] text-white p-7 sm:p-9 shadow-2xl border border-gray-800 min-h-[460px] flex flex-col justify-between group">
              
              {/* Background ambient lighting and image overlay */}
              <div className="absolute inset-0 z-0">
                <img
                  src={currentDetails.bgImage}
                  alt={currentDetails.title}
                  className="w-full h-full object-cover opacity-25 filter blur-[0.5px] scale-105 group-hover:scale-100 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1017] via-[#0e1017]/70 to-transparent" />
              </div>

              {/* Top Tag */}
              <div className="relative z-10">
                <div className="inline-block bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full text-xs font-semibold text-gray-200 mb-6">
                  {selectedApplicant} · {selectedSector}
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug mb-3">
                  {currentDetails.title}
                </h3>

                <p className="text-sm text-gray-300 leading-relaxed max-w-lg mb-6">
                  {currentDetails.desc}
                </p>
              </div>

              {/* Bottom Glass Box */}
              <div className="relative z-10 space-y-5">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                        TYPICAL BAND
                      </div>
                      <div className="text-lg font-extrabold text-white">
                        {currentDetails.typicalBand}
                      </div>
                      <div className="text-[10px] text-gray-400">SAMPLE, SET BY ADMIN</div>
                    </div>

                    <div className="inline-flex items-center space-x-1.5 bg-black/30 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-medium text-purple-200 self-start sm:self-auto">
                      <Check className="w-3.5 h-3.5 text-purple-300" />
                      <span>{selectedBand} fits this category</span>
                    </div>
                  </div>
                </div>

                <a
                  href="#apply"
                  className="w-full inline-flex items-center justify-center space-x-2 bg-white text-[#111827] py-3.5 px-6 rounded-full font-bold text-sm hover:bg-gray-100 transition-all duration-200 shadow-md group/btn"
                >
                  <span>{currentDetails.buttonText}</span>
                  <div className="w-5 h-5 rounded-full bg-[#111827] text-white flex items-center justify-center group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform">
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
