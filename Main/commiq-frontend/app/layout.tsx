import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { ThemeProvider } from "./providers/ThemeProvider";
import { AccessProvider } from "./providers/AccessProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CommIQ",
  description:
    "CommIQ is a powerful SaaS platform for WhatsApp automation that helps brands manage conversations, automate campaigns, and streamline customer engagement using Meta Cloud API, Flows, and Templates — all from one unified dashboard.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-[#0a0e12] text-gray-900 dark:text-[#f5f7fa] transition-colors`}
        >
          <ThemeProvider>
            <AccessProvider>
              {children}
            </AccessProvider>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
