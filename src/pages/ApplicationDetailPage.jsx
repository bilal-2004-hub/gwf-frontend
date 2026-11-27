import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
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
  Eye,
  MessageSquare,
  FileEdit,
  UserPlus,
  ArrowLeftRight,
  Lock,
  ArrowLeft,
} from 'lucide-react';
import { SIDEBAR_NAV } from '../data/dashboardData';
import { APPLICATION_DETAIL_DATA } from '../data/applicationDetailData';

export default function ApplicationDetailPage() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('documents');
  const navigate = useNavigate();
  const { id } = useParams();

  const data = APPLICATION_DETAIL_DATA;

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
                <Link to="/applications" className="hover:text-gray-600">Applications</Link>
                <span>&gt;</span>
                <span className="text-gray-600 font-semibold">{data.id}</span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900 tracking-tight leading-none mt-0.5">
                {data.id}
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

        {/* Application Detail Content */}
        <main className="p-4 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Header Title & Status Badges */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                {data.businessName}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {data.id} · {data.applicantName} · {data.location} · {data.submittedDate}
              </p>
            </div>

            {/* Status pills */}
            <div className="flex items-center space-x-2 self-start sm:self-auto">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                <span>{data.status}</span>
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                Priority: {data.priority}
              </span>
            </div>
          </div>

          {/* 3-Column Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Column 1: Left Overview Card (4 cols) */}
            <div className="lg:col-span-4 bg-white rounded-[24px] p-6 border border-gray-100 shadow-sm space-y-5">
              {/* Profile avatar & name */}
              <div className="flex items-center space-x-3 pb-4 border-b border-gray-100">
                <div className="w-10 h-10 rounded-full bg-[#f0edff] text-[#683feb] font-bold text-sm flex items-center justify-center flex-shrink-0">
                  {data.avatar}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{data.applicantName}</h3>
                  <p className="text-xs text-gray-500">
                    {data.category} · {data.industry}
                  </p>
                </div>
              </div>

              {/* Attributes list */}
              <div className="space-y-4 text-xs">
                <div>
                  <div className="text-gray-400 font-medium mb-0.5">Requested</div>
                  <div className="font-extrabold text-gray-900 text-sm">
                    {data.requestedAmount}
                  </div>
                </div>

                <div>
                  <div className="text-gray-400 font-medium mb-0.5">Purpose</div>
                  <div className="font-bold text-gray-900 leading-snug">
                    {data.purpose}
                  </div>
                </div>

                <div>
                  <div className="text-gray-400 font-medium mb-0.5">Preferred structure</div>
                  <div className="font-bold text-gray-900 leading-snug">
                    {data.preferredStructure}
                  </div>
                </div>

                <div>
                  <div className="text-gray-400 font-medium mb-0.5">Fee</div>
                  <div className="font-bold text-gray-900">
                    {data.feeInfo}
                  </div>
                </div>

                <div>
                  <div className="text-gray-400 font-medium mb-0.5">Assigned to</div>
                  <div className="font-bold text-gray-900">
                    {data.assignedTo}
                  </div>
                </div>

                <div>
                  <div className="text-gray-400 font-medium mb-0.5">SLA</div>
                  <div className="font-bold text-gray-900">
                    {data.sla}
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Center Tabs & Document Checklist (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-[24px] p-6 border border-gray-100 shadow-sm space-y-5">
              {/* Tabs row */}
              <div className="flex items-center space-x-5 border-b border-gray-100 pb-3 text-xs font-semibold overflow-x-auto select-none">
                <button
                  onClick={() => setActiveTab('documents')}
                  className={`pb-2 relative whitespace-nowrap transition-colors ${
                    activeTab === 'documents'
                      ? 'text-[#683feb] font-bold'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <span>Documents</span>
                  <span className="ml-1.5 text-[10px] px-1.5 py-0.2 rounded-full bg-purple-50 text-[#683feb] font-bold">
                    6
                  </span>
                  {activeTab === 'documents' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#683feb] rounded-full" />
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('financials')}
                  className={`pb-2 relative whitespace-nowrap transition-colors ${
                    activeTab === 'financials'
                      ? 'text-[#683feb] font-bold'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <span>Financials</span>
                  {activeTab === 'financials' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#683feb] rounded-full" />
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('due-diligence')}
                  className={`pb-2 relative whitespace-nowrap transition-colors ${
                    activeTab === 'due-diligence'
                      ? 'text-[#683feb] font-bold'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <span>Due diligence</span>
                  <span className="ml-1.5 text-[10px] px-1.5 py-0.2 rounded-full bg-gray-100 text-gray-500">
                    0
                  </span>
                  {activeTab === 'due-diligence' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#683feb] rounded-full" />
                  )}
                </button>

                <button
                  onClick={() => setActiveTab('notes')}
                  className={`pb-2 relative whitespace-nowrap transition-colors ${
                    activeTab === 'notes'
                      ? 'text-[#683feb] font-bold'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <span>Internal notes</span>
                  {activeTab === 'notes' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#683feb] rounded-full" />
                  )}
                </button>
              </div>

              {/* Tab Contents: Document Checklist */}
              {activeTab === 'documents' && (
                <div className="space-y-3.5">
                  {data.documents.map((doc) => {
                    const isPending = doc.statusType === 'purple';
                    return (
                      <div
                        key={doc.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl border border-gray-100/90 hover:bg-gray-50/50 transition-colors gap-2.5 sm:gap-3"
                      >
                        <div className="flex items-start space-x-3 min-w-0">
                          <FileText className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-gray-900 leading-tight">
                              {doc.title}
                            </h4>
                            <p className="text-[11px] text-gray-400 truncate mt-0.5">
                              {doc.fileName}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2.5 flex-shrink-0">
                          {isPending ? (
                            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#f0edff] text-[#683feb]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#683feb]" />
                              <span>{doc.status}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                              <span>{doc.status}</span>
                            </span>
                          )}

                          <button
                            disabled={!doc.canReview}
                            className={`inline-flex items-center space-x-1 text-xs font-semibold px-2 py-1 rounded transition-colors ${
                              doc.canReview
                                ? 'text-gray-700 hover:text-[#683feb] hover:bg-purple-50 cursor-pointer'
                                : 'text-gray-400 cursor-not-allowed opacity-70'
                            }`}
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Review</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'financials' && (
                <div className="py-8 text-center text-xs text-gray-400 space-y-2">
                  <FileText className="w-8 h-8 text-gray-300 mx-auto" />
                  <p>Financial overview and balance sheet statements will appear once uploaded.</p>
                </div>
              )}

              {activeTab === 'due-diligence' && (
                <div className="py-8 text-center text-xs text-gray-400 space-y-2">
                  <UserCheck className="w-8 h-8 text-gray-300 mx-auto" />
                  <p>No due diligence reports filed yet for this draft application.</p>
                </div>
              )}

              {activeTab === 'notes' && (
                <div className="space-y-3">
                  <textarea
                    rows={3}
                    placeholder="Add an internal note about this applicant..."
                    className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20"
                  />
                  <button className="bg-[#683feb] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xs">
                    Save note
                  </button>
                </div>
              )}
            </div>

            {/* Column 3: Right Action Cards (3 cols) */}
            <div className="lg:col-span-3 space-y-5">
              {/* Card 1: ACTIONS */}
              <div className="bg-white rounded-[24px] p-5 border border-gray-100 shadow-sm space-y-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  ACTIONS
                </div>

                <div className="space-y-2">
                  <button className="w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-800 hover:bg-gray-50 transition-colors shadow-2xs">
                    <MessageSquare className="w-3.5 h-3.5 text-gray-600" />
                    <span>Request more information</span>
                  </button>

                  <button className="w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-800 hover:bg-gray-50 transition-colors shadow-2xs">
                    <FileEdit className="w-3.5 h-3.5 text-gray-600" />
                    <span>Add internal note</span>
                  </button>

                  <button className="w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-800 hover:bg-gray-50 transition-colors shadow-2xs">
                    <UserPlus className="w-3.5 h-3.5 text-gray-600" />
                    <span>Assign reviewer</span>
                  </button>

                  <button className="w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl bg-[#683feb] hover:bg-[#592ed6] text-white text-xs font-bold transition-all shadow-md shadow-purple-500/20">
                    <ArrowLeftRight className="w-3.5 h-3.5 text-white" />
                    <span>Change status</span>
                  </button>
                </div>
              </div>

              {/* Card 2: NOT PERMITTED FOR ADMINS */}
              <div className="bg-white rounded-[24px] p-5 border border-gray-100 shadow-sm space-y-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  NOT PERMITTED FOR ADMINS
                </div>

                <div className="space-y-2">
                  <button
                    disabled
                    className="w-full flex items-center justify-center space-x-2 px-3 py-2.5 rounded-xl bg-gray-50 text-gray-400 border border-gray-200/60 text-xs font-bold cursor-not-allowed opacity-80"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Verify fee payment</span>
                  </button>

                  <button
                    disabled
                    className="w-full flex items-center justify-center space-x-2 px-3 py-2.5 rounded-xl bg-gray-50 text-gray-400 border border-gray-200/60 text-xs font-bold cursor-not-allowed opacity-80"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Disburse funds</span>
                  </button>
                </div>

                <p className="text-[11px] text-gray-400 leading-relaxed pt-1">
                  Payments and disbursements are recorded by Finance.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Back link */}
          <div className="pt-2">
            <Link
              to="/applications"
              className="inline-flex items-center space-x-1.5 text-xs text-gray-500 hover:text-gray-900 font-semibold transition-colors"
            >
              <span>Back to list</span>
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
