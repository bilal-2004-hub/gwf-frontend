import React, { useState, useMemo } from 'react';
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
  Menu,
  X,
  ChevronRight,
  LogOut,
  ExternalLink,
  ChevronDown,
  ArrowUpDown,
  ShieldCheck,
  AlertCircle,
  Clock,
  Phone,
  Mail,
  Building,
  User,
  CheckCircle2,
} from 'lucide-react';
import { SIDEBAR_NAV } from '../data/dashboardData';
import { INVESTORS_DATA } from '../data/investorsData';

export default function InvestorsPage() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [topSearchQuery, setTopSearchQuery] = useState('');
  const [filterSearch, setFilterSearch] = useState('');
  const [kycFilter, setKycFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' | 'desc'
  const [selectedInvestor, setSelectedInvestor] = useState(null);
  const [pageSize, setPageSize] = useState(8);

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

  // Helper for rendering status pills matching design
  const renderStatusPill = (statusText, type) => {
    switch (type) {
      case 'green':
        return (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>{statusText}</span>
          </span>
        );
      case 'purple':
        return (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#f0edff] text-[#683feb]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]" />
            <span>{statusText}</span>
          </span>
        );
      case 'amber':
        return (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span>{statusText}</span>
          </span>
        );
      case 'gray':
      default:
        return (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
            <span>{statusText}</span>
          </span>
        );
    }
  };

  // Toggle sorting
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Filter and sort investors
  const filteredInvestors = useMemo(() => {
    return INVESTORS_DATA.filter((inv) => {
      // Search matching name, location, preferences, or id
      const matchesSearch =
        inv.name.toLowerCase().includes(filterSearch.toLowerCase()) ||
        inv.location.toLowerCase().includes(filterSearch.toLowerCase()) ||
        inv.preferences.toLowerCase().includes(filterSearch.toLowerCase()) ||
        inv.id.toLowerCase().includes(filterSearch.toLowerCase());

      // KYC filter
      const matchesKyc =
        kycFilter === 'All' || inv.kyc.toLowerCase() === kycFilter.toLowerCase();

      // Type filter
      const matchesType =
        typeFilter === 'All' || inv.type.toLowerCase() === typeFilter.toLowerCase();

      return matchesSearch && matchesKyc && matchesType;
    }).sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (sortField === 'capital') {
        aVal = a.capitalAmount;
        bVal = b.capitalAmount;
      }

      if (typeof aVal === 'string') {
        return sortOrder === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
    });
  }, [filterSearch, kycFilter, typeFilter, sortField, sortOrder]);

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
                {sec.items.map((item) => {
                  const isItemActive = item.id === 'investors';
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        if (item.id === 'dashboard') navigate('/dashboard');
                        if (item.id === 'applications') navigate('/applications');
                        if (item.id === 'investors') navigate('/investors');
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                        isItemActive
                          ? 'bg-[#f0edff] text-[#683feb] shadow-xs'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <span className={isItemActive ? 'text-[#683feb]' : 'text-gray-400'}>
                          {renderSidebarIcon(item.icon)}
                        </span>
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${
                            isItemActive
                              ? 'bg-[#683feb] text-white'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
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
                  {sec.items.map((item) => {
                    const isItemActive = item.id === 'investors';
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setMobileSidebarOpen(false);
                          if (item.id === 'dashboard') navigate('/dashboard');
                          if (item.id === 'applications') navigate('/applications');
                          if (item.id === 'investors') navigate('/investors');
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold ${
                          isItemActive
                            ? 'bg-[#f0edff] text-[#683feb]'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          {renderSidebarIcon(item.icon)}
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span
                            className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center ${
                              isItemActive
                                ? 'bg-[#683feb] text-white'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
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
                <Link to="/dashboard" className="hover:text-gray-600">GWF</Link>
                <span>&gt;</span>
                <Link to="/dashboard" className="hover:text-gray-600">Super Admin</Link>
                <span>&gt;</span>
                <span className="text-gray-600 font-semibold">Investors</span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900 tracking-tight leading-none mt-0.5">
                Investors
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search Input */}
            <div className="relative hidden md:block w-64 lg:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={topSearchQuery}
                onChange={(e) => setTopSearchQuery(e.target.value)}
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

        {/* Investors Page Body */}
        <main className="p-4 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Header Title & Subtitle */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Investors
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">
              Verification, preferences, restrictions and participation.
            </p>
          </div>

          {/* Main Card Container */}
          <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden">
            {/* Top Filter Bar */}
            <div className="p-4 sm:p-5 border-b border-gray-100 flex flex-wrap items-center gap-3">
              {/* Search input */}
              <div className="relative flex-1 min-w-full sm:min-w-[220px] max-w-md">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={filterSearch}
                  onChange={(e) => setFilterSearch(e.target.value)}
                  placeholder="Search"
                  className="w-full bg-white border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors"
                />
              </div>

              {/* KYC Dropdown Filter */}
              <div className="relative min-w-[140px]">
                <select
                  value={kycFilter}
                  onChange={(e) => setKycFilter(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-xl px-3.5 py-2 pr-8 text-xs font-semibold text-gray-700 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 cursor-pointer"
                >
                  <option value="All">KYC: All</option>
                  <option value="Verified">KYC: Verified</option>
                  <option value="Under verification">KYC: Under verification</option>
                  <option value="Needs information">KYC: Needs information</option>
                  <option value="Not started">KYC: Not started</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Type Dropdown Filter */}
              <div className="relative min-w-[130px]">
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-xl px-3.5 py-2 pr-8 text-xs font-semibold text-gray-700 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 cursor-pointer"
                >
                  <option value="All">Type: All</option>
                  <option value="Individual">Type: Individual</option>
                  <option value="Entity">Type: Entity</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-500 uppercase tracking-wider bg-gray-50/40">
                    <th
                      onClick={() => handleSort('name')}
                      className="py-3.5 px-5 cursor-pointer hover:text-gray-900 select-none"
                    >
                      <div className="flex items-center space-x-1">
                        <span>Investor</span>
                        <ArrowUpDown className="w-3 h-3 text-gray-400" />
                      </div>
                    </th>
                    <th
                      onClick={() => handleSort('kyc')}
                      className="py-3.5 px-4 cursor-pointer hover:text-gray-900 select-none"
                    >
                      <div className="flex items-center space-x-1">
                        <span>KYC</span>
                        <ArrowUpDown className="w-3 h-3 text-gray-400" />
                      </div>
                    </th>
                    <th className="py-3.5 px-4">Source of funds</th>
                    <th className="py-3.5 px-4">Preferences</th>
                    <th
                      onClick={() => handleSort('capital')}
                      className="py-3.5 px-4 cursor-pointer hover:text-gray-900 select-none"
                    >
                      <div className="flex items-center space-x-1">
                        <ArrowUpDown className="w-3 h-3 text-gray-400 mr-0.5" />
                        <span>Capital indication</span>
                      </div>
                    </th>
                    <th className="py-3.5 px-4">Active deals</th>
                    <th className="py-3.5 px-4">Fee status</th>
                    <th className="py-3.5 px-4">Risk ack.</th>
                    <th className="py-3.5 px-5">Restrictions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 text-xs">
                  {filteredInvestors.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="py-12 text-center text-gray-400 text-xs font-medium">
                        No investors match your search and filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredInvestors.map((inv) => (
                      <tr
                        key={inv.id}
                        onClick={() => setSelectedInvestor(inv)}
                        className="hover:bg-purple-50/30 transition-colors cursor-pointer group"
                      >
                        {/* Investor with Avatar, Name & Location */}
                        <td className="py-4 px-5">
                          <div className="flex items-center space-x-3">
                            <div className="w-9 h-9 rounded-full bg-[#f0edff] text-[#683feb] font-bold text-xs flex items-center justify-center flex-shrink-0 group-hover:bg-[#683feb] group-hover:text-white transition-colors">
                              {inv.avatar}
                            </div>
                            <div>
                              <div className="font-extrabold text-gray-900 text-xs leading-snug group-hover:text-[#683feb] transition-colors">
                                {inv.name}
                              </div>
                              <div className="text-[11px] text-gray-400 font-medium">
                                {inv.type} · {inv.location}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* KYC */}
                        <td className="py-4 px-4 whitespace-nowrap">
                          {renderStatusPill(inv.kyc, inv.kycStatusType)}
                        </td>

                        {/* Source of Funds */}
                        <td className="py-4 px-4 whitespace-nowrap">
                          {renderStatusPill(inv.sourceOfFunds, inv.sourceOfFundsStatusType)}
                        </td>

                        {/* Preferences */}
                        <td className="py-4 px-4 font-medium text-gray-700 whitespace-nowrap">
                          {inv.preferences}
                        </td>

                        {/* Capital indication */}
                        <td className="py-4 px-4 font-bold text-gray-900 whitespace-nowrap">
                          {inv.capitalIndication}
                        </td>

                        {/* Active deals */}
                        <td className="py-4 px-4 font-semibold text-gray-800 whitespace-nowrap">
                          {inv.activeDeals}
                        </td>

                        {/* Fee status */}
                        <td className="py-4 px-4 text-gray-400 font-medium whitespace-nowrap">
                          {inv.feeStatus}
                        </td>

                        {/* Risk ack. */}
                        <td className="py-4 px-4 whitespace-nowrap">
                          {renderStatusPill(inv.riskAck, inv.riskAckStatusType)}
                        </td>

                        {/* Restrictions / Residence */}
                        <td className="py-4 px-5 whitespace-nowrap">
                          <div className="text-gray-600 font-medium text-[11px]">
                            {inv.restrictions}
                          </div>
                          <div className="text-[10px] text-gray-400">
                            {inv.name}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer matching screenshot */}
            <div className="p-4 sm:p-5 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500 font-medium">
              {/* Page selector */}
              <div className="flex items-center space-x-1.5">
                <button className="w-7 h-7 rounded-lg bg-black text-white text-xs font-bold flex items-center justify-center shadow-xs">
                  1
                </button>
              </div>

              {/* Range & Show dropdown */}
              <div className="flex items-center space-x-4">
                <span>1–{filteredInvestors.length} of {INVESTORS_DATA.length}</span>
                <div className="flex items-center space-x-1.5">
                  <span className="text-gray-400">Show</span>
                  <div className="relative">
                    <select
                      value={pageSize}
                      onChange={(e) => setPageSize(Number(e.target.value))}
                      className="appearance-none bg-white border border-gray-200 rounded-lg px-2.5 py-1 pr-6 text-xs font-semibold text-gray-700 cursor-pointer focus:outline-none"
                    >
                      <option value={6}>6</option>
                      <option value={8}>8</option>
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                    </select>
                    <ChevronDown className="w-3 h-3 text-gray-400 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* ─── INVESTOR DETAIL MODAL / DRAWER ─── */}
      {selectedInvestor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-gray-900/50 backdrop-blur-xs transition-opacity"
            onClick={() => setSelectedInvestor(null)}
          />

          <div className="relative bg-white rounded-[24px] max-w-lg w-full p-6 shadow-2xl z-10 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="flex items-start justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center space-x-3.5">
                <div className="w-12 h-12 rounded-full bg-[#f0edff] text-[#683feb] font-extrabold text-base flex items-center justify-center shadow-xs">
                  {selectedInvestor.avatar}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-gray-900">
                    {selectedInvestor.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">
                    {selectedInvestor.id} · {selectedInvestor.type} · {selectedInvestor.location}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedInvestor(null)}
                className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center">
              <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                <div className="text-[10px] text-gray-400 font-bold uppercase">KYC Status</div>
                <div className="mt-1 font-bold text-xs">{selectedInvestor.kyc}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                <div className="text-[10px] text-gray-400 font-bold uppercase">Source of Funds</div>
                <div className="mt-1 font-bold text-xs">{selectedInvestor.sourceOfFunds}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
                <div className="text-[10px] text-gray-400 font-bold uppercase">Active Deals</div>
                <div className="mt-1 font-bold text-xs text-[#683feb]">{selectedInvestor.activeDeals}</div>
              </div>
            </div>

            {/* Investor Details List */}
            <div className="space-y-3 text-xs divide-y divide-gray-100/80">
              <div className="pt-2 flex justify-between">
                <span className="text-gray-400">Capital Indication</span>
                <span className="font-extrabold text-gray-900">{selectedInvestor.capitalIndication}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-gray-400">Target Preferences</span>
                <span className="font-bold text-gray-900">{selectedInvestor.preferences || '—'}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-gray-400">Risk Disclosure Ack.</span>
                <span className="font-bold text-gray-900">{selectedInvestor.riskAck}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-gray-400">Restrictions</span>
                <span className="font-bold text-gray-900">{selectedInvestor.restrictions}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-gray-400">Contact Email</span>
                <span className="font-medium text-gray-800">{selectedInvestor.email}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-gray-400">Phone / NTN</span>
                <span className="font-medium text-gray-800">{selectedInvestor.phone} · {selectedInvestor.taxId}</span>
              </div>
            </div>

            {/* Assigned Deals section if any */}
            {selectedInvestor.assignedDeals && selectedInvestor.assignedDeals.length > 0 && (
              <div className="pt-2 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Active Platform Allocations
                </div>
                <div className="space-y-1.5">
                  {selectedInvestor.assignedDeals.map((deal) => (
                    <div
                      key={deal.id}
                      className="p-2.5 rounded-xl border border-gray-100 bg-gray-50/60 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-bold text-gray-900">{deal.name}</span>
                        <span className="text-gray-400 text-[11px] ml-1.5">({deal.id})</span>
                      </div>
                      <span className="font-bold text-[#683feb]">{deal.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="pt-3 flex items-center justify-end space-x-2.5 border-t border-gray-100">
              <button
                onClick={() => setSelectedInvestor(null)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Verification review opened for ${selectedInvestor.name}`);
                  setSelectedInvestor(null);
                }}
                className="px-4 py-2 rounded-xl bg-[#683feb] hover:bg-[#592ed6] text-white text-xs font-bold transition-all shadow-md shadow-purple-500/20"
              >
                Review Verification
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
