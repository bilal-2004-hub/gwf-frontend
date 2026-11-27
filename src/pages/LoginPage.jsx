import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Lock, Mail, ShieldCheck, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('kamran.ali@gwf.demo');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 400);
  };

  const handleQuickDemoLogin = () => {
    setLoading(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorative glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        {/* Back to website button */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-gray-500 hover:text-[#683feb] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Homepage</span>
          </Link>
        </div>

        {/* Brand Logo & Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#683feb] to-[#8d69fa] items-center justify-center text-white shadow-lg shadow-purple-500/30">
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 19h4v-7H4v7zm6 0h4v-11h-4v11zm6 0h4V3h-4v16z" />
            </svg>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
            Sign in to GWF
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-xs mx-auto">
            Access your Super Admin workspace to manage applications, capital and deals.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white py-8 px-6 sm:px-10 shadow-xl shadow-purple-500/5 rounded-[32px] border border-gray-100 space-y-6">
          {/* Quick Demo Credentials Pill */}
          <div className="bg-purple-50/70 border border-purple-100 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-[#683feb]">
              <ShieldCheck className="w-4 h-4" />
              <span>Demo Super Admin Access</span>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              Click below to immediately log in as <strong>Kamran Ali (Super Admin)</strong> and preview the workspace.
            </p>
            <button
              type="button"
              onClick={handleQuickDemoLogin}
              disabled={loading}
              className="w-full mt-2 inline-flex items-center justify-center space-x-2 bg-[#683feb] hover:bg-[#592ed6] active:scale-[0.99] text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-md shadow-purple-500/20 transition-all"
            >
              <span>{loading ? 'Accessing workspace...' : 'Open Demo Dashboard'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200/80" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-gray-400 font-medium uppercase tracking-wider text-[10px]">
                Or enter credentials
              </span>
            </div>
          </div>

          {/* Regular Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#683feb]/20 focus:border-[#683feb] transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center space-x-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-gray-300 text-[#683feb] focus:ring-[#683feb]"
                />
                <span className="text-gray-600">Remember this device</span>
              </label>

              <button type="button" className="font-semibold text-[#683feb] hover:underline">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-gray-900 hover:bg-black text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2"
            >
              <span>{loading ? 'Authenticating...' : 'Sign in'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-2 text-center">
            <p className="text-xs text-gray-500">
              Need a new account?{' '}
              <Link to="/apply" className="font-bold text-[#683feb] hover:underline">
                Apply for Funding
              </Link>{' '}
              or{' '}
              <Link to="/invest" className="font-bold text-[#683feb] hover:underline">
                Register as Investor
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
