'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSignIn } from '@clerk/nextjs';
import { useTheme } from '@/app/providers/ThemeProvider';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const { resolvedTheme, mounted } = useTheme();
  const { signIn } = useSignIn();

  if (!mounted) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <div className="w-full max-w-md px-4">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-10 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  const isDark = resolvedTheme === 'dark';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Use Clerk's signIn to create a password reset flow
      const result = await signIn?.create({
        strategy: 'reset_password_email_code',
        identifier: email,
      });

      if (result?.status === 'needs_new_password') {
        setSubmitted(true);
      }
    } catch (err: any) {
      setError(
        err?.errors?.[0]?.message || 'An error occurred. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-white dark:bg-[#0a0e12] transition-colors">
      <div className="w-full max-w-md px-4">
        <div className="bg-white dark:bg-[#111419] border border-gray-200 dark:border-[#21262d] rounded-lg shadow-sm p-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-[#f5f7fa] mb-2">
            Reset Password
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
            {submitted
              ? 'Check your email for password reset instructions'
              : 'Enter your email address and we will send you a link to reset your password'}
          </p>

          {submitted ? (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-lg">
                <p className="text-emerald-700 dark:text-emerald-300 text-sm">
                  Check your email for password reset instructions. If you don't see an email,
                  please check your spam folder.
                </p>
              </div>
              <div className="flex gap-3">
                <Link
                  href="/sign-in"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-center"
                >
                  Back to Sign In
                </Link>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setEmail('');
                  }}
                  className="flex-1 border border-gray-300 dark:border-[#21262d] hover:bg-gray-50 dark:hover:bg-[#161b22] text-gray-900 dark:text-[#f5f7fa] font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Try Another Email
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-lg">
                  <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-[#21262d] bg-white dark:bg-[#0a0e12] text-gray-900 dark:text-[#f5f7fa] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !email}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>

              <div className="text-center">
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Remember your password?{' '}
                  <Link
                    href="/sign-in"
                    className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    Back to Sign In
                  </Link>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
