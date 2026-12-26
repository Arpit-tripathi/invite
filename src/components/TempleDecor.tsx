"use client";

import { motion } from "framer-motion";

/**
 * Temple arch built from one symmetric proportional geometry.
 * `viewWidth` changes the arch's aspect ratio (desktop wide / mobile tall)
 * without distorting the strokes or breaking left-right symmetry.
 */

export function TempleArch({
  className = "",
  viewWidth = 1080,
}: {
  className?: string;
  viewWidth?: number;
}) {
  const W = viewWidth;
  const cx = W / 2;
  const x = (ratio: number) => +(W * ratio).toFixed(2);

  const finialR = Math.min(x(0.022), 20);
  const finialY = 78;
  const lotusScale = +(W / 800).toFixed(4);

  return (
    <svg
      viewBox={`0 0 ${W} 900`}
      className={className}
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient
          id="archGold"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#8C6424" />
          <stop offset="35%" stopColor="#E7C97A" />
          <stop offset="60%" stopColor="#C49A45" />
          <stop offset="100%" stopColor="#8C6424" />
        </linearGradient>

        <linearGradient
          id="archFill"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFF8ED" stopOpacity="0.03" />
          <stop offset="100%" stopColor="#C49A45" stopOpacity="0.09" />
        </linearGradient>
      </defs>

      {/* GRAND OUTER TEMPLE DOME */}
      <path
        d={`
          M ${x(0.05)} 885
          L ${x(0.05)} 470
          C ${x(0.05)} 230
            ${x(0.22)} 60
            ${cx} 60
          C ${x(0.78)} 60
            ${x(0.95)} 230
            ${x(0.95)} 470
          L ${x(0.95)} 885
        `}
        stroke="url(#archGold)"
        strokeWidth="3"
        fill="url(#archFill)"
      />

      {/* INNER GOLDEN DOME */}
      <path
        d={`
          M ${x(0.11)} 885
          L ${x(0.11)} 490
          C ${x(0.11)} 305
            ${x(0.27)} 145
            ${cx} 145
          C ${x(0.73)} 145
            ${x(0.89)} 305
            ${x(0.89)} 490
          L ${x(0.89)} 885
        `}
        stroke="url(#archGold)"
        strokeWidth="1.7"
        opacity="0.95"
      />

      {/* CENTRAL GOLDEN STAR */}
      <path
        d={`
          M ${cx} ${finialY - finialR * 2.2}
          L ${cx + finialR * 0.34} ${finialY - finialR * 0.4}
          L ${cx + finialR} ${finialY - finialR * 0.15}
          L ${cx + finialR * 0.4} ${finialY + finialR * 0.55}
          L ${cx + finialR * 0.55} ${finialY + finialR * 1.45}
          L ${cx} ${finialY + finialR * 0.9}
          L ${cx - finialR * 0.55} ${finialY + finialR * 1.45}
          L ${cx - finialR * 0.4} ${finialY + finialR * 0.55}
          L ${cx - finialR} ${finialY - finialR * 0.15}
          L ${cx - finialR * 0.34} ${finialY - finialR * 0.4}
          Z
        `}
        fill="url(#archGold)"
      />

      <line
        x1={cx}
        y1={finialY + finialR * 0.9}
        x2={cx}
        y2="145"
        stroke="#C49A45"
        strokeWidth="2"
      />

      <circle
        cx={cx}
        cy={finialY + finialR * 1.35}
        r="5"
        fill="#E7C97A"
      />

      {/* SYMMETRICAL TEMPLE PILLARS */}
      <g
        stroke="#C49A45"
        strokeWidth="1.3"
        fill="rgba(255,248,237,0.025)"
      >
        {/* LEFT PILLAR */}
        <rect
          x={x(0.025)}
          y="485"
          width={x(0.06)}
          height="400"
          rx="2"
        />

        {/* RIGHT PILLAR */}
        <rect
          x={x(0.915)}
          y="485"
          width={x(0.06)}
          height="400"
          rx="2"
        />

        {/* PILLAR DETAILS */}
        {[525, 585, 645, 705, 765, 825].map((y) => (
          <g key={y}>
            <line
              x1={x(0.032)}
              y1={y}
              x2={x(0.078)}
              y2={y}
              opacity="0.7"
            />

            <line
              x1={x(0.922)}
              y1={y}
              x2={x(0.968)}
              y2={y}
              opacity="0.7"
            />
          </g>
        ))}

        {/* LEFT CAPITAL */}
        <path
          d={`
            M ${x(0.015)} 485
            L ${x(0.095)} 485
            L ${x(0.085)} 450
            L ${x(0.025)} 450 Z
          `}
          fill="rgba(196,154,69,0.14)"
        />

        {/* RIGHT CAPITAL */}
        <path
          d={`
            M ${x(0.905)} 485
            L ${x(0.985)} 485
            L ${x(0.975)} 450
            L ${x(0.915)} 450 Z
          `}
          fill="rgba(196,154,69,0.14)"
        />

        {/* LEFT BASE */}
        <path
          d={`
            M ${x(0.015)} 885
            L ${x(0.095)} 885
            L ${x(0.09)} 900
            L ${x(0.02)} 900 Z
          `}
        />

        {/* RIGHT BASE */}
        <path
          d={`
            M ${x(0.905)} 885
            L ${x(0.985)} 885
            L ${x(0.98)} 900
            L ${x(0.91)} 900 Z
          `}
        />
      </g>

      {/* LEFT LOTUS DECORATION */}
      <g
        transform={`translate(${x(0.05)},885) scale(${lotusScale})`}
        opacity="0.8"
      >
        <path
          d="M0 0 C20 -20 40 -20 60 0 C40 -8 20 -8 0 0"
          fill="rgba(196,154,69,0.2)"
          stroke="#C49A45"
          strokeWidth="0.8"
        />

        <path
          d="M10 0 C30 -35 50 -35 70 0 C50 -12 30 -12 10 0"
          fill="rgba(235,212,202,0.25)"
          stroke="#C49A45"
          strokeWidth="0.7"
        />
      </g>

      {/* RIGHT LOTUS - MIRRORED */}
      <g
        transform={`translate(${x(0.95)},885) scale(${-lotusScale},${lotusScale})`}
        opacity="0.8"
      >
        <path
          d="M0 0 C20 -20 40 -20 60 0 C40 -8 20 -8 0 0"
          fill="rgba(196,154,69,0.2)"
          stroke="#C49A45"
          strokeWidth="0.8"
        />

        <path
          d="M10 0 C30 -35 50 -35 70 0 C50 -12 30 -12 10 0"
          fill="rgba(235,212,202,0.25)"
          stroke="#C49A45"
          strokeWidth="0.7"
        />
      </g>
    </svg>
  );
}


export function Mandala({ className = "", size = 300 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" className={className} fill="none" aria-hidden="true">
      <g transform="translate(100,100)" stroke="#C49A45">
        <circle r="95" strokeWidth="0.8" />
        <circle r="78" strokeWidth="0.6" />
        <circle r="60" strokeWidth="0.8" />
        <circle r="42" strokeWidth="0.6" />
        <circle r="24" strokeWidth="0.8" />
        <circle r="10" strokeWidth="0.6" fill="rgba(196,154,69,0.12)" />
        {[...Array(24)].map((_, i) => (
          <g key={i} transform={`rotate(${i * 15})`}>
            <line x1="0" y1="-24" x2="0" y2="-95" strokeWidth="0.35" opacity="0.7" />
            {i % 3 === 0 && <circle cx="0" cy="-78" r="2.5" fill="#C49A45" fillOpacity="0.4" strokeWidth="0.4" />}
          </g>
        ))}
        {[...Array(12)].map((_, i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <path d="M0 -60 C10 -72 10 -84 0 -95 C-10 -84 -10 -72 0 -60" fill="rgba(196,154,69,0.07)" strokeWidth="0.7" />
            <path d="M0 -42 C6 -50 6 -56 0 -60 C-6 -56 -6 -50 0 -42" fill="rgba(232,212,202,0.15)" strokeWidth="0.6" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function Toran({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 120" className={className} fill="none" aria-hidden="true" preserveAspectRatio="xMidYMin slice">
      <path d="M0 20 Q100 45 200 25 Q300 5 400 25 Q500 45 600 25 Q700 5 800 20" stroke="#7C866B" strokeWidth="3" fill="none"/>
      <path d="M0 20 Q100 45 200 25 Q300 5 400 25 Q500 45 600 25 Q700 5 800 20 L800 0 L0 0 Z" fill="rgba(124,134,107,0.08)"/>
      {/* mango leaves */}
      {[60,140,220,300,380,420,500,580,660,740].map((x, i) => (
        <g key={x} transform={`translate(${x}, ${18 + (i%2)*6}) rotate(${(i%2===0?-8:8)})`}>
          <path d="M0 0 C8 -18 10 -35 0 -50 C-10 -35 -8 -18 0 0" fill="#7C866B" fillOpacity="0.7" stroke="#5E6A52" strokeWidth="0.8"/>
          <line x1="0" y1="0" x2="0" y2="-42" stroke="#5E6A52" strokeWidth="0.6"/>
        </g>
      ))}
      {/* marigolds */}
      {[100,200,300,400,500,600,700].map((x, i) => (
        <g key={x} transform={`translate(${x}, ${38 + (i%2)*5})`}>
          <line x1="0" y1="-18" x2="0" y2="0" stroke="#7C866B" strokeWidth="1"/>
          <circle r="10" fill="#D97706" fillOpacity="0.85" />
          <circle r="7" fill="#F59E0B" fillOpacity="0.9" />
          <circle r="4" fill="#FBBF24" />
          {[0,45,90,135,180,225,270,315].map((a) => (
            <circle key={a} cx={Math.cos(a*Math.PI/180)*7} cy={Math.sin(a*Math.PI/180)*7} r="2.2" fill="#F59E0B" />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function Diya({ className = "", size = 60 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="flameGrad" cx="50%" cy="70%" r="50%">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="40%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#EA580C" stopOpacity="0.2" />
        </radialGradient>
      </defs>
      <g className="diya-glow">
        <motion.ellipse
          cx="30" cy="16" rx="6" ry="10" fill="url(#flameGrad)"
          animate={{ scaleY: [1, 1.12, 0.95, 1.06, 1], scaleX: [1, 0.94, 1.04, 0.97, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "30px", originY: "26px" }}
        />
        <ellipse cx="30" cy="18" rx="3" ry="5" fill="#FFF7D6" opacity="0.9" />
      </g>
      <path d="M14 32 Q30 48 46 32 L42 32 Q30 42 18 32 Z" fill="#C49A45" />
      <ellipse cx="30" cy="32" rx="14" ry="4" fill="#E7C97A" />
      <path d="M18 36 Q30 46 42 36 L40 40 Q30 48 20 40 Z" fill="#8C6424" />
    </svg>
  );
}

export function CornerMotif({ className = "", rotate = 0 }: { className?: string; rotate?: number }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={{ transform: `rotate(${rotate}deg)` }} aria-hidden="true">
      <g fill="none" stroke="#C49A45">
        <path d="M5 5 L55 5 M5 5 L5 55" strokeWidth="1.2" />
        <path d="M5 20 Q25 20 30 35 Q35 20 55 20" strokeWidth="0.8" opacity="0.8" />
        <path d="M20 5 Q20 25 35 30 Q20 35 20 55" strokeWidth="0.8" opacity="0.8" />
        <path d="M15 15 C25 10 35 15 38 28 C25 25 15 30 10 40 C12 28 10 20 15 15 Z" fill="rgba(196,154,69,0.1)" strokeWidth="0.8"/>
        <circle cx="5" cy="5" r="2.5" fill="#C49A45" />
        <circle cx="55" cy="5" r="1.5" fill="#C49A45" opacity="0.6" />
        <circle cx="5" cy="55" r="1.5" fill="#C49A45" opacity="0.6" />
        <path d="M45 12 C50 8 56 10 58 16 C52 18 48 16 45 12 Z" fill="rgba(124,134,107,0.25)" stroke="#7C866B" strokeWidth="0.5"/>
      </g>
    </svg>
  );
}

export function LotusDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-[#C49A45]" />
      <svg width="48" height="24" viewBox="0 0 48 24" fill="none">
        <path d="M24 22 C24 22 10 18 6 8 C14 10 20 14 24 20 C28 14 34 10 42 8 C38 18 24 22 24 22 Z" fill="rgba(235,212,202,0.5)" stroke="#C49A45" strokeWidth="0.8"/>
        <path d="M24 20 C24 20 16 14 14 4 C18 8 22 12 24 16 C26 12 30 8 34 4 C32 14 24 20 24 20 Z" fill="rgba(196,154,69,0.2)" stroke="#C49A45" strokeWidth="0.8"/>
        <circle cx="24" cy="18" r="2" fill="#C49A45" />
      </svg>
      <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-[#C49A45]" />
    </div>
  );
}

export function FallingPetals({ count = 14 }: { count?: number }) {
  // deterministic positions
  const petals = Array.from({ length: count }, (_, i) => ({
    left: (i * 7.3) % 100,
    delay: (i * 0.9) % 12,
    duration: 10 + (i % 5) * 2,
    size: 10 + (i % 4) * 4,
    drift: (i % 2 === 0 ? 1 : -1) * (20 + (i % 3) * 15),
    type: i % 3,
  }));
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {petals.map((p, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${p.left}%`, top: "-5%" }}
          animate={{ y: ["0vh", "110vh"], x: [0, p.drift], rotate: [0, 220], opacity: [0, 0.75, 0.5, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
        >
          {p.type === 0 ? (
            <svg width={p.size} height={p.size} viewBox="0 0 20 20">
              <path d="M10 2 C14 6 16 10 10 18 C4 10 6 6 10 2Z" fill="#F2A65A" fillOpacity="0.8" />
            </svg>
          ) : p.type === 1 ? (
            <svg width={p.size} height={p.size} viewBox="0 0 20 20">
              <path d="M10 2 C14 6 16 10 10 18 C4 10 6 6 10 2Z" fill="#E8B4A8" fillOpacity="0.7" />
            </svg>
          ) : (
            <svg width={p.size * 0.8} height={p.size * 0.8} viewBox="0 0 20 20">
              <circle cx="10" cy="10" r="4" fill="#E7C97A" fillOpacity="0.6" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export function GaneshMotif({ className = "" }: { className?: string }) {
  // Respectful, minimal auspicious symbol (Om) rather than deity illustration
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="none" stroke="#C49A45" strokeWidth="1" opacity="0.6" />
      <circle cx="40" cy="40" r="30" fill="rgba(196,154,69,0.06)" stroke="#C49A45" strokeWidth="0.6" opacity="0.5" />
      <text x="40" y="48" textAnchor="middle" fontSize="34" fill="#C49A45" fontFamily="Noto Serif Devanagari, serif">ॐ</text>
    </svg>
  );
}
