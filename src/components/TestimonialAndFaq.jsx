import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Plus, Minus, ArrowUpRight } from 'lucide-react';
import { TESTIMONIALS, FAQS_DATA } from '../data/homepageData';

export default function TestimonialAndFaq() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0); // 0 open initially matching screenshot

  const currentTestimonial = TESTIMONIALS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? -1 : index);
  };

  return (
    <section id="faqs" className="py-20 md:py-28 bg-[#f8f9fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Testimonial Quote Carousel Section matching Screenshot 9 */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-sm mb-24">
          <div className="flex items-center justify-between mb-8">
            <span className="text-4xl text-[#683feb] font-serif font-black">““</span>
            <div className="text-xs font-bold text-gray-400 tracking-wider">
              <span className="text-gray-900 font-extrabold">{currentTestimonial.num}</span> / {currentTestimonial.total}
            </div>
          </div>

          <blockquote className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#111827] leading-snug tracking-tight mb-8">
            {currentTestimonial.quote}
          </blockquote>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-gray-100">
            <div className="flex items-center space-x-3">
              <img
                src={currentTestimonial.avatar}
                alt={currentTestimonial.author}
                className="w-12 h-12 rounded-full object-cover border border-gray-200"
              />
              <div>
                <div className="text-sm font-extrabold text-gray-900">{currentTestimonial.author}</div>
                <div className="text-xs text-gray-500 font-medium">{currentTestimonial.role}</div>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors"
                aria-label="Previous quote"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-[#111827] text-white flex items-center justify-center hover:bg-black transition-colors"
                aria-label="Next quote"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* FAQs Section matching Screenshot 9 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column (5 cols): Intro & Action Buttons */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-purple-50 text-[#683feb] px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]"></span>
              <span>FAQS</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight leading-tight">
              Everything you need to <br />
              <span className="italic font-serif text-[#683feb]">know</span>
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-sm">
              Short answers on eligibility, fees, profit sharing and data protection.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center space-x-2 bg-[#683feb] hover:bg-[#592ed6] text-white px-6 py-3 rounded-full font-bold text-sm shadow-md transition-all group"
              >
                <span>Contact our team</span>
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </a>

              <a
                href="#all-faqs"
                className="inline-flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-full font-bold text-sm transition-colors"
              >
                All FAQs
              </a>
            </div>
          </div>

          {/* Right Column (7 cols): Accordion list matching Screenshot 9 */}
          <div className="lg:col-span-7 space-y-3">
            {FAQS_DATA.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className={`rounded-2xl transition-all duration-200 border ${
                    isOpen
                      ? 'bg-[#111319] text-white border-transparent shadow-xl'
                      : 'bg-white text-gray-800 border-gray-100 hover:border-gray-200 shadow-sm'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className={`text-sm sm:text-base font-bold ${isOpen ? 'text-white' : 'text-gray-900'}`}>
                      {faq.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors flex-shrink-0 ml-3 ${
                        isOpen
                          ? 'bg-white/10 text-white'
                          : 'bg-purple-50 text-[#683feb]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
