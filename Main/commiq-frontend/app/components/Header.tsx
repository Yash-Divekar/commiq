"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { useTheme } from "@/app/providers/ThemeProvider";


const Header: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <header className="w-full h-auto md:h-(--header-height) shadow-md flex flex-col md:flex-row items-center justify-between px-3 md:px-6 py-2 md:py-0 bg-white dark:bg-[#111419] backdrop-blur-sm border-b border-gray-100 dark:border-[#21262d] fixed top-0 left-0 right-0 z-40 gap-1 md:gap-4">
      <div className="flex items-center gap-1.5 md:gap-4 w-full md:w-auto">
        <SidebarTrigger className="mr-0 md:mr-2 text-gray-900 dark:text-gray-100 shrink-0" />
        <div className="shrink-0 overflow-hidden">
          <Image
            src={isDark ? "/dark-mode-logo-nobg.png" : "/namelogo-nobg.png"}
            alt="Logo"
            width={150}
            height={40}
            className="w-24 md:w-48 h-auto"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-1.5 md:gap-4 flex-wrap justify-end">
        <div className="flex items-center gap-2">
          <SignedOut>
            <Link href="/sign-in">
              <button className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-900/50 px-4 py-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-950/50 focus:outline-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-700 text-sm font-medium transition-colors">
                Sign In
              </button>
            </Link>
          </SignedOut>
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  userButtonBox: "dark:bg-[#111419]",
                  userButtonOuterIdentifier: isDark
                    ? "dark:text-[#f5f7fa]"
                    : "text-gray-900",
                  userButtonTrigger: isDark
                    ? "dark:hover:bg-[#21262d]"
                    : "hover:bg-gray-100",
                },
                variables: {
                  colorPrimary: "#2563eb",
                  colorText: isDark ? "#f5f7fa" : "#1f2937",
                  colorTextSecondary: isDark ? "#d1d5db" : "#6b7280",
                  colorBackground: isDark ? "#111419" : "#ffffff",
                  colorInputBackground: isDark ? "#0a0e12" : "#ffffff",
                },
              }}
            />
          </SignedIn>

          <button
            type="button"
            className="inline-flex items-center gap-1 md:gap-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-900/50 px-2 md:px-4 py-1 md:py-2 rounded-full hover:bg-emerald-100 dark:hover:bg-emerald-950/50 focus:outline-none focus:ring-2 focus:ring-emerald-300 dark:focus:ring-emerald-700 text-xs md:text-sm transition-colors"
            aria-pressed="true"
            aria-label="WhatsApp connected"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="currentColor"
              aria-hidden
              className="md:w-[18px] md:h-[18px]"
            >
              <path d="M20.5 3.5A11.9 11.9 0 0012 0C5.372 0 0 5.373 0 12c0 2.116.55 4.09 1.6 5.85L0 24l6.5-1.65A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12 0-1.97-.46-3.83-1.5-5.5zM12 22c-1.7 0-3.36-.42-4.83-1.22l-.34-.2-3.86.98.99-3.77-.22-.36A9.01 9.01 0 013 12c0-4.97 4.03-9 9-9s9 4.03 9 9-4.03 9-9 9z" />
              <path d="M17.2 14.1c-.3-.15-1.76-.86-2.03-.96-.27-.1-.47-.15-.67.15s-.77.96-.94 1.16c-.17.2-.34.22-.63.07-.3-.15-1.27-.47-2.42-1.48-.9-.8-1.51-1.8-1.69-2.1-.17-.3-.02-.46.13-.6.13-.13.3-.34.45-.5.15-.17.2-.28.3-.47.1-.18.05-.34-.02-.5-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.66-.51-.17-.01-.36-.01-.55-.01-.18 0-.48.07-.73.34-.24.27-.93.91-.93 2.22 0 1.3.95 2.56 1.08 2.74.13.18 1.86 3 4.52 4.2 3.15 1.4 3.15.94 3.72.88.12-.02.78-.32.89-.63.12-.31.12-.57.09-.63-.03-.06-.27-.1-.57-.24z" />
            </svg>
            <span className="hidden md:inline text-sm font-medium">
              WhatsApp Connected
            </span>
          </button>

          {/* Live badge */}
          <div className="flex items-center gap-1 md:gap-2">
            <span
              className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-emerald-400 dark:bg-emerald-500 animate-pulse"
              aria-hidden
            ></span>
            <span className="text-xs md:text-sm text-gray-600 dark:text-gray-300">
              Live
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
