// app/layout.tsx
import './styles/globals.css';
import { Inter } from 'next/font/google';
import { ThemeProvider } from './components/ThemeProvider';
import Navbar from "./components/Navbar"; // optional, if using top nav
import BackgroundLayer from "./components/BackgroundLayer";
import GlassOverlay from "./components/GlassOverlay";

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'ADmyBRAND Insights',
  description: 'Cyberpunk analytics dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-futuristic bg-midnightNavy text-white">
        <BackgroundLayer />
        <GlassOverlay />
        <ThemeProvider>
          <div className="min-h-screen w-full px-4 md:px-12 py-6 bg-[radial-gradient(circle_at_top_left,_rgba(1,247,247,0.05),_transparent)]">
            <Navbar /> {/* Optional, if you want nav */}
            <main className="max-w-7xl mx-auto">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
