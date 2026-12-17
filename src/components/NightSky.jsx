import { useMemo } from "react";

// Seeded random so the stars don't jump around between renders.
const seeded = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

export default function NightSky() {
  const stars = useMemo(() => {
    const r = seeded(42);
    return Array.from({ length: 70 }, (_, i) => ({
      id: i,
      left: r() * 100,
      top: r() * 62,
      size: 1 + r() * 2.2,
      delay: r() * 5,
      dur: 2 + r() * 4,
    }));
  }, []);

  return (
    <div className="sky" aria-hidden="true">
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <div className="aurora aurora-3" />

      {stars.map((s) => (
        <span
          key={s.id}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}

      <span className="shooting-star" />
      <span className="shooting-star shooting-star--late" />

      <div className="moon">
        <div className="moon-crater c1" />
        <div className="moon-crater c2" />
        <div className="moon-crater c3" />
      </div>

      <div className="sleigh-flight">
        <div className="sleigh">
          <span className="sleigh-deer lead">🦌</span>
          <span className="sleigh-deer">🦌</span>
          <span className="sleigh-deer">🦌</span>
          <span className="sleigh-santa">🛷</span>
          <span className="sleigh-rider">🎅</span>
        </div>
        <div className="sleigh-trail" />
      </div>

      <Village />
    </div>
  );
}

function Village() {
  const windows = [
    [210, 238], [232, 238], [520, 222], [548, 222], [880, 236], [1180, 230], [1206, 230],
  ];
  return (
    <svg className="village" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="hillBack" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2b3a6b" />
          <stop offset="1" stopColor="#1a2450" />
        </linearGradient>
        <linearGradient id="hillFront" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#eef4ff" />
          <stop offset="1" stopColor="#c9d8f5" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#ffd77a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffd77a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path d="M0 200 Q 180 140 360 190 T 720 170 T 1080 185 T 1440 160 V320 H0Z" fill="url(#hillBack)" />

      {/* pines */}
      {[60, 120, 330, 400, 640, 700, 960, 1020, 1310, 1380].map((x, i) => (
        <g key={x} transform={`translate(${x} ${180 + (i % 3) * 8})`} className="pine">
          <path d="M0 -60 L22 0 H-22Z M0 -42 L26 18 H-26Z" fill="#14324a" />
          <path d="M0 -60 L8 -38 H-8Z" fill="#eaf2ff" opacity="0.8" />
          <rect x="-3" y="18" width="6" height="10" fill="#0e1f33" />
        </g>
      ))}

      {/* houses */}
      <g fill="#1b2140">
        <path d="M190 260 V225 L222 198 L254 225 V260Z" />
        <path d="M500 260 V210 L534 182 L568 210 V260Z" />
        <path d="M860 260 V222 L890 198 L920 222 V260Z" />
        <path d="M1160 260 V218 L1193 190 L1226 218 V260Z" />
      </g>
      <g fill="#f3f7ff">
        <path d="M186 226 L222 195 L258 226 L250 226 L222 203 L194 226Z" />
        <path d="M496 211 L534 179 L572 211 L563 211 L534 187 L505 211Z" />
        <path d="M856 223 L890 195 L924 223 L916 223 L890 202 L864 223Z" />
        <path d="M1156 219 L1193 187 L1230 219 L1221 219 L1193 195 L1165 219Z" />
      </g>
      {windows.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x + 5} cy={y + 6} r="20" fill="url(#glow)" className="window-glow" style={{ animationDelay: `${i * 0.7}s` }} />
          <rect x={x} y={y} width="11" height="12" rx="1.5" fill="#ffd77a" className="window" style={{ animationDelay: `${i * 0.7}s` }} />
        </g>
      ))}

      <path d="M0 262 Q 240 236 480 258 T 960 252 T 1440 246 V320 H0Z" fill="url(#hillFront)" />
    </svg>
  );
}
