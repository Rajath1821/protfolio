import React from 'react';

export function BackgroundEffects() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080B12] via-[#0B101B] to-[#080B12]" />

      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />

      {/* Electric blue ambient glow */}
      <div
        className="absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full blur-[130px] animate-pulse-soft"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 70%)' }}
      />

      {/* Purple ambient glow */}
      <div
        className="absolute top-1/3 -right-32 w-[32rem] h-[32rem] rounded-full blur-[140px] animate-pulse-soft"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
          animationDelay: '1.8s',
        }}
      />

      {/* Bottom navy/blue depth */}
      <div
        className="absolute -bottom-48 left-1/3 w-[36rem] h-[28rem] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)' }}
      />
    </div>
  );
}
