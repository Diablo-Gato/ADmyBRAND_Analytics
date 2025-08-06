"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ReactNode } from "react";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem>
      {children}
    </NextThemesProvider>
  );
}

// Tailwind config: darkMode: "class" must be set in tailwind.config.ts
// Palette (add to tailwind.config.js theme.extend.colors):
// neonBlue: #01F7F7
// hyperPink: #FF0A7A
// vividPurple: #A259FF
// aquaTeal: #00FFA3
// midnightNavy: #151929
// cyberViolet: #6F00A9
