import React from 'react';
import { ArrowUpRight, CheckCircle2, Fingerprint, DollarSign, Landmark, AlertTriangle, ListChecks, FileText, EyeOff, ShieldCheck, UserCheck } from 'lucide-react';
import {
  INVESTOR_ELIGIBILITY,
  FIVE_VERIFICATION_STEPS,
  HOW_OPPORTUNITIES_SHARED,
  RISK_DISCLOSURE_BULLETS,
} from '../data/investPageData';

export default function InvestPage() {
  const getVerificationIcon = (iconName) => {
    switch (iconName) {
      case 'fingerprint': return <Fingerprint className="w-5 h-5 text-[#683feb]" />;
      case 'dollar': return <DollarSign className="w-5 h-5 text-[#683feb]" />;
      case 'bank': return <Landmark className="w-5 h-5 text-[#683feb]" />;
      case 'alert': return <AlertTriangle className="w-5 h-5 text-[#683feb]" />;
      case 'survey': return <ListChecks className="w-5 h-5 text-[#683feb]" />;
      default: return <Fingerprint className="w-5 h-5 text-[#683feb]" />;
    }
  };

  const getOpportunityIcon = (iconName) => {
    switch (iconName) {
      case 'file-text': return <FileText className="w-5 h-5 text-purple-300" />;
      case 'eye-off': return <EyeOff className="w-5 h-5 text-purple-300" />;
      case 'shield-check': return <ShieldCheck className="w-5 h-5 text-purple-300" />;
      default: return <FileText className="w-5 h-5 text-purple-300" />;
    }
  };

  return (
    <div className="bg-[#f8f9fc] min-h-screen">
      
      {/* 1. Hero Section (Screenshot 1) */}
      <section className="pt-8 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[36px] md:rounded-[44px] bg-gradient-to-b from-[#683feb] via-[#653aeb] to-[#7c5cf7] text-white pt-14 pb-20 px-6 sm:px-12 text-center overflow-hidden shadow-2xl shadow-indigo-500/20">
            
            {/* Concentric ripples */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-[800px] h-[800px] rounded-full border border-white/30" />
              <div className="absolute w-[1100px] h-[1100px] rounded-full border border-white/20" />
            </div>

            {/* Pill Tag */}
            <div className="relative inline-flex items-center space-x-2 bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-white/95 mb-6 border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-200"></span>
              <span>BECOME AN INVESTOR</span>
            </div>

            {/* Title */}
            <h1 className="relative text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.15] mb-6">
              Fund reviewed businesses <br />
              with <span className="italic font-serif font-normal text-purple-200">clear</span> terms
            </h1>

            {/* Subtitle */}
            <p className="relative text-base sm:text-lg text-purple-100 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
              Verified investors see anonymised, reviewed opportunities. Every deal is approved by GWF and formalised in a signed agreement.
            </p>

            {/* CTA Button */}
            <div className="relative flex justify-center">
              <a
                href="#onboarding"
                className="inline-flex items-center space-x-2 bg-white text-[#111827] px-7 py-3.5 rounded-full font-bold text-sm hover:bg-gray-50 transition-all duration-200 shadow-lg group"
              >
                <span>Register as investor</span>
                <div className="w-5 h-5 rounded-full bg-[#111827] text-white flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Warning Alert Banner (Screenshot 1) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-purple-50/70 border border-purple-200/60 rounded-2xl p-4 sm:px-6 flex items-center space-x-3 text-xs sm:text-sm text-[#592ed6]">
          <AlertTriangle className="w-4 h-4 text-[#683feb] flex-shrink-0" />
          <span>
            Capital may be at risk. Profits are not guaranteed. Outcomes depend on actual business performance and the signed agreement.
          </span>
        </div>
      </div>

      {/* 2. Who Can Invest (Screenshot 2) */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-white border border-gray-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-gray-700 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#683feb]"></span>
              <span>ELIGIBILITY</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
              Who can invest
            </h2>
          </div>

          {/* Right Column (7 cols): Checklist Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-8 border border-gray-100 shadow-sm space-y-4">
            {INVESTOR_ELIGIBILITY.map((criterion, idx) => (
              <div key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                <CheckCircle2 className="w-5 h-5 text-[#683feb] flex-shrink-0 mt-0.5" />
                <span>{criterion}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Five Verification Steps (Screenshot 2) */}
      <section id="onboarding" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 bg-white border border-gray-200/80 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-gray-700 shadow-sm mb-4">
              <span className="w-2 h-2 rounded-full bg-[#683feb]"></span>
              <span>ONBOARDING</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight mb-3">
              Five verification steps
            </h2>
            <p className="text-sm sm:text-base text-gray-500">
              You can save progress and return at any time. Opportunities unlock once you are verified.
            </p>
          </div>

          {/* 5 Steps Grid matching Screenshot 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {FIVE_VERIFICATION_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-[#fcfdff] rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center">
                      {getVerificationIcon(step.icon)}
                    </div>
                    <span className="text-xs font-bold text-gray-400">{step.step}</span>
                  </div>

                  <h3 className="text-base font-extrabold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Reviewed, anonymised, on request (Screenshot 3 - Dark Card) */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#f8f9fc]">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-[36px] bg-[#0c0d12] text-white p-8 sm:p-14 border border-gray-800 shadow-2xl relative overflow-hidden">
            
            {/* Ambient glow */}
            <div className="absolute top-0 right-1/4 w-[400px] h-[300px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="text-center max-w-2xl mx-auto mb-14 relative z-10">
              <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/10 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-purple-200 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                <span>HOW OPPORTUNITIES ARE SHARED</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                Reviewed, anonymised, on <br className="hidden sm:inline" />
                request
              </h2>
            </div>

            {/* 3 Dark Sub-cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
              {HOW_OPPORTUNITIES_SHARED.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#14161f] rounded-2xl p-6 border border-gray-800/80 hover:border-gray-700 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-9 h-9 rounded-xl bg-purple-950/50 border border-purple-500/20 flex items-center justify-center mb-5">
                      {getOpportunityIcon(item.icon)}
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 5. Investor fee & Risk disclosure Dual Cards (Screenshot 4) */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1: Investor fee: not yet active (Light Card) */}
          <div className="bg-[#fcfdff] rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center mb-6">
                <UserCheck className="w-5 h-5 text-[#683feb]" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-4">
                Investor fee: not yet active
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                GWF intends to introduce investor-side fees, such as a verification fee, processing fee or transaction fee. The terms have not been set. No investor fee is charged today, and any fee will be disclosed in full before it is charged.
              </p>
            </div>
          </div>

          {/* Card 2: Risk disclosure (Dark Card) */}
          <div className="bg-[#111319] text-white rounded-3xl p-8 border border-gray-800 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-xl font-extrabold text-white mb-3">
                Risk disclosure
              </h3>
              <div className="text-xs text-gray-300 font-bold mb-4">
                Capital may be at risk. Profits are not guaranteed. Outcomes depend on actual business performance and the signed agreement.
              </div>

              <div className="space-y-3 text-xs text-gray-400 leading-relaxed mb-6">
                {RISK_DISCLOSURE_BULLETS.map((bullet, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <span className="text-purple-400 font-bold">•</span>
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <a href="#full-risk-disclosure" className="text-xs font-bold text-[#a78bfa] underline hover:text-purple-300">
                Read the full risk disclosure
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Ready to register as an investor? Banner (Screenshot 4) */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[36px] md:rounded-[44px] bg-gradient-to-b from-[#683feb] via-[#653aeb] to-[#7c5cf7] text-white py-16 sm:py-20 px-6 sm:px-12 text-center overflow-hidden shadow-2xl shadow-indigo-500/20">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-[600px] h-[600px] rounded-full border border-white/30" />
              <div className="absolute w-[900px] h-[900px] rounded-full border border-white/20" />
            </div>

            <h2 className="relative text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto mb-4">
              Ready to register as an investor?
            </h2>

            <p className="relative text-sm sm:text-base md:text-lg text-purple-100 max-w-xl mx-auto mb-8 font-normal">
              Create your account and complete verification to unlock reviewed opportunities.
            </p>

            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a
                href="#register-investor"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white text-[#111827] px-8 py-3.5 rounded-full font-bold text-sm hover:bg-gray-50 transition-all duration-200 shadow-lg group"
              >
                <span>Apply for Funding</span>
                <div className="w-5 h-5 rounded-full bg-[#111827] text-white flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </a>

              <a
                href="#become-investor"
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

    </div>
  );
}
