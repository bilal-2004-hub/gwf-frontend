import React, { useState } from 'react';
import { ArrowUpRight, MapPin, Mail, Phone, Clock } from 'lucide-react';
import { CONTACT_DETAILS, SUPPORT_HOURS, CONTACT_TOPICS } from '../data/contactPageData';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    topic: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#f8f9fc] min-h-screen">
      {/* 1. Hero Section (Screenshot 1) */}
      <section className="pt-8 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[36px] md:rounded-[44px] bg-gradient-to-b from-[#683feb] via-[#653aeb] to-[#7c5cf7] text-white pt-16 pb-20 px-6 sm:px-12 text-center overflow-hidden">
            {/* Concentric ripples */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[500px] h-[500px] rounded-full border border-white/10" />
              <div className="absolute w-[700px] h-[700px] rounded-full border border-white/10" />
              <div className="absolute w-[900px] h-[900px] rounded-full border border-white/[0.07]" />
            </div>

            {/* Pill Tag */}
            <div className="relative inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-white/95 mb-6 border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-200"></span>
              <span>CONTACT</span>
            </div>

            {/* Headline */}
            <h1 className="relative text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto leading-[1.15] mb-5">
              Talk to the{' '}
              <span className="italic font-serif font-normal text-purple-200">GWF</span>{' '}
              team
            </h1>

            {/* Subtitle */}
            <p className="relative text-base sm:text-lg text-purple-100 max-w-xl mx-auto font-normal leading-relaxed">
              Questions about applying, investing or fees? Send us a message and a real person will reply.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Main Content Grid (Screenshot 2) */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Send a message Form Card */}
          <div className="lg:col-span-7 bg-white rounded-[32px] p-6 sm:p-10 border border-gray-100 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mb-8">
              Send a message
            </h2>

            {submitted ? (
              <div className="bg-purple-50 border border-purple-100 rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-[#683feb] text-white rounded-full flex items-center justify-center mx-auto mb-3">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Message received</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Thank you, {formData.fullName || 'there'}. Our team will review your message and reply soon.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ fullName: '', email: '', phone: '', topic: '', message: '' });
                  }}
                  className="text-xs font-semibold text-[#683feb] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold text-gray-900 mb-2">
                      Full name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder=""
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-gray-900 mb-2">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder=""
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-gray-900 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder=""
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors"
                    />
                    <span className="block text-[11px] text-gray-400 mt-1">Optional</span>
                  </div>

                  {/* Topic */}
                  <div>
                    <label className="block text-xs font-bold text-gray-900 mb-2">
                      Topic <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="topic"
                      required
                      value={formData.topic}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors"
                    >
                      <option value="">Select an option</option>
                      {CONTACT_TOPICS.map((top) => (
                        <option key={top} value={top}>
                          {top}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-gray-900 mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder=""
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Disclaimer */}
                <p className="text-xs text-gray-400">
                  Do not include CNIC numbers or bank details in this form.
                </p>

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 bg-[#683feb] hover:bg-[#592ed6] active:scale-95 text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-md shadow-purple-500/20 transition-all group"
                  >
                    <span>Send message</span>
                    <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#683feb]" />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: 3 Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Card 1: Contact details */}
            <div className="bg-white rounded-[24px] p-6 sm:p-7 border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-[#111827]">
                Contact details
              </h3>
              
              <div className="space-y-3.5 text-xs text-gray-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#683feb] flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{CONTACT_DETAILS.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#683feb] flex-shrink-0" />
                  <a href={`mailto:${CONTACT_DETAILS.email}`} className="hover:text-[#683feb] transition-colors">
                    {CONTACT_DETAILS.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#683feb] flex-shrink-0" />
                  <span>{CONTACT_DETAILS.phone}</span>
                </div>
              </div>
            </div>

            {/* Card 2: Support hours */}
            <div className="bg-white rounded-[24px] p-6 sm:p-7 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-[#683feb]" />
                <h3 className="text-base font-extrabold text-[#111827]">
                  Support hours
                </h3>
              </div>

              <div className="space-y-2.5 text-xs">
                {SUPPORT_HOURS.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-0.5 text-gray-600">
                    <span className="font-medium text-gray-700">{item.days}</span>
                    <span className={item.isClosed ? 'font-bold text-gray-900' : 'font-medium text-gray-900'}>
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 3: Stylized Map Graphic */}
            <div className="bg-[#ede9fe]/60 border border-purple-200/50 rounded-[24px] p-6 h-[220px] relative overflow-hidden flex flex-col justify-between shadow-sm">
              {/* Abstract decorative road lines */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Diagonal primary road */}
                <div className="absolute top-1/2 left-[-20%] w-[140%] h-8 bg-white/90 transform -rotate-6 shadow-sm"></div>
                {/* Crossing secondary road */}
                <div className="absolute top-[-20%] left-1/2 w-7 h-[140%] bg-white/90 transform rotate-12 shadow-sm"></div>
              </div>

              {/* Pin marker in intersection */}
              <div className="relative z-10 flex-1 flex items-center justify-center">
                <div className="relative">
                  <div className="w-11 h-11 rounded-full bg-[#683feb] flex items-center justify-center text-white shadow-xl shadow-purple-600/30 ring-4 ring-white">
                    <MapPin className="w-5 h-5 fill-white" />
                  </div>
                </div>
              </div>

              {/* Bottom pill label */}
              <div className="relative z-10 flex justify-center">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-semibold text-gray-800 shadow-sm border border-gray-100">
                  Map placeholder · Gulberg III, Lahore
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
