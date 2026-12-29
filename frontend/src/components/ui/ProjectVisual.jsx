// Ilustraciones SVG por proyecto, usadas cuando el proyecto aún no tiene
// imagen o video propio (project.image / project.video).

function Radar() {
  const rings = [22, 44, 66, 88];
  return (
    <>
      <defs>
        <radialGradient id="pv-cell-a" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent-orange)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent-orange)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pv-cell-b" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent-sky)" stopOpacity="0.85" />
          <stop offset="100%" stopColor="var(--accent-sky)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pv-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--accent-sky)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--accent-sky)" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {rings.map((r) => (
        <circle key={r} cx="200" cy="100" r={r} fill="none" stroke="var(--accent-sky)" strokeOpacity="0.22" />
      ))}
      <line x1="200" y1="8" x2="200" y2="192" stroke="var(--accent-sky)" strokeOpacity="0.12" />
      <line x1="108" y1="100" x2="292" y2="100" stroke="var(--accent-sky)" strokeOpacity="0.12" />
      <path d="M200 100 L288 76 A88 88 0 0 1 288 124 Z" fill="url(#pv-sweep)" />
      <ellipse cx="236" cy="72" rx="26" ry="16" fill="url(#pv-cell-b)" />
      <ellipse cx="170" cy="128" rx="34" ry="20" fill="url(#pv-cell-b)" />
      <ellipse cx="174" cy="126" rx="14" ry="9" fill="url(#pv-cell-a)" />
      <ellipse cx="252" cy="118" rx="12" ry="8" fill="url(#pv-cell-a)" />
      <circle cx="200" cy="100" r="3" fill="var(--accent-sky)" />
    </>
  );
}

function Space() {
  const nodes = [
    [128, 62], [176, 118], [214, 70], [262, 132], [292, 84], [236, 160], [150, 150],
  ];
  const links = [[0, 1], [1, 2], [2, 4], [1, 3], [3, 4], [3, 5], [1, 6], [2, 3]];
  const stars = [[40, 30], [360, 42], [330, 170], [70, 160], [380, 110], [22, 96], [110, 18]];
  return (
    <>
      <defs>
        <radialGradient id="pv-planet" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#8b7bff" />
          <stop offset="100%" stopColor="#2a1f66" />
        </radialGradient>
      </defs>
      {stars.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" fill="var(--text-primary)" fillOpacity="0.6" />
      ))}
      <ellipse cx="210" cy="108" rx="150" ry="46" fill="none" stroke="#8b7bff" strokeOpacity="0.25" transform="rotate(-12 210 108)" />
      {links.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="var(--accent-sky)" strokeOpacity="0.35"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 1 ? 7 : 4} fill={i === 1 ? "var(--accent-orange)" : "var(--accent-sky)"} />
      ))}
      <circle cx="330" cy="58" r="16" fill="url(#pv-planet)" />
    </>
  );
}

function Legal() {
  const doc = (x, y, highlight) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="92" height="118" rx="4" fill="var(--surface-raised)" stroke="var(--signal-amber)" strokeOpacity="0.35" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect
          key={i}
          x={x + 12}
          y={y + 16 + i * 13}
          width={i % 3 === 2 ? 46 : 68}
          height="4"
          rx="2"
          fill={highlight && i === 3 ? "var(--accent-orange)" : "var(--text-secondary)"}
          fillOpacity={highlight && i === 3 ? 0.95 : 0.28}
        />
      ))}
    </g>
  );
  return (
    <>
      {doc(70, 52, false)}
      {doc(98, 38, false)}
      {doc(126, 24, true)}
      <path d="M226 87 C 256 87, 262 100, 290 100" fill="none" stroke="var(--accent-orange)" strokeOpacity="0.7" strokeDasharray="4 4" />
      <rect x="292" y="74" width="62" height="52" rx="8" fill="var(--surface-raised)" stroke="var(--accent-sky)" strokeOpacity="0.55" />
      <circle cx="312" cy="100" r="5" fill="var(--accent-sky)" />
      <rect x="322" y="92" width="22" height="4" rx="2" fill="var(--accent-sky)" fillOpacity="0.7" />
      <rect x="322" y="104" width="16" height="4" rx="2" fill="var(--accent-sky)" fillOpacity="0.4" />
    </>
  );
}


function Agent() {
  return (
    <>
      <rect x="60" y="46" width="150" height="40" rx="12" fill="var(--surface-raised)" stroke="var(--accent-sky)" strokeOpacity="0.5" />
      <rect x="74" y="60" width="90" height="5" rx="2.5" fill="var(--text-secondary)" fillOpacity="0.5" />
      <rect x="74" y="70" width="60" height="5" rx="2.5" fill="var(--text-secondary)" fillOpacity="0.3" />
      <rect x="190" y="104" width="150" height="54" rx="12" fill="var(--surface-raised)" stroke="#3ddc97" strokeOpacity="0.5" />
      <rect x="204" y="118" width="110" height="5" rx="2.5" fill="#3ddc97" fillOpacity="0.7" />
      <rect x="204" y="128" width="80" height="5" rx="2.5" fill="var(--text-secondary)" fillOpacity="0.35" />
      <rect x="204" y="138" width="96" height="5" rx="2.5" fill="var(--text-secondary)" fillOpacity="0.35" />
      <rect x="236" y="40" width="40" height="32" rx="6" fill="none" stroke="var(--accent-orange)" strokeOpacity="0.8" />
      <circle cx="248" cy="52" r="4" fill="var(--accent-orange)" />
      <path d="M240 68 L252 58 L262 64 L272 54" fill="none" stroke="var(--accent-orange)" strokeWidth="2" />
      <path d="M210 66 C 226 66, 226 56, 236 56" fill="none" stroke="var(--accent-sky)" strokeDasharray="3 4" />
      <circle cx="120" cy="140" r="16" fill="none" stroke="var(--accent-sky)" strokeOpacity="0.6" />
      <circle cx="120" cy="140" r="5" fill="var(--accent-sky)" />
      <path d="M136 140 L190 132" stroke="var(--accent-sky)" strokeOpacity="0.5" strokeDasharray="3 4" />
    </>
  );
}

function Shield() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={40 + i * 8} y={40 + i * 26} width="130" height="18" rx="9" fill="var(--surface-raised)" stroke={i === 2 ? "var(--accent-orange)" : "var(--edge)"} />
      ))}
      <rect x="64" y="98" width="70" height="4" rx="2" fill="var(--accent-orange)" />
      <path d="M270 40 L320 58 L320 102 C 320 132, 296 150, 270 160 C 244 150, 220 132, 220 102 L220 58 Z" fill="var(--accent-sky)" fillOpacity="0.12" stroke="var(--accent-sky)" strokeOpacity="0.7" />
      <path d="M250 100 L265 115 L292 86" fill="none" stroke="var(--accent-sky)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M176 99 L214 99" stroke="var(--accent-orange)" strokeDasharray="4 4" />
    </>
  );
}

function People() {
  const heads = [[90, 120], [130, 104], [170, 126], [210, 100], [250, 122], [290, 106], [320, 130]];
  return (
    <>
      {heads.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="11" fill="var(--accent-deep)" />
          <rect x={x - 16} y={y + 14} width="32" height="34" rx="12" fill="var(--shade-1)" />
          <rect x={x - 17} y={y - 17} width="34" height="34" rx="4" fill="none" stroke={i % 3 === 1 ? "var(--accent-orange)" : "var(--accent-sky)"} strokeWidth="1.6" />
        </g>
      ))}
      <rect x="22" y="22" width="64" height="20" rx="10" fill="var(--surface-raised)" stroke="var(--accent-sky)" strokeOpacity="0.6" />
      <circle cx="36" cy="32" r="4" fill="#3ddc97" />
      <rect x="46" y="30" width="30" height="4" rx="2" fill="var(--text-secondary)" fillOpacity="0.6" />
    </>
  );
}

function Wave() {
  const bars = Array.from({ length: 46 }, (_, i) => {
    const h = 8 + Math.abs(Math.sin(i * 0.55) * 34) + Math.abs(Math.sin(i * 1.7) * 18);
    return { x: 26 + i * 7.6, h };
  });
  return (
    <>
      <path d="M0 150 C 80 140, 120 160, 200 150 S 330 140, 400 152" fill="none" stroke="var(--accent-deep)" strokeOpacity="0.6" />
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={96 - b.h / 2} width="3.6" height={b.h} rx="1.8" fill={i > 20 && i < 28 ? "var(--accent-orange)" : "var(--accent-sky)"} fillOpacity={i > 20 && i < 28 ? 0.95 : 0.55} />
      ))}
      <path d="M300 160 q 14 -10 28 0 q 14 10 28 0" fill="none" stroke="#8be0c0" strokeWidth="2" />
    </>
  );
}

function Chart() {
  const pts = [[40, 140], [90, 128], [140, 132], [190, 104], [240, 110], [290, 80], [340, 62]];
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return (
    <>
      {[0, 1, 2, 3].map((i) => <line key={i} x1="30" x2="370" y1={50 + i * 32} y2={50 + i * 32} stroke="var(--edge)" strokeDasharray="2 5" />)}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={52 + i * 52} y={150 - (20 + i * 9)} width="22" height={20 + i * 9} rx="3" fill="var(--accent-sky)" fillOpacity="0.18" />
      ))}
      <path d={`${d} L340 160 L40 160 Z`} fill="var(--accent-orange)" fillOpacity="0.08" />
      <path d={d} fill="none" stroke="var(--accent-orange)" strokeWidth="2.5" strokeLinejoin="round" />
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.5" fill="var(--accent-orange)" />)}
    </>
  );
}

const SCENES = { radar: Radar, space: Space, legal: Legal, agent: Agent, shield: Shield, people: People, wave: Wave, chart: Chart };

export default function ProjectVisual({ type }) {
  const Scene = SCENES[type];
  if (!Scene) return null;
  return (
    <svg className="project-visual" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Scene />
    </svg>
  );
}
