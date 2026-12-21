import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  HERO_FOCUS_AREAS,
  HeroFocusArea,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';

interface ProjectArtworkProps {
  type: ProjectItem['visualType'];
  className?: string;
}

interface HeroArchitectureGraphicProps {
  onSelectCategory?: (category: ProjectCategory) => void;
}

const NODE_POSITIONS: Record<
  HeroFocusArea['id'],
  { x: number; y: number; lx: number; ly: number }
> = {
  fullstack: { x: 28, y: 42, lx: 112, ly: 74 },
  ai: { x: 308, y: 42, lx: 368, ly: 74 },
  qa: { x: 28, y: 200, lx: 112, ly: 226 },
  security: { x: 308, y: 200, lx: 368, ly: 226 },
};

export const HeroArchitectureGraphic: React.FC<HeroArchitectureGraphicProps> = ({
  onSelectCategory,
}) => {
  const [activeId, setActiveId] = useState<HeroFocusArea['id']>('ai');
  const activeArea =
    HERO_FOCUS_AREAS.find((item) => item.id === activeId) || HERO_FOCUS_AREAS[0];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#1f2937] bg-[#0c111a] p-6 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-400/10 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-3 text-xs text-[#8b9cb5]">
        <span>Interactive Domain Map</span>
        <span className="text-[#6f7f96]">Click a node</span>
      </div>

      {/* Interactive architectural SVG diagram */}
      <div className="relative z-10 my-4 flex-1 min-h-[240px] flex items-center justify-center">
        <svg
          viewBox="0 0 480 300"
          className="h-full w-full max-w-[460px]"
          role="img"
          aria-label="Interactive diagram connecting Full-Stack & APIs, Agentic & GenAI, QA Automation, and Cybersecurity"
        >
          <defs>
            <linearGradient id="linkTealPurple" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.65" />
            </linearGradient>
          </defs>

          <pattern id="archGrid" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#243044" />
          </pattern>
          <rect width="480" height="300" fill="url(#archGrid)" opacity="0.5" />

          <circle cx="240" cy="150" r="118" fill="none" stroke="#1e293b" strokeWidth="1" />
          <circle
            cx="240"
            cy="150"
            r="78"
            fill="none"
            stroke="url(#linkTealPurple)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* Connecting vectors highlighting active focus */}
          {HERO_FOCUS_AREAS.map((area) => {
            const pos = NODE_POSITIONS[area.id];
            const isActive = area.id === activeId;
            return (
              <line
                key={`line-${area.id}`}
                x1={pos.lx}
                y1={pos.ly}
                x2="240"
                y2="150"
                stroke={area.color}
                strokeOpacity={isActive ? 0.95 : 0.25}
                strokeWidth={isActive ? 2 : 1.1}
                className="transition-all duration-200"
              />
            );
          })}

          {/* Interactive clickable nodes */}
          {HERO_FOCUS_AREAS.map((area) => {
            const pos = NODE_POSITIONS[area.id];
            const isActive = area.id === activeId;
            return (
              <g
                key={area.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${area.label}`}
                aria-pressed={isActive}
                onClick={() => setActiveId(area.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(area.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={pos.x}
                  y={pos.y}
                  width="144"
                  height="58"
                  rx="10"
                  fill={isActive ? '#141f30' : '#101723'}
                  stroke={isActive ? area.color : '#253349'}
                  strokeWidth={isActive ? 1.6 : 1}
                  className="transition-colors duration-200"
                />
                <text
                  x={pos.x + 16}
                  y={pos.y + 25}
                  fill={area.color}
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="600"
                >
                  {area.label}
                </text>
                <text
                  x={pos.x + 16}
                  y={pos.y + 43}
                  fill={isActive ? '#e2e8f0' : '#94a3b8'}
                  fontSize="10.2"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {area.shortStack}
                </text>
              </g>
            );
          })}

          {/* Central focal core */}
          <g>
            <rect
              x="180"
              y="122"
              width="120"
              height="56"
              rx="12"
              fill="#0d141f"
              stroke="url(#linkTealPurple)"
              strokeWidth="1.5"
            />
            <text
              x="240"
              y="146"
              textAnchor="middle"
              fill="#eef2f7"
              fontSize="12.5"
              fontFamily="Outfit, sans-serif"
              fontWeight="600"
            >
              Prachi Pawar
            </text>
            <text
              x="240"
              y="163"
              textAnchor="middle"
              fill="#8b9cb5"
              fontSize="10"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              B.Tech. CST · 9.095
            </text>
          </g>
        </svg>
      </div>

      {/* Dynamic readout panel for active focus node */}
      <div
        key={activeArea.id}
        className="relative z-10 animate-panel-in border-t border-[#1c2636] pt-4 space-y-2.5"
      >
        <div className="flex items-center justify-between gap-3">
          <span
            className="text-xs font-semibold tracking-wide"
            style={{ color: activeArea.color }}
          >
            {activeArea.label}
          </span>
          {onSelectCategory && (
            <button
              type="button"
              onClick={() => onSelectCategory(activeArea.targetCategory)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#cbd5e1] hover:text-teal-300 transition-colors whitespace-nowrap"
            >
              <span>See work</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <p className="text-[13px] leading-relaxed text-[#a3b1c6]">{activeArea.summary}</p>
        <p className="text-xs text-[#7f90a8]">{activeArea.proof}</p>
      </div>
    </div>
  );
};

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ type, className = '' }) => {
  switch (type) {
    case 'netroaegis':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0a1019] ${className}`}>
          <div className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-teal-400/12 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 left-8 h-48 w-48 rounded-full bg-violet-400/12 blur-3xl" />
          <svg viewBox="0 0 640 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <pattern id="na-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#182334" strokeWidth="0.7" />
            </pattern>
            <rect width="640" height="320" fill="url(#na-grid)" />
            {/* 8-agent constellation rings */}
            <circle cx="320" cy="160" r="106" fill="none" stroke="#2dd4bf" strokeOpacity="0.22" strokeWidth="1.2" />
            <circle cx="320" cy="160" r="64" fill="none" stroke="#a78bfa" strokeOpacity="0.28" strokeDasharray="3 5" strokeWidth="1.1" />
            {[
              { x: 320, y: 54, label: 'Observer', c: '#2dd4bf' },
              { x: 404, y: 88, label: 'Intent', c: '#22d3ee' },
              { x: 426, y: 160, label: 'Risk', c: '#a78bfa' },
              { x: 396, y: 232, label: 'Defense', c: '#2dd4bf' },
              { x: 320, y: 266, label: 'Explain', c: '#22d3ee' },
              { x: 242, y: 232, label: 'Temporal', c: '#a78bfa' },
              { x: 214, y: 160, label: 'Context', c: '#2dd4bf' },
              { x: 242, y: 88, label: 'Trust', c: '#22d3ee' },
            ].map((node) => (
              <g key={node.label}>
                <line
                  x1="320"
                  y1="160"
                  x2={node.x}
                  y2={node.y}
                  stroke={node.c}
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
                <circle cx={node.x} cy={node.y} r="5.5" fill="#0d141f" stroke={node.c} strokeWidth="1.8" />
                <text
                  x={node.x + (node.x >= 320 ? 12 : -12)}
                  y={node.y + 4}
                  textAnchor={node.x === 320 ? 'middle' : node.x > 320 ? 'start' : 'end'}
                  dx={node.x === 320 ? (node.y < 160 ? -10 : 10) : 0}
                  dy={node.x === 320 ? (node.y < 160 ? -14 : 18) : 0}
                  fill="#cbd5e1"
                  fontSize="11.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}
            <circle cx="320" cy="160" r="24" fill="#111b2a" stroke="#2dd4bf" strokeWidth="1.6" />
            <text x="320" y="164" textAnchor="middle" fill="#eef2f7" fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="600">
              XAI
            </text>
          </svg>
        </div>
      );

    case 'pmusha':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0a0f18] ${className}`}>
          <div className="pointer-events-none absolute -top-12 left-8 h-48 w-48 rounded-full bg-violet-400/12 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 right-8 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />
          <svg viewBox="0 0 640 320" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            {/* Clean dashboard wireframe schematic */}
            <rect x="64" y="38" width="512" height="244" rx="14" fill="#101622" stroke="#243045" strokeWidth="1.2" />
            <line x1="64" y1="74" x2="576" y2="74" stroke="#1f293b" strokeWidth="1" />
            <rect x="86" y="51" width="76" height="10" rx="5" fill="#2dd4bf" fillOpacity="0.55" />
            <rect x="466" y="51" width="88" height="10" rx="5" fill="#a78bfa" fillOpacity="0.45" />
            {/* Sidebar */}
            <line x1="176" y1="74" x2="176" y2="282" stroke="#1f293b" strokeWidth="1" />
            {[98, 124, 150, 176, 202].map((y, i) => (
              <rect
                key={y}
                x="86"
                y={y}
                width={i === 0 ? 68 : 56}
                height="9"
                rx="4.5"
                fill={i === 0 ? '#2dd4bf' : '#263244'}
                fillOpacity={i === 0 ? 0.65 : 0.9}
              />
            ))}
            {/* Cards & funding bars */}
            <rect x="200" y="94" width="110" height="58" rx="8" fill="#151d2c" stroke="#243045" />
            <rect x="324" y="94" width="110" height="58" rx="8" fill="#151d2c" stroke="#243045" />
            <rect x="448" y="94" width="106" height="58" rx="8" fill="#151d2c" stroke="#243045" />
            <rect x="214" y="110" width="46" height="8" rx="4" fill="#22d3ee" fillOpacity="0.7" />
            <rect x="214" y="126" width="80" height="10" rx="4" fill="#cbd5e1" fillOpacity="0.35" />
            <rect x="338" y="110" width="42" height="8" rx="4" fill="#a78bfa" fillOpacity="0.7" />
            <rect x="338" y="126" width="74" height="10" rx="4" fill="#cbd5e1" fillOpacity="0.35" />
            <rect x="462" y="110" width="38" height="8" rx="4" fill="#2dd4bf" fillOpacity="0.7" />
            <rect x="462" y="126" width="68" height="10" rx="4" fill="#cbd5e1" fillOpacity="0.35" />
            {/* Approval matrix rows */}
            <rect x="200" y="170" width="354" height="90" rx="8" fill="#151d2c" stroke="#243045" />
            {[192, 214, 236].map((y, idx) => (
              <g key={y}>
                <rect x="218" y={y} width="120" height="8" rx="4" fill="#334155" />
                <rect
                  x="362"
                  y={y}
                  width={[98, 128, 76][idx]}
                  height="8"
                  rx="4"
                  fill={['#2dd4bf', '#a78bfa', '#22d3ee'][idx]}
                  fillOpacity="0.6"
                />
                <rect x="514" y={y} width="24" height="8" rx="4" fill="#475569" />
              </g>
            ))}
          </svg>
        </div>
      );

    case 'billing':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0a1019] ${className}`}>
          <div className="pointer-events-none absolute -top-12 -right-8 h-44 w-44 rounded-full bg-teal-400/12 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-10 left-6 h-40 w-40 rounded-full bg-violet-400/10 blur-3xl" />
          <svg viewBox="0 0 480 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <pattern id="bill-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.9" fill="#1e2b40" />
            </pattern>
            <rect width="480" height="240" fill="url(#bill-grid)" />
            {/* Connecting governance flow lines */}
            <path d="M 134 120 H 190" stroke="#2dd4bf" strokeOpacity="0.65" strokeWidth="1.6" />
            <path d="M 290 120 H 336 V 78 H 352" stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="1.5" fill="none" />
            <path d="M 290 120 H 336 V 162 H 352" stroke="#a78bfa" strokeOpacity="0.55" strokeWidth="1.5" fill="none" />
            {/* Left node: Identity */}
            <rect x="34" y="88" width="100" height="64" rx="10" fill="#101826" stroke="#2dd4bf" strokeOpacity="0.45" strokeWidth="1.3" />
            <rect x="48" y="106" width="54" height="7" rx="3.5" fill="#2dd4bf" fillOpacity="0.7" />
            <rect x="48" y="122" width="72" height="6" rx="3" fill="#475569" />
            <rect x="48" y="134" width="44" height="6" rx="3" fill="#334155" />
            {/* Center node: RBAC Gate */}
            <rect x="190" y="76" width="100" height="88" rx="12" fill="#131c2b" stroke="#22d3ee" strokeOpacity="0.6" strokeWidth="1.5" />
            <text x="240" y="114" textAnchor="middle" fill="#eef2f7" fontSize="13" fontFamily="Outfit, sans-serif" fontWeight="600">
              RBAC
            </text>
            <text x="240" y="132" textAnchor="middle" fill="#7f90a8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              Access Flow
            </text>
            {/* Right top node: Vendor */}
            <rect x="352" y="48" width="96" height="58" rx="10" fill="#101826" stroke="#22d3ee" strokeOpacity="0.4" strokeWidth="1.2" />
            <rect x="366" y="66" width="52" height="7" rx="3.5" fill="#22d3ee" fillOpacity="0.65" />
            <rect x="366" y="82" width="66" height="6" rx="3" fill="#334155" />
            {/* Right bottom node: Billing */}
            <rect x="352" y="134" width="96" height="58" rx="10" fill="#101826" stroke="#a78bfa" strokeOpacity="0.45" strokeWidth="1.2" />
            <rect x="366" y="152" width="46" height="7" rx="3.5" fill="#a78bfa" fillOpacity="0.65" />
            <rect x="366" y="168" width="66" height="6" rx="3" fill="#334155" />
          </svg>
        </div>
      );

    case 'energy':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0a1019] ${className}`}>
          <div className="pointer-events-none absolute -top-10 left-10 h-40 w-40 rounded-full bg-cyan-400/12 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 right-8 h-40 w-40 rounded-full bg-teal-400/10 blur-3xl" />
          <svg viewBox="0 0 480 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <pattern id="eng-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#182334" strokeWidth="0.6" />
            </pattern>
            <rect width="480" height="240" fill="url(#eng-grid)" />
            {/* Consumption bars */}
            {[
              { x: 66, h: 48, c: '#2dd4bf' },
              { x: 108, h: 76, c: '#2dd4bf' },
              { x: 150, h: 62, c: '#22d3ee' },
              { x: 192, h: 108, c: '#22d3ee' },
              { x: 234, h: 92, c: '#a78bfa' },
              { x: 276, h: 126, c: '#22d3ee' },
              { x: 318, h: 84, c: '#2dd4bf' },
              { x: 360, h: 68, c: '#2dd4bf' },
            ].map((bar) => (
              <rect
                key={bar.x}
                x={bar.x}
                y={192 - bar.h}
                width="24"
                height={bar.h}
                rx="5"
                fill={bar.c}
                fillOpacity="0.28"
                stroke={bar.c}
                strokeOpacity="0.5"
                strokeWidth="1"
              />
            ))}
            {/* Load trend line */}
            <polyline
              points="78,144 120,116 162,130 204,84 246,100 288,66 330,108 372,124"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              [78, 144],
              [204, 84],
              [288, 66],
              [372, 124],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="#0d141f" stroke="#2dd4bf" strokeWidth="1.8" />
            ))}
            <line x1="48" y1="192" x2="416" y2="192" stroke="#243045" strokeWidth="1.2" />
            <text x="66" y="46" fill="#22d3ee" fontSize="11" fontFamily="JetBrains Mono, monospace">
              kWh Monitor
            </text>
          </svg>
        </div>
      );

    case 'security':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0a1019] ${className}`}>
          <div className="pointer-events-none absolute -top-10 -left-10 h-40 w-40 rounded-full bg-cyan-400/12 blur-3xl" />
          <svg viewBox="0 0 480 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <pattern id="sec-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.9" fill="#1f2d42" />
            </pattern>
            <rect width="480" height="240" fill="url(#sec-grid)" />
            {/* Packet inspection wave */}
            <polyline
              points="36,162 88,162 118,120 148,162 192,162 216,86 244,186 270,118 296,162 346,162 372,130 400,162 444,162"
              fill="none"
              stroke="#22d3ee"
              strokeOpacity="0.7"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polyline
              points="36,184 110,184 150,156 196,184 252,184 294,142 332,184 444,184"
              fill="none"
              stroke="#a78bfa"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect x="44" y="42" width="128" height="32" rx="6" fill="#101826" stroke="#233247" />
            <text x="60" y="62" fill="#22d3ee" fontSize="11" fontFamily="JetBrains Mono, monospace">
              Wireshark · Nmap
            </text>
          </svg>
        </div>
      );

    case 'android':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0b0f18] ${className}`}>
          <div className="pointer-events-none absolute -bottom-10 right-0 h-40 w-40 rounded-full bg-violet-400/14 blur-3xl" />
          <svg viewBox="0 0 480 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            {/* Three clean mobile wireframes */}
            {[
              { x: 96, y: 46, h: 170, c: '#2dd4bf' },
              { x: 196, y: 26, h: 190, c: '#a78bfa' },
              { x: 296, y: 52, h: 164, c: '#22d3ee' },
            ].map((phone, idx) => (
              <g key={phone.x}>
                <rect x={phone.x} y={phone.y} width="84" height={phone.h} rx="14" fill="#111827" stroke={phone.c} strokeOpacity="0.45" strokeWidth="1.3" />
                <rect x={phone.x + 28} y={phone.y + 9} width="28" height="3.5" rx="2" fill="#334155" />
                <rect x={phone.x + 12} y={phone.y + 26} width="60" height="44" rx="7" fill={phone.c} fillOpacity="0.14" />
                <rect x={phone.x + 12} y={phone.y + 82} width="48" height="7" rx="3.5" fill="#475569" />
                <rect x={phone.x + 12} y={phone.y + 96} width="60" height="7" rx="3.5" fill="#2c3a4f" />
                <rect x={phone.x + 12} y={phone.y + 114} width={idx === 1 ? 60 : 38} height="22" rx="6" fill="#1c2738" />
              </g>
            ))}
          </svg>
        </div>
      );

    case 'timezone':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0a111a] ${className}`}>
          <div className="pointer-events-none absolute top-0 right-12 h-40 w-40 rounded-full bg-teal-400/12 blur-3xl" />
          <svg viewBox="0 0 480 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <circle cx="240" cy="120" r="82" fill="none" stroke="#1f2d42" strokeWidth="1.2" />
            <ellipse cx="240" cy="120" rx="44" ry="82" fill="none" stroke="#2dd4bf" strokeOpacity="0.35" strokeWidth="1.2" />
            <line x1="158" y1="120" x2="322" y2="120" stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="1.1" />
            <line x1="170" y1="84" x2="310" y2="84" stroke="#1f2d42" strokeWidth="1" />
            <line x1="170" y1="156" x2="310" y2="156" stroke="#1f2d42" strokeWidth="1" />
            <circle cx="204" cy="96" r="4.5" fill="#2dd4bf" />
            <circle cx="282" cy="112" r="4.5" fill="#a78bfa" />
            <circle cx="250" cy="150" r="4.5" fill="#22d3ee" />
            <text x="64" y="64" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">
              UTC+05:30 · IST
            </text>
            <text x="314" y="196" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">
              470+ Cities
            </text>
          </svg>
        </div>
      );

    case 'ecommerce':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0a0f18] ${className}`}>
          <div className="pointer-events-none absolute -top-8 right-0 h-40 w-40 rounded-full bg-cyan-400/12 blur-3xl" />
          <svg viewBox="0 0 480 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            <rect x="64" y="42" width="352" height="156" rx="12" fill="#101723" stroke="#243045" strokeWidth="1.2" />
            <rect x="84" y="64" width="128" height="112" rx="8" fill="#162133" />
            <rect x="230" y="64" width="166" height="48" rx="8" fill="#22d3ee" fillOpacity="0.14" stroke="#22d3ee" strokeOpacity="0.28" />
            <rect x="230" y="124" width="76" height="52" rx="8" fill="#162133" />
            <rect x="320" y="124" width="76" height="52" rx="8" fill="#a78bfa" fillOpacity="0.14" stroke="#a78bfa" strokeOpacity="0.28" />
            <rect x="98" y="144" width="68" height="10" rx="4" fill="#2dd4bf" fillOpacity="0.6" />
          </svg>
        </div>
      );

    case 'musicflow':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0b0f18] ${className}`}>
          <div className="pointer-events-none absolute -bottom-10 left-8 h-40 w-40 rounded-full bg-violet-400/14 blur-3xl" />
          <svg viewBox="0 0 480 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            {[76, 118, 160, 202, 244, 286, 328, 370].map((x, idx) => {
              const h = [38, 72, 108, 62, 126, 84, 52, 68][idx];
              return (
                <rect
                  key={x}
                  x={x}
                  y={120 - h / 2}
                  width="18"
                  height={h}
                  rx="9"
                  fill={idx % 2 === 0 ? '#a78bfa' : '#2dd4bf'}
                  fillOpacity="0.55"
                />
              );
            })}
          </svg>
        </div>
      );
  }
};
