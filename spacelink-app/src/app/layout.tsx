import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import Link from "next/link";
import GalaxyBackground from "@/components/GalaxyBackground";
import TimeDisplay from "@/components/TimeDisplay";

export const metadata: Metadata = {
  title: "SpaceLink Telemetry",
  description: "Deep Space Mission Operations Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0f1117] text-gray-100 font-sans selection:bg-blue-500/30">
        <GalaxyBackground />
        <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-[#0a0c10]/80 backdrop-blur-md">
          <div className="container mx-auto flex h-16 items-center justify-between px-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 shadow-lg shadow-blue-500/20">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">SpaceLink</span>
            </div>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
              <Link href="/" className="hover:text-white transition-colors">Mission Control</Link>
              <Link href="/vessel" className="hover:text-white transition-colors">Vessel Systems</Link>
              <Link href="/comms" className="hover:text-white transition-colors">Comms Link</Link>
            </nav>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                LINK ESTABLISHED
              </span>
            </div>
          </div>
        </header>

        <main className="flex-grow flex flex-col relative w-full container mx-auto px-6 py-12">
          {children}
        </main>

        <footer className="w-full border-t border-gray-800 bg-[#0a0c10] py-6 mt-auto">
          <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} SpaceLink Aerospace Systems. Confidential & Proprietary.
            </p>
            <div className="flex gap-6 text-xs text-gray-500 font-mono">
              <TimeDisplay />
              <span>LATENCY: 42ms</span>
              <span>VERSION: 3.4.1-STABLE</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
