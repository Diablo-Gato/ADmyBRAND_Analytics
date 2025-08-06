"use client";
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ThemeToggleGlass() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = theme === 'dark';

  return (
    <div
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={`w-[80px] h-[40px] rounded-full relative cursor-pointer overflow-hidden
        border transition-all duration-500 flex items-center p-1
        ${isDark
          ? 'bg-gradient-to-r from-[#1a1a2b] to-[#0B0B0F] border-[#3B3B4F]'
          : 'bg-gradient-to-r from-[#F6EAF5] to-[#FFE6F9] border-[#CBC4E2]'}
        shadow-inner backdrop-blur-sm`}
    >
      <motion.div
        className="w-7 h-7 rounded-full absolute"
        animate={{
          x: isDark ? 40 : 0,
          backgroundColor: isDark ? '#FF00C8' : '#D22AEF',
          boxShadow: isDark
            ? '0 0 12px #FF00C8, inset 0 0 6px #FF00C8'
            : '0 0 8px #D22AEF, inset 0 0 4px #D22AEF',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />
    </div>
  );
}
