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
  Kanban,
  List as ListIcon,
  ChevronDown,
  ArrowUpDown,
  ChevronLeft,
} from 'lucide-react';
import { SIDEBAR_NAV } from '../data/dashboardData';
import {
  APPLICATIONS_DATA,
  APPLICATION_STATUS_OPTIONS,
  APPLICATION_TYPE_OPTIONS,
  APPLICATION_ASSIGNEE_OPTIONS,
} from '../data/applicationsData';

export default function ApplicationsPage() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [assigneeFilter, setAssigneeFilter] = useState('All');
  const [viewMode, setViewMode] = useState('list');
  const [selectedRows, setSelectedRows] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  // Filter applications
  const filteredApplications = useMemo(() => {
    return APPLICATIONS_DATA.filter((app) => {
      const matchesSearch =
        searchQuery === '' ||
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.applicant.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.id.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === 'All' || app.status.toLowerCase() === statusFilter.toLowerCase();

      const matchesType =
        typeFilter === 'All' || app.type.toLowerCase() === typeFilter.toLowerCase();

      const matchesAssignee =
        assigneeFilter === 'All' ||
        app.assignee.toLowerCase() === assigneeFilter.toLowerCase();

      return matchesSearch && matchesStatus && matchesType && matchesAssignee;
    });
  }, [searchQuery, statusFilter, typeFilter, assigneeFilter]);

  const toggleSelectAll = () => {
    if (selectedRows.length === filteredApplications.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredApplications.map((app) => app.id));
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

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

  const renderStatusBadge = (status, statusType) => {
    let style = 'bg-gray-100 text-gray-700';
    let dotStyle = 'bg-gray-400';

    if (statusType === 'purple') {
      style = 'bg-[#f0edff] text-[#683feb] font-semibold';
      dotStyle = 'bg-[#683feb]';
    } else if (statusType === 'amber') {
      style = 'bg-amber-50 text-amber-700 font-semibold border border-amber-100/60';
      dotStyle = 'bg-amber-500';
    }

    return (
      <span className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap ${style}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${dotStyle}`} />
        <span>{status}</span>
      </span>
    );
  };

  const renderFeeBadge = (fee, feeType) => {
    let style = 'bg-gray-100 text-gray-600';
    let dotStyle = 'bg-gray-400';

    if (feeType === 'paid') {
      style = 'bg-emerald-50 text-emerald-700 font-semibold border border-emerald-100/60';
      dotStyle = 'bg-emerald-500';
    } else if (feeType === 'amber') {
      style = 'bg-amber-50 text-amber-700 font-semibold border border-amber-100/60';
      dotStyle = 'bg-amber-500';
    }

    return (
      <span className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap ${style}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${dotStyle}`} />
        <span>{fee}</span>
      </span>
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
                {sec.items.map((item) => {
                  const isItemActive = item.id === 'applications';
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
                    const isItemActive = item.id === 'applications';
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
                <span className="text-gray-600 font-semibold">Applications</span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900 tracking-tight leading-none mt-0.5">
                Applications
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

        {/* Applications Main Content */}
        <main className="p-4 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Page Heading & View Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                Applications
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl leading-relaxed">
                Manage the full workflow: assignment, duplicates, documents, status changes, information requests and history.
              </p>
            </div>

            {/* View switcher: List vs Kanban */}
            <div className="bg-[#f9fafb] border border-gray-200/90 rounded-2xl p-1 inline-flex items-center gap-1 shadow-2xs self-start sm:self-auto select-none">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  viewMode === 'list'
                    ? 'bg-[#0f1115] text-white shadow-xs'
                    : 'text-[#4b5563] hover:text-gray-900'
                }`}
              >
                {/* 3 bullet dots + 3 lines icon */}
                <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="2.5" cy="4" r="1.1" />
                  <circle cx="2.5" cy="8" r="1.1" />
                  <circle cx="2.5" cy="12" r="1.1" />
                  <rect x="5.5" y="3.25" width="8" height="1.5" rx="0.75" />
                  <rect x="5.5" y="7.25" width="8" height="1.5" rx="0.75" />
                  <rect x="5.5" y="11.25" width="8" height="1.5" rx="0.75" />
                </svg>
                <span>List</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('kanban')}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  viewMode === 'kanban'
                    ? 'bg-[#0f1115] text-white shadow-xs'
                    : 'text-[#4b5563] hover:text-gray-900'
                }`}
              >
                {/* 3 column outline board icon */}
                <svg
                  className="w-3.5 h-3.5 flex-shrink-0"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="12" height="12" rx="2.5" />
                  <line x1="6" y1="2" x2="6" y2="14" />
                  <line x1="10" y1="2" x2="10" y2="14" />
                </svg>
                <span>Kanban</span>
              </button>
            </div>
          </div>

          {/* Main Card with Filter Bar & Table */}
          <div className="bg-white rounded-[24px] border border-gray-200/80 shadow-xs overflow-hidden">
            {/* Filters Bar */}
            <div className="p-4 sm:p-5 border-b border-gray-100 flex flex-wrap items-center gap-3">
              {/* Search Filter */}
              <div className="relative flex-1 min-w-full sm:min-w-[260px]">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search"
                  className="w-full bg-white border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors"
                />
              </div>

              {/* Status Filter */}
              <div className="relative min-w-[130px]">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-xl px-3.5 py-2 pr-8 text-xs font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors cursor-pointer"
                >
                  {APPLICATION_STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      Status: {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Type Filter */}
              <div className="relative min-w-[130px]">
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-xl px-3.5 py-2 pr-8 text-xs font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors cursor-pointer"
                >
                  {APPLICATION_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      Type: {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Assignee Filter */}
              <div className="relative min-w-[130px]">
                <select
                  value={assigneeFilter}
                  onChange={(e) => setAssigneeFilter(e.target.value)}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-xl px-3.5 py-2 pr-8 text-xs font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors cursor-pointer"
                >
                  {APPLICATION_ASSIGNEE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      Assignee: {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {viewMode === 'list' ? (
              <>
                {/* Applications Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/50 text-[11px] font-bold text-gray-500 select-none">
                        <th className="py-3 pl-5 pr-2 w-10">
                          <input
                            type="checkbox"
                            checked={
                              filteredApplications.length > 0 &&
                              selectedRows.length === filteredApplications.length
                            }
                            onChange={toggleSelectAll}
                            className="rounded border-gray-300 text-[#683feb] focus:ring-[#683feb] cursor-pointer"
                          />
                        </th>
                        <th className="py-3 px-3">
                          <div className="flex items-center space-x-1 cursor-pointer hover:text-gray-900">
                            <span>Application</span>
                            <ArrowUpDown className="w-3 h-3 text-gray-400" />
                          </div>
                        </th>
                        <th className="py-3 px-3">
                          <div className="flex items-center space-x-1 cursor-pointer hover:text-gray-900">
                            <span>Type</span>
                            <ArrowUpDown className="w-3 h-3 text-gray-400" />
                          </div>
                        </th>
                        <th className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end space-x-1 cursor-pointer hover:text-gray-900">
                            <ArrowUpDown className="w-3 h-3 text-gray-400" />
                            <span>Amount</span>
                          </div>
                        </th>
                        <th className="py-3 px-3">
                          <div className="flex items-center space-x-1 cursor-pointer hover:text-gray-900">
                            <span>Status</span>
                            <ArrowUpDown className="w-3 h-3 text-gray-400" />
                          </div>
                        </th>
                        <th className="py-3 px-3">Fee</th>
                        <th className="py-3 px-3">Assignee</th>
                        <th className="py-3 px-3">Flags</th>
                        <th className="py-3 pr-5 pl-3">Updated</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100 text-xs">
                      {filteredApplications.map((app) => {
                        const isSelected = selectedRows.includes(app.id);
                        return (
                          <tr
                            key={app.id}
                            className={`hover:bg-purple-50/30 transition-colors ${
                              isSelected ? 'bg-purple-50/40' : ''
                            }`}
                          >
                            {/* Checkbox */}
                            <td className="py-4 pl-5 pr-2">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleSelectRow(app.id)}
                                className="rounded border-gray-300 text-[#683feb] focus:ring-[#683feb] cursor-pointer"
                              />
                            </td>

                            {/* Application (Avatar, Name, ID, Applicant) */}
                            <td
                              onClick={() => navigate(`/applications/${app.id}`)}
                              className="py-4 px-3 cursor-pointer group"
                            >
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-full bg-[#f0edff] text-[#683feb] font-bold text-xs flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                                  {app.avatar}
                                </div>
                                <div className="min-w-0">
                                  <div className="font-bold text-gray-900 leading-tight truncate group-hover:text-[#683feb] transition-colors">
                                    {app.name}
                                  </div>
                                  <div className="text-[11px] text-gray-400 truncate mt-0.5">
                                    {app.id} · {app.applicant}
                                  </div>
                                </div>
                              </div>
                            </td>

                            {/* Type */}
                            <td className="py-4 px-3 font-medium text-gray-600 whitespace-nowrap">
                              {app.type}
                            </td>

                            {/* Amount */}
                            <td className="py-4 px-3 text-right font-bold text-gray-900 whitespace-nowrap">
                              {app.amount}
                            </td>

                            {/* Status */}
                            <td className="py-4 px-3">
                              {renderStatusBadge(app.status, app.statusType)}
                            </td>

                            {/* Fee */}
                            <td className="py-4 px-3">
                              {renderFeeBadge(app.fee, app.feeType)}
                            </td>

                            {/* Assignee */}
                            <td className="py-4 px-3 whitespace-nowrap">
                              <span
                                className={
                                  app.assignee === 'Unassigned'
                                    ? 'text-gray-400'
                                    : 'font-medium text-gray-800'
                                }
                              >
                                {app.assignee}
                              </span>
                            </td>

                            {/* Flags */}
                            <td className="py-4 px-3 whitespace-nowrap">
                              {app.isFlagged ? (
                                <span className="text-amber-600 font-bold text-[11px]">
                                  {app.flags}
                                </span>
                              ) : (
                                <span className="text-gray-400">{app.flags}</span>
                              )}
                            </td>

                            {/* Updated */}
                            <td className="py-4 pr-5 pl-3 whitespace-nowrap text-gray-500 font-medium">
                              {app.updated}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Footer */}
                <div className="p-4 sm:p-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4 select-none text-xs text-gray-500">
                  {/* Page numbers */}
                  <div className="flex items-center space-x-1.5">
                    <button
                      disabled={currentPage === 1}
                      className="p-1 rounded text-gray-400 hover:text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setCurrentPage(1)}
                      className={`w-7 h-7 rounded-md font-bold text-xs flex items-center justify-center transition-all ${
                        currentPage === 1
                          ? 'bg-[#111827] text-white'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      1
                    </button>
                    <button
                      onClick={() => setCurrentPage(2)}
                      className={`w-7 h-7 rounded-md font-bold text-xs flex items-center justify-center transition-all ${
                        currentPage === 2
                          ? 'bg-[#111827] text-white'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      2
                    </button>
                    <button
                      disabled={currentPage === 2}
                      className="p-1 rounded text-gray-400 hover:text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Range & Show items */}
                  <div className="flex items-center space-x-4">
                    <span>1–10 of 16</span>
                    <div className="flex items-center space-x-1.5">
                      <span className="text-gray-400">Show</span>
                      <div className="relative">
                        <select
                          defaultValue="10"
                          className="appearance-none bg-white border border-gray-200 rounded-lg pl-2.5 pr-6 py-1 text-xs font-semibold text-gray-800 focus:outline-none cursor-pointer"
                        >
                          <option value="10">10</option>
                          <option value="25">25</option>
                          <option value="50">50</option>
                        </select>
                        <ChevronDown className="w-3 h-3 text-gray-400 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* Kanban View */
              <div className="p-5 overflow-x-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 min-w-[840px]">
                  {[
                    {
                      title: 'Draft & Intake',
                      items: filteredApplications.filter((a) => ['Draft', 'Fee Pending'].includes(a.status)),
                      headerColor: 'bg-gray-100 text-gray-700',
                    },
                    {
                      title: 'Under Review',
                      items: filteredApplications.filter((a) => ['Fee Paid', 'Initial Review', 'Due Diligence'].includes(a.status)),
                      headerColor: 'bg-purple-100/70 text-[#683feb]',
                    },
                    {
                      title: 'Action Needed',
                      items: filteredApplications.filter((a) => a.status === 'More Information Required'),
                      headerColor: 'bg-amber-100 text-amber-700',
                    },
                    {
                      title: 'Decision & Active',
                      items: filteredApplications.filter((a) => ['Applicant Decision', 'Active Monitoring'].includes(a.status)),
                      headerColor: 'bg-emerald-100 text-emerald-700',
                    },
                  ].map((column) => (
                    <div key={column.title} className="bg-gray-50/70 rounded-2xl p-3.5 space-y-3 border border-gray-100">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-xs font-extrabold text-gray-800">{column.title}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${column.headerColor}`}>
                          {column.items.length}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {column.items.map((app) => (
                          <div
                            key={app.id}
                            onClick={() => navigate(`/applications/${app.id}`)}
                            className="bg-white rounded-xl p-3.5 border border-gray-200/80 shadow-2xs hover:shadow-sm transition-all space-y-2.5 cursor-pointer hover:border-[#683feb]/40"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h4 className="font-bold text-xs text-gray-900 leading-tight truncate">
                                  {app.name}
                                </h4>
                                <p className="text-[10px] text-gray-400 truncate mt-0.5">
                                  {app.id} · {app.applicant}
                                </p>
                              </div>
                              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                                {app.type}
                              </span>
                            </div>

                            <div className="text-xs font-extrabold text-gray-900">{app.amount}</div>

                            <div className="flex items-center justify-between pt-1 border-t border-gray-100 text-[10px]">
                              {renderStatusBadge(app.status, app.statusType)}
                              <span className="text-gray-400 font-medium">{app.updated}</span>
                            </div>
                          </div>
                        ))}
                        {column.items.length === 0 && (
                          <div className="text-center py-8 text-xs text-gray-400 border border-dashed border-gray-200 rounded-xl">
                            No applications
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
