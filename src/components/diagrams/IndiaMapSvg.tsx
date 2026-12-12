import type { ReactNode } from 'react';

interface IndiaMapPin {
  x: number;
  y: number;
  label: string;
  sublabel?: string;
  color?: string;
}

interface IndiaMapSvgProps {
  title: string;
  pins: IndiaMapPin[];
  rivers?: { d: string; label?: string; lx?: number; ly?: number }[];
  regions?: { d: string; fill: string; label?: string; lx?: number; ly?: number }[];
  children?: ReactNode;
}

// Accurate schematic India outline in a 420x440 coordinate box
const INDIA_OUTLINE_PATH =
  'M 155,26 L 182,22 L 204,40 L 194,64 L 210,84 L 202,102 L 222,115 L 250,122 L 284,128 L 298,118 L 314,124 L 316,138 L 348,128 L 376,108 L 395,124 L 382,152 L 368,162 L 364,192 L 348,204 L 340,178 L 332,164 L 312,162 L 306,184 L 294,196 L 280,214 L 258,242 L 236,264 L 214,294 L 196,326 L 186,368 L 166,408 L 154,394 L 140,352 L 128,308 L 116,258 L 106,222 L 82,216 L 62,196 L 76,178 L 96,176 L 94,148 L 118,122 L 136,96 L 138,68 L 148,46 Z';

export function IndiaMapSvg({
  title,
  pins,
  rivers = [],
  regions = [],
  children,
}: IndiaMapSvgProps) {
  return (
    <svg
      viewBox="0 0 440 440"
      className="w-full h-auto max-h-[380px] mx-auto select-none"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="indiaBgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDF4F5" />
          <stop offset="100%" stopColor="#F5DDE0" />
        </linearGradient>
      </defs>

      <rect x="4" y="4" width="432" height="432" rx="22" fill="url(#indiaBgGrad)" stroke="#DFB9BE" strokeWidth="1.5" />

      {/* Subtle lat/lon grid */}
      {[100, 200, 300].map((pos) => (
        <g key={pos} opacity="0.35">
          <line x1="20" y1={pos} x2="420" y2={pos} stroke="#D9A7B2" strokeDasharray="4 4" strokeWidth="1" />
          <line x1={pos} y1="20" x2={pos} y2="420" stroke="#D9A7B2" strokeDasharray="4 4" strokeWidth="1" />
        </g>
      ))}

      {/* India landmass */}
      <path
        d={INDIA_OUTLINE_PATH}
        fill="#FAECEE"
        stroke="#B82D5B"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Regions / Plateaus */}
      {regions.map((r, i) => (
        <g key={i}>
          <path d={r.d} fill={r.fill} opacity="0.55" />
          {r.label && r.lx && r.ly && (
            <text x={r.lx} y={r.ly} textAnchor="middle" fill="#331722" fontSize="10" fontWeight="700">
              {r.label}
            </text>
          )}
        </g>
      ))}

      {/* Rivers / Corridors */}
      {rivers.map((rv, i) => (
        <g key={i}>
          <path d={rv.d} fill="none" stroke="#0284C7" strokeWidth="2.6" strokeLinecap="round" />
          {rv.label && rv.lx && rv.ly && (
            <text x={rv.lx} y={rv.ly} fill="#0369A1" fontSize="10" fontWeight="700">
              {rv.label}
            </text>
          )}
        </g>
      ))}

      {children}

      {/* Pins */}
      {pins.map((p, idx) => (
        <g key={idx}>
          <circle cx={p.x} cy={p.y} r="5.5" fill={p.color ?? '#B82D5B'} stroke="#FFF8F9" strokeWidth="1.8" />
          <rect
            x={p.x + 8}
            y={p.y - 10}
            width={Math.max(54, p.label.length * 6.2 + 10)}
            height={p.sublabel ? 24 : 16}
            rx="5"
            fill="#FFF7F8"
            fillOpacity="0.92"
            stroke="#DFB9BE"
            strokeWidth="0.9"
          />
          <text x={p.x + 13} y={p.y + 1} fill="#331722" fontSize="9.5" fontWeight="700">
            {p.label}
          </text>
          {p.sublabel && (
            <text x={p.x + 13} y={p.y + 11} fill="#764C5D" fontSize="8">
              {p.sublabel}
            </text>
          )}
        </g>
      ))}

      {/* Sea labels */}
      <text x="64" y="348" fill="#5B3343" fontSize="10" fontWeight="600">अरब सागर</text>
      <text x="292" y="348" fill="#5B3343" fontSize="10" fontWeight="600">बंगाल की खाड़ी</text>
      <text x="166" y="424" fill="#5B3343" fontSize="10" fontWeight="600" textAnchor="middle">हिन्द महासागर</text>
    </svg>
  );
}
