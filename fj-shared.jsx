// Fantasy Journal — shared scenes and primitives (mobile-first hi-fi)
const { useState, useEffect, useMemo } = React;

// Cozy fantasy night — warmer plums, softer creamy lilac, candle-lit accents
const P = {
  bg: "#1c1530",
  bgDeep: "#13102a",
  plum: "#2a2245",
  plumSoft: "#231b3c",
  violet: "#473866",
  violetDim: "#332858",
  lilac: "#d4bdf5",
  lilacDim: "#a892d0",
  moon: "#f6e8d6",
  glow: "#f0dcc0",
  ink: "#f3ecdc",
  inkDim: "#bdb0d4",
  inkFaint: "#857aa3",
  rose: "#f4c0d4",
  teal: "#a8d8d0",
  amber: "#fbd49a",
};

const F = {
  display: "'Cormorant Garamond', serif",
  ui: "'Inter', -apple-system, sans-serif",
  script: "'Caveat', cursive",
};

// Cozier label style — bigger min size, gentler tracking, no harsh uppercase smallcaps
const LABEL = {
  fontSize: 11,
  letterSpacing: 0.6,
  fontWeight: 500,
  textTransform: "none",
};
const KICKER = {
  fontSize: 10,
  letterSpacing: 1.6,
  fontWeight: 600,
  textTransform: "uppercase",
};

// --- Scenes ---
const Stars = ({ count = 40, w = 800, h = 400, seed = 1, twinkle = false }) => {
  const pts = useMemo(() => {
    let x = seed * 9301 + 49297;
    const r = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
    return Array.from({ length: count }, () => ({
      cx: r() * w, cy: r() * h * 0.75, rad: r() * 1.4 + 0.3,
      o: r() * 0.7 + 0.3, dly: r() * 4,
    }));
  }, [count, w, h, seed]);
  return (
    <g>
      {pts.map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={p.rad} fill="#fff" opacity={p.o}>
          {twinkle && <animate attributeName="opacity" values={`${p.o};${p.o*0.3};${p.o}`} dur={`${3+p.dly}s`} repeatCount="indefinite" />}
        </circle>
      ))}
    </g>
  );
};

const Moon = ({ cx, cy, r, color = P.moon, crescent = false }) => (
  <g>
    <circle cx={cx} cy={cy} r={r * 3} fill={color} opacity="0.04" />
    <circle cx={cx} cy={cy} r={r * 2} fill={color} opacity="0.08" />
    <circle cx={cx} cy={cy} r={r * 1.4} fill={color} opacity="0.18" />
    <circle cx={cx} cy={cy} r={r} fill={color} />
    {crescent
      ? <circle cx={cx + r * 0.45} cy={cy - r * 0.15} r={r * 0.95} fill={P.bgDeep} />
      : <circle cx={cx + r * 0.3} cy={cy - r * 0.2} r={r * 0.95} fill={P.bg} opacity="0.18" />}
  </g>
);

const MountainScene = ({ w = 900, h = 380 }) => (
  <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
    <defs>
      <linearGradient id="sky-mtn" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#0d0820" />
        <stop offset="0.4" stopColor="#1a1336" />
        <stop offset="0.8" stopColor="#3d2f5c" />
        <stop offset="1" stopColor="#5a4080" />
      </linearGradient>
    </defs>
    <rect width={w} height={h} fill="url(#sky-mtn)" />
    <Stars w={w} h={h * 0.65} count={50} seed={9} twinkle />
    <Moon cx={w * 0.7} cy={h * 0.32} r={42} />
    <path d={`M0 ${h*0.6} L${w*0.15} ${h*0.42} L${w*0.28} ${h*0.58} L${w*0.42} ${h*0.38} L${w*0.55} ${h*0.55} L${w*0.72} ${h*0.4} L${w*0.88} ${h*0.55} L${w} ${h*0.5} L${w} ${h} L0 ${h} Z`} fill="#1a1336" opacity="0.75" />
    <path d={`M0 ${h*0.78} L${w*0.12} ${h*0.62} L${w*0.25} ${h*0.78} L${w*0.4} ${h*0.6} L${w*0.58} ${h*0.78} L${w*0.78} ${h*0.65} L${w} ${h*0.78} L${w} ${h} L0 ${h} Z`} fill="#0d0820" />
    <path d={`M0 ${h*0.92} Q${w*0.3} ${h*0.82} ${w*0.55} ${h*0.9} T${w} ${h*0.86} L${w} ${h} L0 ${h} Z`} fill="#08051a" />
    <g transform={`translate(${w*0.18} ${h*0.86})`}>
      <rect x="-1" y="0" width="2" height="14" fill="#000" />
      <path d="M0 -22 L-10 4 L-5 4 L-7 14 L7 14 L5 4 L10 4 Z" fill="#000" />
    </g>
    <g fill="none" stroke="#1a1336" strokeWidth="1.8" strokeLinecap="round">
      <path d={`M${w*0.5} ${h*0.32} q4 -3 8 0 q4 -3 8 0`} />
      <path d={`M${w*0.55} ${h*0.28} q3 -2 6 0 q3 -2 6 0`} opacity="0.7" />
    </g>
  </svg>
);

const RoadScene = ({ w = 600, h = 400 }) => (
  <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
    <defs>
      <radialGradient id="aura" cx="0.5" cy="0.55" r="0.45">
        <stop offset="0" stopColor="#f8e8ff" stopOpacity="1" />
        <stop offset="0.35" stopColor="#e8c8ff" stopOpacity="0.85" />
        <stop offset="0.65" stopColor="#a890e0" stopOpacity="0.4" />
        <stop offset="1" stopColor="#15102a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="sky-road" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#0d0820" />
        <stop offset="1" stopColor="#241d3d" />
      </linearGradient>
    </defs>
    <rect width={w} height={h} fill="url(#sky-road)" />
    <Stars w={w} h={h * 0.6} count={50} seed={4} twinkle />
    <Moon cx={w*0.85} cy={h*0.18} r={14} crescent />
    <ellipse cx={w*0.5} cy={h*0.62} rx={w*0.32} ry={h*0.5} fill="url(#aura)" />
    <path d={`M0 ${h*0.72} Q${w*0.2} ${h*0.6} ${w*0.4} ${h*0.72} T${w*0.7} ${h*0.7} T${w} ${h*0.74} L${w} ${h} L0 ${h} Z`} fill="#1a1336" opacity="0.7" />
    <path d={`M0 ${h*0.82} Q${w*0.25} ${h*0.7} ${w*0.5} ${h*0.82} Q${w*0.75} ${h*0.92} ${w} ${h*0.78} L${w} ${h} L0 ${h} Z`} fill="#0d0820" />
    <g transform={`translate(${w*0.5} ${h*0.7})`}>
      <ellipse cx="0" cy="20" rx="22" ry="3" fill="#000" opacity="0.4" />
      <circle cx="0" cy="-38" r="3" fill="#000" />
      <path d="M-4 -32 L-5 -10 L-5 8 L-2 8 L-1 -8 L1 -8 L2 8 L5 8 L5 -10 L4 -32 Z" fill="#000" />
      <path d="M-5 -28 L-9 -12 L-7 -10 L-3 -22 Z" fill="#000" />
      <path d="M5 -28 L9 -12 L7 -10 L3 -22 Z" fill="#000" />
    </g>
  </svg>
);

const ForestScene = ({ w = 600, h = 220 }) => (
  <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
    <defs>
      <linearGradient id="sky-frst" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#241d3d" />
        <stop offset="1" stopColor="#0d0820" />
      </linearGradient>
    </defs>
    <rect width={w} height={h} fill="url(#sky-frst)" />
    <Stars w={w} h={h*0.6} count={28} seed={13} />
    <Moon cx={w*0.5} cy={h*0.25} r={14} />
    {[
      { x: 30, ht: 100, o: 0.45 }, { x: 70, ht: 130, o: 0.55 },
      { x: 110, ht: 110, o: 0.65 }, { x: 160, ht: 145, o: 0.78 },
      { x: 210, ht: 115, o: 0.7 }, { x: 250, ht: 135, o: 0.82 },
      { x: 290, ht: 100, o: 0.65 }, { x: 330, ht: 140, o: 0.85 },
      { x: 380, ht: 110, o: 0.7 }, { x: 430, ht: 130, o: 0.8 },
      { x: 480, ht: 105, o: 0.65 }, { x: 530, ht: 125, o: 0.8 },
    ].map((t, i) => (
      <g key={i} transform={`translate(${t.x} ${h - t.ht})`}>
        <path d={`M0 0 L-9 22 L-3 22 L-7 ${t.ht*0.55} L-2 ${t.ht*0.55} L-5 ${t.ht} L5 ${t.ht} L2 ${t.ht*0.55} L7 ${t.ht*0.55} L3 22 L9 22 Z`} fill="#000" opacity={t.o} />
      </g>
    ))}
  </svg>
);

const ValleyScene = ({ w = 600, h = 300 }) => (
  <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
    <defs>
      <radialGradient id="dawn" cx="0.5" cy="0.85" r="0.9">
        <stop offset="0" stopColor="#c4a8ff" stopOpacity="0.5" />
        <stop offset="0.5" stopColor="#3d2f5c" stopOpacity="0.6" />
        <stop offset="1" stopColor="#15102a" />
      </radialGradient>
    </defs>
    <rect width={w} height={h} fill="url(#dawn)" />
    <Stars w={w} h={h*0.55} count={20} seed={7} />
    <Moon cx={w*0.5} cy={h*0.35} r={32} />
    <path d={`M0 ${h*0.7} Q${w*0.3} ${h*0.55} ${w*0.55} ${h*0.7} T${w} ${h*0.65} L${w} ${h} L0 ${h} Z`} fill="#1a1336" opacity="0.85" />
    <path d={`M0 ${h*0.85} Q${w*0.4} ${h*0.7} ${w*0.7} ${h*0.85} T${w} ${h*0.8} L${w} ${h} L0 ${h} Z`} fill="#0d0820" />
  </svg>
);

const Companion = ({ size = 56 }) => (
  <div style={{ width: size, height: size, position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ position: "absolute", inset: -size*0.3, borderRadius: "50%", background: `radial-gradient(circle, ${P.lilac}55 0%, transparent 65%)` }} />
    <svg viewBox="0 0 60 60" width={size} height={size}>
      <defs>
        <radialGradient id="comp-body" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#5a4080" />
          <stop offset="1" stopColor="#241d3d" />
        </radialGradient>
      </defs>
      <path d="M44 38 Q56 30 52 18 Q50 26 44 30 Z" fill="url(#comp-body)" />
      <ellipse cx="30" cy="38" rx="18" ry="16" fill="url(#comp-body)" />
      <path d="M14 24 L18 12 L22 24 Z" fill="#241d3d" />
      <path d="M38 24 L42 12 L46 24 Z" fill="#241d3d" />
      <path d="M16 22 L18 16 L20 22 Z" fill="#c4a8ff" opacity="0.4" />
      <path d="M40 22 L42 16 L44 22 Z" fill="#c4a8ff" opacity="0.4" />
      <circle cx="23" cy="34" r="2.6" fill="#f0e0ff" />
      <circle cx="37" cy="34" r="2.6" fill="#f0e0ff" />
      <circle cx="23.5" cy="34" r="0.9" fill="#15102a" />
      <circle cx="37.5" cy="34" r="0.9" fill="#15102a" />
      <ellipse cx="30" cy="40" rx="1.2" ry="0.8" fill="#15102a" />
    </svg>
  </div>
);

Object.assign(window, { P, F, LABEL, KICKER, Stars, Moon, MountainScene, RoadScene, ForestScene, ValleyScene, Companion });
