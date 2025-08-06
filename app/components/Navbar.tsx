"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[rgba(21,25,41,0.6)] backdrop-blur-lg border-b border-neonBlue shadow-glass flex items-center justify-between px-6 py-3">
      {/* Left: App Name/Logo */}
      <div className="font-bold text-xl text-vividPurple dark:text-cyberViolet tracking-wide">
        Analytics UI
      </div>
      {/* Right: Navigation Links + Theme Toggle */}
      <div className="flex items-center gap-6">
        <Link href="/" className="text-neonBlue hover:text-hyperPink font-medium transition">Dashboard</Link>
        <Link href="/news" className="text-neonBlue hover:text-hyperPink font-medium transition">News</Link>
        <Link href="/charts" className="text-neonBlue hover:text-hyperPink font-medium transition">Charts</Link>
        <Link href="/settings" className="text-neonBlue hover:text-hyperPink font-medium transition">Settings</Link>
        {/* Theme Toggle Button */}
        <ThemeToggle />
      </div>
      {/*
        Optional: Add hamburger menu for mobile
        Use Tailwind's hidden, block, md:hidden, md:block utilities for responsive design
      */}
    </nav>
  );
}

/*
Tailwind colors used (add to tailwind.config.js theme.extend.colors):
- neonBlue: #01F7F7
- hyperPink: #FF0A7A
- vividPurple: #A259FF
- cyberViolet: #6F00A9
- midnightNavy: #151929
- glass: rgba(21,25,41,0.6)
- shadow-glass: 0 8px 32px 0 rgba(31,38,135,0.37)
*/
