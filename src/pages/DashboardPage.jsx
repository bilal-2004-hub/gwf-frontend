import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  FileText,
  Users,
  GitMerge,
  Handshake,
  Receipt,
  Landmark,
  PieChart,
  FileCheck,
  LayoutTemplate,
  UserCheck,
  BarChart2,
  Search,
  FlaskConical,
  Bell,
  Hourglass,
  CheckCircle2,
  Coins,
  TrendingUp,
  Briefcase,
  Clock,
  AlertTriangle,
  ShieldAlert,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import {
  SIDEBAR_NAV,
  PLATFORM_HEALTH,
  CRITICAL_APPROVALS,
  SECURITY_ALERTS,
  METRIC_CARDS,
  STATUS_DISTRIBUTION,
  MONITORING_ALERTS,
  AWAITING_APPROVAL,
} from '../data/dashboardData';

export default function DashboardPage() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const renderSidebarIcon = (iconName) => {
    const cls = 'w-4 h-4';
    switch (iconName) {
      case 'grid': return <LayoutGrid className={cls} />;
      case 'file-text': return <FileText className={cls} />;
      case 'users': return <Users className={cls} />;
      case 'git-merge': return <GitMerge className={cls} />;
      case 'handshake': return <Handshake className={cls} />;
      case 'receipt': return <Receipt className={cls} />;
      case 'landmark': return <Landmark className={cls} />;
      case 'pie-chart': return <PieChart className={cls} />;
      case 'file-check': return <FileCheck className={cls} />;
      case 'layout': return <LayoutTemplate className={cls} />;
      case 'user-check': return <UserCheck className={cls} />;
      case 'bar-chart': return <BarChart2 className={cls} />;
      default: return <FileText className={cls} />;
    }
  };

  const renderMetricIcon = (iconName, color) => {
    const isAmber = color === 'amber';
    const isEmerald = color === 'emerald';
    const bgClass = isAmber
      ? 'bg-amber-50 text-amber-600'
      : isEmerald
      ? 'bg-emerald-50 text-emerald-600'
      : 'bg-purple-50 text-[#683feb]';

    return (
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${bgClass}`}>
        {iconName === 'file-text' && <FileText className="w-4 h-4" />}
        {iconName === 'hourglass' && <Hourglass className="w-4 h-4" />}
        {iconName === 'check-circle' && <CheckCircle2 className="w-4 h-4" />}
        {iconName === 'coins' && <Coins className="w-4 h-4" />}
        {iconName === 'trending-up' && <TrendingUp className="w-4 h-4" />}
        {iconName === 'landmark' && <Landmark className="w-4 h-4" />}
        {iconName === 'users' && <Users className="w-4 h-4" />}
        {iconName === 'briefcase' && <Briefcase className="w-4 h-4" />}
        {iconName === 'receipt' && <Receipt className="w-4 h-4" />}
        {iconName === 'clock' && <Clock className="w-4 h-4" />}
        {iconName === 'alert-triangle' && <AlertTriangle className="w-4 h-4" />}
        {iconName === 'shield-alert' && <ShieldAlert className="w-4 h-4" />}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex text-[#111827]">
      {/* ─── SIDEBAR (Desktop) ─── */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-gray-200/80 sticky top-0 h-screen select-none z-30">
        {/* Brand header */}
        <div className="p-5 border-b border-gray-100 flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#683feb] to-[#8d69fa] flex items-center justify-center text-white shadow-md shadow-purple-500/20">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 19h4v-7H4v7zm6 0h4v-11h-4v11zm6 0h4V3h-4v16z" />
            </svg>
          </div>
          <div>
            <h1 className="font-extrabold text-sm tracking-tight text-gray-900 leading-tight">
              Growing With Funds
            </h1>
            <p className="text-[11px] text-gray-400 font-medium">Demo workspace · PKR</p>
          </div>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-6">
          {SIDEBAR_NAV.map((sec) => (
            <div key={sec.section} className="space-y-1">
              <div className="px-2.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                {sec.section}
              </div>
              <div className="space-y-0.5">
                {sec.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'applications') navigate('/applications');
                      if (item.id === 'dashboard') navigate('/dashboard');
                      if (item.id === 'investors') navigate('/investors');
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                      item.active
                        ? 'bg-[#f0edff] text-[#683feb] shadow-xs'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <span className={item.active ? 'text-[#683feb]' : 'text-gray-400'}>
                        {renderSidebarIcon(item.icon)}
                      </span>
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="w-4 h-4 rounded-full bg-gray-100 text-gray-600 text-[10px] font-bold flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom user & exit options */}
        <div className="p-3.5 border-t border-gray-100 bg-gray-50/50 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:text-[#683feb] hover:bg-white transition-all border border-transparent hover:border-gray-200"
          >
            <span className="flex items-center space-x-2">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Back to Public Site</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          </Link>
          <button
            onClick={() => navigate('/login')}
            className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* ─── MOBILE SIDEBAR DRAWER ─── */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-xs"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative w-72 max-w-[85%] bg-white h-full flex flex-col z-10 shadow-2xl">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-xl bg-[#683feb] flex items-center justify-center text-white">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4 19h4v-7H4v7zm6 0h4v-11h-4v11zm6 0h4V3h-4v16z" />
                  </svg>
                </div>
                <div>
                  <h1 className="font-extrabold text-xs text-gray-900">Growing With Funds</h1>
                  <p className="text-[10px] text-gray-400">Demo workspace · PKR</p>
                </div>
              </div>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="p-1 rounded-lg hover:bg-gray-100 text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
              {SIDEBAR_NAV.map((sec) => (
                <div key={sec.section} className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-2">
                    {sec.section}
                  </div>
                  {sec.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setMobileSidebarOpen(false);
                        if (item.id === 'applications') navigate('/applications');
                        if (item.id === 'dashboard') navigate('/dashboard');
                        if (item.id === 'investors') navigate('/investors');
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold ${
                        item.active
                          ? 'bg-[#f0edff] text-[#683feb]'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        {renderSidebarIcon(item.icon)}
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="w-4 h-4 rounded-full bg-gray-100 text-[10px] flex items-center justify-center">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-2">
              <Link to="/" className="block text-xs font-semibold text-gray-600 py-1">
                Back to Public Site
              </Link>
              <button
                onClick={() => navigate('/login')}
                className="text-xs font-semibold text-red-600 py-1 flex items-center space-x-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MAIN CONTENT AREA ─── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Navbar */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-gray-200/80 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 focus:outline-none"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <div className="hidden sm:flex text-[11px] text-gray-400 font-medium items-center space-x-1">
                <span>GWF</span>
                <span>&gt;</span>
                <span>Super Admin</span>
                <span>&gt;</span>
                <span className="text-gray-600">Dashboard</span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900 tracking-tight leading-none mt-0.5">
                Dashboard
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search Input */}
            <div className="relative hidden md:block w-64 lg:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pages and records"
                className="w-full bg-gray-50 border border-gray-200/80 rounded-full pl-9 pr-12 py-1.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 border border-gray-200 bg-white px-1.5 py-0.5 rounded font-mono">
                ⌘K
              </span>
            </div>

            {/* Sandbox status pill */}
            <div className="inline-flex items-center space-x-1.5 bg-purple-50 text-[#683feb] border border-purple-100 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap">
              <FlaskConical className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="hidden sm:inline">Sandbox · demo data</span>
              <span className="sm:hidden">Sandbox</span>
            </div>

            {/* Notification bell */}
            <button className="relative p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>

            {/* User profile */}
            <div className="flex items-center space-x-2.5 pl-2 border-l border-gray-200">
              <div className="w-8 h-8 rounded-full bg-[#683feb] text-white font-bold text-xs flex items-center justify-center shadow-xs">
                KA
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-gray-900 leading-tight">Kamran Ali</div>
                <div className="text-[10px] text-gray-400 font-medium">Super Admin</div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body Content */}
        <main className="p-4 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Greeting & Top action buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                Good morning, Kamran
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Pipeline, deals, money and risk across the platform. All figures are demo data.
              </p>
            </div>
            <div className="flex items-center space-x-2.5 flex-shrink-0">
              <button
                onClick={() => navigate('/applications')}
                className="inline-flex items-center space-x-2 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200/90 px-4 py-2 rounded-xl text-xs font-bold shadow-xs transition-all"
              >
                <FileText className="w-3.5 h-3.5 text-gray-600" />
                <span>Applications</span>
              </button>
              <button className="inline-flex items-center space-x-2 bg-[#683feb] hover:bg-[#592ed6] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md shadow-purple-500/20 transition-all">
                <Briefcase className="w-3.5 h-3.5 text-white" />
                <span>Deal matching</span>
              </button>
            </div>
          </div>

          {/* Purple Risk & Approvals Hero Banner */}
          <div className="relative rounded-[24px] bg-gradient-to-r from-[#5f33e6] via-[#683feb] to-[#805af5] text-white p-6 sm:p-8 overflow-hidden shadow-xl shadow-purple-500/10">
            {/* Decorative background circle */}
            <div className="absolute right-0 top-0 bottom-0 w-96 pointer-events-none opacity-20">
              <div className="w-80 h-80 rounded-full border border-white/40 absolute -right-10 -top-10" />
              <div className="w-96 h-96 rounded-full border border-white/20 absolute -right-20 -top-20" />
            </div>

            <div className="relative z-10 max-w-2xl space-y-3">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-purple-200">
                RISK &amp; APPROVALS
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-snug">
                2 high-risk items and 2 approvals waiting
              </h3>
              <p className="text-xs sm:text-sm text-purple-100 font-normal leading-relaxed">
                DL-2026-009 is blocked from approval. 2 investor offers need review before
                applicants can see them.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button className="bg-white hover:bg-purple-50 text-gray-900 text-xs font-bold px-5 py-2.5 rounded-full shadow-sm transition-all">
                  Review top risk
                </button>
                <button
                  onClick={() => navigate('/investors')}
                  className="bg-[#111827] hover:bg-black text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-sm transition-all"
                >
                  Investor offers
                </button>
              </div>
            </div>
          </div>

          {/* 3 Status / Operations Cards (Screenshot 1) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Platform health */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-gray-900">
                <LayoutGrid className="w-4 h-4 text-[#683feb]" />
                <span>Platform health</span>
              </div>
              <div className="space-y-2.5 text-xs">
                {PLATFORM_HEALTH.map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="text-gray-500">{item.label}</span>
                    <span className="font-bold text-gray-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Critical approvals */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-gray-900">
                <FileCheck className="w-4 h-4 text-[#683feb]" />
                <span>Critical approvals</span>
              </div>
              <div className="space-y-3 text-xs">
                {CRITICAL_APPROVALS.map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-2">
                    <span className="text-gray-500 truncate">{item.label}</span>
                    {item.isToggle ? (
                      <span className="bg-[#111827] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md">
                        {item.value}
                      </span>
                    ) : (
                      <span className="font-bold text-gray-900">{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Card 3: Security alerts */}
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center space-x-2 text-xs font-bold text-gray-900 mb-3">
                  <ShieldAlert className="w-4 h-4 text-red-500" />
                  <span>Security alerts</span>
                </div>
                <div className="space-y-2 text-xs text-gray-600">
                  {SECURITY_ALERTS.map((alert, i) => (
                    <p key={i} className="leading-snug">
                      {alert}
                    </p>
                  ))}
                </div>
              </div>
              <div>
                <button className="w-fit bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-800 text-[11px] font-bold px-3 py-1.5 rounded-lg transition-colors">
                  Review security
                </button>
              </div>
            </div>
          </div>

          {/* 12 Metric Cards (4 Columns x 3 Rows) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {METRIC_CARDS.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow min-h-[148px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-gray-600">{card.title}</span>
                    {renderMetricIcon(card.icon, card.color)}
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight leading-none mb-1">
                    {card.value}
                  </div>
                  <div className="text-[11px] text-gray-400 font-medium">{card.subtext}</div>
                </div>

                {card.hasLink ? (
                  <button
                    onClick={() => {
                      if (card.id === 'total-applications') navigate('/applications');
                      if (card.id === 'investor-interest') navigate('/investors');
                    }}
                    className="pt-3 flex items-center space-x-1 text-[11px] font-bold text-[#683feb] hover:underline self-start"
                  >
                    <span>View details</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                ) : (
                  <div className="h-2" />
                )}
              </div>
            ))}
          </div>

          {/* Analytics & Charts Section (3 Columns from Screenshot 2) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Card 1: Applications received (Bar chart) */}
            <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xs font-bold text-gray-900">Applications received</h3>
                  <p className="text-[11px] text-gray-400">By month</p>
                </div>
                <span className="text-[9px] font-extrabold uppercase tracking-wider text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                  DEMO DATA
                </span>
              </div>

              {/* Vertical bar chart container */}
              <div className="pt-6 pb-2">
                <div className="h-44 flex items-end justify-between px-3 relative">
                  {/* Tooltip on October */}
                  <div className="absolute right-[22%] top-0 -translate-x-1/2 bg-[#0c0d12] text-white text-[10px] font-bold px-2 py-1 rounded shadow-md flex items-center space-x-1">
                    <span>21 applications</span>
                  </div>

                  {/* Bars */}
                  {[
                    { month: 'Jun', height: '4px' },
                    { month: 'Jul', height: '4px' },
                    { month: 'Aug', height: '4px' },
                    { month: 'Sep', height: '4px' },
                    { month: 'Oct', height: '110px', isPrimary: true },
                    { month: 'Nov', height: '4px' },
                  ].map((bar) => (
                    <div key={bar.month} className="flex flex-col items-center space-y-2 flex-1">
                      <div className="w-full flex items-end justify-center h-32">
                        <div
                          style={{ height: bar.height }}
                          className={`w-7 sm:w-8 rounded-t-md transition-all ${
                            bar.isPrimary ? 'bg-[#683feb]' : 'bg-gray-100'
                          }`}
                        />
                      </div>
                      <span className="text-[10px] font-medium text-gray-400">{bar.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 2: Status distribution (Segmented bar) */}
            <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between">
              <div className="mb-4">
                <h3 className="text-xs font-bold text-gray-900">Status distribution</h3>
                <p className="text-[11px] text-gray-400">Current pipeline</p>
              </div>

              {/* Horizontal segmented bar */}
              <div className="space-y-6 my-auto">
                <div className="h-10 rounded-xl overflow-hidden flex gap-1 bg-gray-100 p-1">
                  <div style={{ width: '31%' }} className="bg-[#683feb] rounded-lg" />
                  <div style={{ width: '19%' }} className="bg-[#8b5cf6] rounded-lg" />
                  <div style={{ width: '13%' }} className="bg-[#c4b5fd] rounded-lg" />
                  <div style={{ width: '19%' }} className="bg-[#0f172a] rounded-lg" />
                  <div style={{ width: '19%' }} className="bg-[#e2e8f0] rounded-lg" />
                </div>

                {/* Legend list */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {STATUS_DISTRIBUTION.map((item) => (
                    <div key={item.label} className="flex items-center space-x-1.5 text-gray-600">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate text-[11px] font-medium text-gray-500">
                        {item.label}
                      </span>
                      <span className="text-[11px] font-bold text-gray-800 ml-auto">
                        {item.count} {item.percentage}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 3: Capital deployed (Area chart) */}
            <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xs font-bold text-gray-900">Capital deployed</h3>
                  <p className="text-[11px] text-gray-400">Cumulative, sandbox</p>
                </div>
                <span className="text-[9px] font-extrabold uppercase tracking-wider text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                  DEMO DATA
                </span>
              </div>

              {/* Area SVG Chart */}
              <div className="pt-2">
                <div className="relative h-40 flex items-stretch">
                  {/* Y-axis labels */}
                  <div className="flex flex-col justify-between text-[9px] text-gray-400 pr-2 pb-5 font-mono">
                    <span>4.7M</span>
                    <span>2.4M</span>
                    <span>0</span>
                  </div>

                  {/* SVG Chart area */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex-1 relative">
                      <svg
                        className="w-full h-full overflow-visible"
                        viewBox="0 0 300 100"
                        preserveAspectRatio="none"
                      >
                        <defs>
                          <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#683feb" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#683feb" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>

                        {/* Soft grid lines */}
                        <line x1="0" y1="10" x2="300" y2="10" stroke="#f1f5f9" strokeWidth="1" />
                        <line x1="0" y1="50" x2="300" y2="50" stroke="#f1f5f9" strokeWidth="1" />
                        <line x1="0" y1="90" x2="300" y2="90" stroke="#f1f5f9" strokeWidth="1" />

                        {/* Area fill */}
                        <path
                          d="M 0 90 Q 20 50, 40 25 T 100 20 L 300 20 L 300 90 Z"
                          fill="url(#purpleGradient)"
                        />

                        {/* Stroke Line */}
                        <path
                          d="M 0 90 Q 20 50, 40 25 T 100 20 L 300 20"
                          fill="none"
                          stroke="#683feb"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>

                    {/* X-axis labels */}
                    <div className="flex justify-between text-[9px] text-gray-400 pt-2 font-medium">
                      <span>May</span>
                      <span>Jun</span>
                      <span>Jul</span>
                      <span>Aug</span>
                      <span>Sep</span>
                      <span>Oct</span>
                      <span>Nov</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action Lists (2 Columns from Screenshot 2) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-8">
            {/* Card 1: Monitoring alerts */}
            <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-gray-900">Monitoring alerts</h3>

              <div className="space-y-3">
                {MONITORING_ALERTS.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 border border-gray-100/60 transition-colors gap-3"
                  >
                    <div className="flex items-start space-x-3 min-w-0">
                      <div
                        className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          alert.severityColor === 'red'
                            ? 'bg-red-50 text-red-500'
                            : 'bg-amber-50 text-amber-500'
                        }`}
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-gray-900 leading-tight">
                          {alert.title}
                        </div>
                        <div className="text-[11px] text-gray-500 truncate mt-0.5">
                          {alert.subtext}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded flex-shrink-0 ${
                        alert.severityColor === 'red'
                          ? 'bg-red-50 text-red-600'
                          : 'bg-amber-50 text-amber-600'
                      }`}
                    >
                      {alert.severity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Awaiting your approval */}
            <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-gray-900">Awaiting your approval</h3>

              <div className="space-y-3">
                {AWAITING_APPROVAL.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 border border-gray-100/60 transition-colors gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-gray-900 leading-tight">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-gray-500 truncate mt-0.5">
                        {item.subtext}
                      </div>
                    </div>

                    <button className="bg-white hover:bg-gray-50 border border-gray-200 text-gray-800 text-xs font-bold px-3 py-1.5 rounded-lg shadow-2xs transition-colors flex-shrink-0">
                      {item.buttonText}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
