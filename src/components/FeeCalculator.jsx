import React, { useState } from 'react';
import { AlertCircle, ArrowUpRight } from 'lucide-react';
import { ILLUSTRATIVE_AMOUNTS } from '../data/homepageData';

export default function FeeCalculator() {
  const [requestedAmount, setRequestedAmount] = useState(500000);

  // Fee calculation (10% rate with category adjustments ready)
  const feeRate = 10;
  const feeAmount = Math.round((requestedAmount * feeRate) / 100);
  const totalPayable = feeAmount;

  // Format PKR
  const formatPKR = (val) => {
    return `PKR ${val.toLocaleString('en-US')}`;
  };

  const handleSliderChange = (e) => {
    setRequestedAmount(Number(e.target.value));
  };

  const handleInputChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    const num = Number(raw);
    if (!isNaN(num)) {
      setRequestedAmount(num);
    }
  };

  return (
    <section id="calculator" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-purple-50 text-[#683feb] px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]"></span>
            <span>FEES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            Know the fee <span className="italic font-serif text-[#683feb]">before</span> you pay
          </h2>
          <p className="mt-4 text-base text-gray-600">
            The application fee is a percentage of the amount you request, up to 10%. Every line is shown before payment.
          </p>
        </div>

        {/* 2-Column Fee Calculator matching Screenshot 5 */}
        <div className="max-w-5xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Interactive Calculator */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Fee calculator</h3>
              <p className="text-xs sm:text-sm text-gray-500">Move the slider or type an amount.</p>
            </div>

            {/* Input Box */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Requested amount
              </label>
              <div className="relative flex items-center border-2 border-gray-100 rounded-2xl px-4 py-3 bg-gray-50/50 focus-within:border-[#683feb] focus-within:bg-white transition-all">
                <span className="text-sm font-bold text-gray-400 mr-2">PKR</span>
                <input
                  type="text"
                  value={requestedAmount.toLocaleString('en-US')}
                  onChange={handleInputChange}
                  className="w-full text-2xl font-extrabold text-gray-900 bg-transparent focus:outline-none"
                />
              </div>
              <div className="flex justify-between items-center text-[11px] text-gray-400 mt-2 font-medium">
                <span>50K</span>
                <span>PKR 50,000 to PKR 10,000,000</span>
                <span>10M</span>
              </div>
            </div>

            {/* Range Slider */}
            <div>
              <input
                type="range"
                min="50000"
                max="10000000"
                step="50000"
                value={requestedAmount}
                onChange={handleSliderChange}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#683feb]"
              />
            </div>

            {/* Breakdown Card */}
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <div>
                  <div className="font-semibold text-gray-800">Fee rate</div>
                  <div className="text-[11px] text-gray-400">Up to 10%, set by category</div>
                </div>
                <div className="font-bold text-gray-900">{feeRate}%</div>
              </div>

              <div className="flex justify-between items-center text-sm">
                <div className="text-gray-600">Fee amount</div>
                <div className="font-extrabold text-gray-900">{formatPKR(feeAmount)}</div>
              </div>

              <div className="flex justify-between items-center text-sm">
                <div className="text-gray-600">Taxes or charges</div>
                <div className="text-xs text-gray-500 font-medium">As applicable</div>
              </div>

              <div className="border-t border-gray-200 pt-3 flex justify-between items-baseline">
                <div>
                  <div className="font-extrabold text-base text-gray-900">Total payable</div>
                  <div className="text-[10px] text-gray-400">plus taxes or charges as applicable</div>
                </div>
                <div className="text-2xl font-black text-gray-900">
                  {formatPKR(totalPayable)}
                </div>
              </div>
            </div>

            {/* Warning / Non-refundable notice */}
            <div className="bg-amber-50 border border-amber-200/60 rounded-2xl p-4 flex items-start space-x-3 text-xs text-amber-800">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold">The application fee is non-refundable.</strong> It is not returned if your application is declined or you withdraw it. Payment errors or duplicate charges are corrected.
              </div>
            </div>
          </div>

          {/* Right Column: Illustrative Table */}
          <div className="space-y-6 md:border-l md:border-gray-100 md:pl-8 lg:pl-12">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Illustrative amounts</h3>
                <p className="text-xs sm:text-sm text-gray-500">The actual rate may be lower depending on your funding category.</p>
              </div>
              <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2.5 py-1 rounded-md">
                ILLUSTRATIVE AT 10%
              </span>
            </div>

            {/* Table */}
            <div className="border border-gray-100 rounded-2xl overflow-hidden divide-y divide-gray-100">
              <div className="bg-gray-50/80 px-4 py-2.5 flex justify-between text-[11px] font-bold uppercase tracking-wider text-gray-500">
                <span>Requested Amount</span>
                <span>Fee at 10%</span>
              </div>
              {ILLUSTRATIVE_AMOUNTS.map((row, i) => (
                <div
                  key={i}
                  className="px-4 py-3 flex justify-between items-center text-xs sm:text-sm hover:bg-purple-50/40 transition-colors"
                >
                  <span className="font-medium text-gray-700">{row.amount}</span>
                  <span className="font-extrabold text-gray-900">{row.fee}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-2 text-xs text-gray-500 pt-2">
              <span className="w-4 h-4 rounded bg-purple-100 text-[#683feb] flex items-center justify-center text-[10px] font-bold">$</span>
              <span>Investor-side fees will be disclosed before any charge.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
