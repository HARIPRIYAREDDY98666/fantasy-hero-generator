import React from 'react';

export const AlchemistWorkbenchDeco: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* 1. Large Central Transmutation Circle Watermark */}
      <svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] opacity-[0.055] text-amber-500 animate-[spin_180s_linear_infinite]"
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="250" cy="250" r="240" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
        <circle cx="250" cy="250" r="220" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="250" cy="250" r="170" stroke="currentColor" strokeWidth="1.5" strokeDasharray="12 6" />
        <circle cx="250" cy="250" r="110" stroke="currentColor" strokeWidth="2" />
        {/* Intersecting Triangles / Seal of Solomon / Alchemical Triad */}
        <polygon points="250,30 435,355 65,355" stroke="currentColor" strokeWidth="1.5" />
        <polygon points="250,470 65,145 435,145" stroke="currentColor" strokeWidth="1.5" />
        {/* Square of the Elements (Earth, Air, Fire, Water) */}
        <rect x="130" y="130" width="240" height="240" stroke="currentColor" strokeWidth="1" transform="rotate(45 250 250)" />
        {/* Planetary & Elemental Glyphs */}
        <text x="250" y="65" textAnchor="middle" fill="currentColor" fontSize="18" fontFamily="serif">🜂</text>
        <text x="250" y="450" textAnchor="middle" fill="currentColor" fontSize="18" fontFamily="serif">🜄</text>
        <text x="60" y="255" textAnchor="middle" fill="currentColor" fontSize="18" fontFamily="serif">🜃</text>
        <text x="440" y="255" textAnchor="middle" fill="currentColor" fontSize="18" fontFamily="serif">🜁</text>
        <text x="180" y="255" textAnchor="middle" fill="currentColor" fontSize="16" fontFamily="serif">☉</text>
        <text x="320" y="255" textAnchor="middle" fill="currentColor" fontSize="16" fontFamily="serif">☽</text>
      </svg>

      {/* 2. Top-left Apothecary Reagent Shelf Silhouette */}
      <div className="absolute top-0 left-0 w-80 h-80 opacity-15 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-amber-600/30 via-transparent to-transparent" />

      {/* 3. Top-right Alembic & Brass Still Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-15 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-yellow-600/25 via-amber-900/10 to-transparent" />

      {/* 4. Bottom Mystical Crucible Shimmer */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[700px] h-[300px] opacity-10 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-teal-500/30 via-emerald-950/20 to-transparent blur-2xl" />
    </div>
  );
};
