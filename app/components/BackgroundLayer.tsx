"use client";
import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

export default function BackgroundLayer() {
  const { theme } = useTheme();
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!bgRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      bgRef.current.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const imageUrl =
    theme === 'dark'
      ? '/assets/backgrounds/Dark_background.jpg'
      : '/assets/backgrounds/Light_background.jpg';

  return (
    <div
      ref={bgRef}
      className="fixed inset-0 -z-10 bg-cover bg-center transition-all duration-500 ease-in-out"
      style={{
        backgroundImage: `url(${imageUrl})`,
        willChange: 'transform',
      }}
    />
  );
}
