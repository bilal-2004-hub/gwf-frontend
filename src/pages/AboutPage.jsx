import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Eye,
  Scale,
  ShieldCheck,
  Handshake,
  Landmark,
  Users,
  CircleDot,
} from 'lucide-react';
import {
  ABOUT_HOW_GWF_WORKS_STEPS,
  ABOUT_FUNDING_SOURCES,
  ABOUT_VALUES,
  ABOUT_TEAM,
} from '../data/aboutPageData';

/* ── small helpers ── */
function PillBadge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 bg-white border border-gray-200 shadow-sm px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-gray-600 mb-5">
      <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]" />
      {children}
    </div>
  );
}

function ValueIcon({ name }) {
  const cls = 'w-5 h-5 text-[#683feb]';
  switch (name) {
    case 'eye':       return <Eye       className={cls} />;
    case 'scale':     return <Scale     className={cls} />;
    case 'shield':    return <ShieldCheck className={cls} />;
    case 'handshake': return <Handshake className={cls} />;
    default:          return <Eye       className={cls} />;
  }
}

function FundingIcon({ name }) {
  const cls = 'w-6 h-6 text-purple-300';
  switch (name) {
    case 'bank':  return <Landmark className={cls} />;
    case 'users': return <Users    className={cls} />;
    default:      return <Landmark className={cls} />;
  }
}

export default function AboutPage() {
  return (
    <div className="bg-[#f8f9fc] min-h-screen">

      {/* ══════════════════════════════════════
          1. HERO
      ══════════════════════════════════════ */}
      <section className="pt-8 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[36px] md:rounded-[44px] bg-gradient-to-b from-[#683feb] via-[#653aeb] to-[#7c5cf7] text-white pt-16 pb-20 px-6 sm:px-12 text-center overflow-hidden">
            {/* Concentric rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[500px] h-[500px] rounded-full border border-white/10" />
              <div className="absolute w-[700px] h-[700px] rounded-full border border-white/10" />
              <div className="absolute w-[900px] h-[900px] rounded-full border border-white/[0.07]" />
            </div>

            {/* Pill */}
            <div className="relative inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-white/95 mb-6 border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-200" />
              ABOUT GWF
            </div>

            {/* Headline */}
            <h1 className="relative text-4xl sm:text-5xl md:text-[3.5rem] font-extrabold tracking-tight max-w-3xl mx-auto leading-[1.15] mb-5">
              Business funding that{' '}
              <span className="italic font-serif font-normal text-purple-200">grows</span>{' '}
              with you
            </h1>

            {/* Sub */}
            <p className="relative text-base sm:text-lg text-purple-100 max-w-xl mx-auto font-normal leading-relaxed">
              Growing With Funds connects Pakistani businesses with capital from GWF and
              verified investors, on terms everyone can understand.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          2. MISSION
      ══════════════════════════════════════ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* Left — text */}
            <div>
              <PillBadge>Mission</PillBadge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
                Make growth capital clear,<br />fair and reachable
              </h2>
              <div className="space-y-4 text-sm text-gray-500 leading-relaxed max-w-md">
                <p>
                  Many capable founders, shop owners and freelancers in Pakistan struggle to
                  access funding on transparent terms. GWF exists to change that, with a
                  commercial model where profit is shared from verified results and every fee
                  and status is visible.
                </p>
                <p>
                  We are a commercial funding and partnership marketplace, not a charity or
                  donation platform.
                </p>
              </div>
            </div>

            {/* Right — two staggered photo cards */}
            <div className="relative flex justify-end items-start gap-4">
              {/* Left photo — taller, slightly lower */}
              <div className="flex-shrink-0 w-[47%] mt-8">
                <div className="rounded-[22px] overflow-hidden shadow-lg bg-gray-200 aspect-[3/4]">
                  <img
                    src="https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=600&q=80"
                    alt="Pakistani market"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              {/* Right photo — slightly higher */}
              <div className="flex-shrink-0 w-[47%]">
                <div className="rounded-[22px] overflow-hidden shadow-lg bg-gray-200 aspect-[3/4]">
                  <img
                    src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=600&q=80"
                    alt="Craftsman at work"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          3. HOW GWF WORKS — 4 steps
      ══════════════════════════════════════ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

            {/* Left — heading */}
            <div className="md:sticky md:top-28">
              <PillBadge>How GWF Works</PillBadge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                From application to<br />shared growth
              </h2>
            </div>

            {/* Right — numbered step cards */}
            <div className="space-y-4">
              {ABOUT_HOW_GWF_WORKS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start gap-4"
                >
                  {/* Number badge */}
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#683feb] flex items-center justify-center text-white text-xs font-extrabold">
                    {step.num}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900 mb-1">{step.title}</div>
                    <div className="text-sm text-gray-500 leading-relaxed">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          4. FUNDING SOURCES  (dark card)
      ══════════════════════════════════════ */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[32px] bg-[#0c0d12] overflow-hidden px-8 sm:px-12 py-14">
            {/* faint purple glow */}
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-purple-700/20 blur-3xl pointer-events-none" />

            <div className="relative text-center mb-10">
              {/* pill on dark bg */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-1.5 rounded-full text-xs font-semibold text-white/80 border border-white/10 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-300" />
                FUNDING SOURCES
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Two sources, recorded on every deal
              </h2>
            </div>

            {/* Two cards */}
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-5">
              {ABOUT_FUNDING_SOURCES.map((src) => (
                <div
                  key={src.title}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6"
                >
                  <div className="mb-4">
                    <FundingIcon name={src.icon} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-3">{src.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{src.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          5. VALUES
      ══════════════════════════════════════ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <PillBadge>Values</PillBadge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              What we hold ourselves to
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_VALUES.map((val) => (
              <div
                key={val.title}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
              >
                <div className="mb-4">
                  <ValueIcon name={val.icon} />
                </div>
                <h3 className="text-sm font-bold text-gray-900 mb-2">{val.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          6. TEAM
      ══════════════════════════════════════ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto">

          {/* Header row */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
            <div>
              <PillBadge>Team</PillBadge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                The people behind GWF
              </h2>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mt-2">
              PLACEHOLDER TEAM, DEMO DATA
            </span>
          </div>

          {/* Team cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mb-10">
            {ABOUT_TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
              >
                {/* Avatar square — purple gradient + initials */}
                <div className="bg-gradient-to-b from-[#9b7ef8] to-[#683feb] flex items-center justify-center py-10">
                  <span className="text-3xl font-extrabold text-white/90 tracking-widest">
                    {member.initials}
                  </span>
                </div>
                {/* Name & role */}
                <div className="px-4 py-4">
                  <div className="text-sm font-bold text-gray-900">{member.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{member.role}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Compliance statement card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-start gap-4">
            <div className="flex-shrink-0 w-9 h-9 rounded-full bg-purple-50 flex items-center justify-center">
              <CircleDot className="w-4 h-4 text-[#683feb]" />
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900 mb-1">Compliance statement</div>
              <p className="text-sm text-gray-500 leading-relaxed">
                GWF operates subject to applicable legal and regulatory approvals. Live financial
                operations remain switched off until legal clearance, signed policy documents and
                bank and gateway approvals are in place. Funding is not guaranteed. Capital may
                be at risk.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════
          7. BOTTOM CTA
      ══════════════════════════════════════ */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[32px] bg-gradient-to-b from-[#683feb] via-[#6a40f0] to-[#7c5cf7] overflow-hidden px-8 py-16 text-center">
            {/* faint rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[600px] h-[600px] rounded-full border border-white/10" />
              <div className="absolute w-[900px] h-[900px] rounded-full border border-white/[0.07]" />
            </div>

            <h2 className="relative text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Ready to grow with GWF?
            </h2>
            <p className="relative text-purple-100 text-sm sm:text-base max-w-md mx-auto mb-8 leading-relaxed">
              Apply for business funding or register as an investor. Both start with a quick,
              secure sign-up.
            </p>

            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 mb-5">
              {/* Primary */}
              <Link
                to="/apply"
                className="inline-flex items-center gap-3 bg-white text-gray-900 font-bold text-sm px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all"
              >
                Apply for Funding
                <span className="w-7 h-7 rounded-full bg-[#111827] flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                </span>
              </Link>
              {/* Secondary */}
              <Link
                to="/invest"
                className="inline-flex items-center gap-3 bg-white/15 hover:bg-white/25 backdrop-blur border border-white/20 text-white font-bold text-sm px-7 py-3.5 rounded-full transition-all"
              >
                Become an Investor
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                </span>
              </Link>
            </div>

            <p className="relative text-xs text-purple-200/70">Subject to review and approval.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
