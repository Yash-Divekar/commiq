"use client";

import { SignIn } from '@clerk/nextjs';
import { useTheme } from '@/app/providers/ThemeProvider';
import { Moon, Sun } from 'lucide-react';

export default function SignInPage() {
  const { resolvedTheme, mounted, setTheme, theme } = useTheme();

  // Wait for ThemeProvider to load from localStorage
  if (!mounted) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <div className="w-full max-w-md">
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

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark';
    setTheme(newTheme);
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-white dark:bg-[#0a0e12] transition-colors relative">
      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme}
        className="absolute top-6 right-6 p-2.5 rounded-lg bg-gray-100 dark:bg-[#111419] border border-gray-200 dark:border-[#21262d] hover:bg-gray-200 dark:hover:bg-[#161b22] transition-colors"
        aria-label="Toggle theme"
        title={`Current: ${theme}. Click to cycle themes.`}
      >
        {isDark ? (
          <Sun className="w-5 h-5 text-yellow-500" />
        ) : (
          <Moon className="w-5 h-5 text-gray-700" />
        )}
      </button>

      <style>{`
        .dark input::placeholder {
          color: #6b7280 !important;
          opacity: 1 !important;
        }
        .dark .cl-formFieldInput::placeholder {
          color: #6b7280 !important;
          opacity: 1 !important;
        }
      `}</style>
      
      <div className="w-full max-w-md">
        <SignIn
          routing="hash"
          appearance={{
            elements: {
              formButtonPrimary:
                'bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors',
              card: 'bg-white dark:bg-[#111419] border border-gray-200 dark:border-[#21262d] rounded-lg shadow-sm',
              headerTitle: 'text-gray-900 dark:text-[#f5f7fa] text-2xl font-bold',
              headerSubtitle: 'text-gray-600 dark:text-gray-300 text-sm',
              socialButtonsBlockButton:
                'border border-gray-300 dark:border-[#21262d] hover:bg-gray-50 dark:hover:bg-[#161b22] text-gray-900 dark:text-[#f5f7fa]',
              formFieldInput:
                'border border-gray-300 dark:border-[#21262d] bg-white dark:bg-[#0a0e12] text-gray-900 dark:text-[#f5f7fa] rounded-lg',
              formFieldLabel: 'text-gray-700 dark:text-gray-200 text-sm font-medium',
              footerActionLink: 'text-blue-600 dark:text-blue-400 hover:underline',
              dividerLine: 'bg-gray-200 dark:bg-[#21262d]',
              dividerText: 'text-gray-600 dark:text-gray-300',
            },
            variables: {
              colorPrimary: '#2563eb',
              colorText: isDark ? '#f5f7fa' : '#1f2937',
              colorTextSecondary: isDark ? '#d1d5db' : '#6b7280',
              colorBackground: isDark ? '#0a0e12' : '#ffffff',
              colorInputBackground: isDark ? '#0a0e12' : '#ffffff',
              colorInputText: isDark ? '#f5f7fa' : '#1f2937',
            },
          }}
          forceRedirectUrl="/post-login-check"
        />
      </div>
    </div>
  );
}
