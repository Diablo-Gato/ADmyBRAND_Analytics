import React from "react";

export default function GlassCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-md border border-white/30 shadow-lg hover:shadow-[0_0_12px_rgba(255,0,200,0.3)]">
      {/* SHIMMER LAYER */}
      <div className="pointer-events-none absolute inset-0 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-[#ffffff66] before:to-transparent before:animate-shimmer" />
      <div className="relative z-10 p-4">{children}</div>
    </div>
  );
}
