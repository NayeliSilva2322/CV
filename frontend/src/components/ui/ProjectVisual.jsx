// Ilustraciones SVG por proyecto, usadas cuando el proyecto aún no tiene
// imagen o video propio (project.image / project.video).

function Radar() {
  const rings = [22, 44, 66, 88];
  return (
    <>
      <defs>
        <radialGradient id="pv-cell-a" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff7a29" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ff7a29" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pv-cell-b" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22c3ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#22c3ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pv-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#22c3ff" stopOpacity="0" />
          <stop offset="100%" stopColor="#22c3ff" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {rings.map((r) => (
        <circle key={r} cx="200" cy="100" r={r} fill="none" stroke="#22c3ff" strokeOpacity="0.22" />
      ))}
      <line x1="200" y1="8" x2="200" y2="192" stroke="#22c3ff" strokeOpacity="0.12" />
      <line x1="108" y1="100" x2="292" y2="100" stroke="#22c3ff" strokeOpacity="0.12" />
      <path d="M200 100 L288 76 A88 88 0 0 1 288 124 Z" fill="url(#pv-sweep)" />
      <ellipse cx="236" cy="72" rx="26" ry="16" fill="url(#pv-cell-b)" />
      <ellipse cx="170" cy="128" rx="34" ry="20" fill="url(#pv-cell-b)" />
      <ellipse cx="174" cy="126" rx="14" ry="9" fill="url(#pv-cell-a)" />
      <ellipse cx="252" cy="118" rx="12" ry="8" fill="url(#pv-cell-a)" />
      <circle cx="200" cy="100" r="3" fill="#22c3ff" />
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
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" fill="#eef0f6" fillOpacity="0.6" />
      ))}
      <ellipse cx="210" cy="108" rx="150" ry="46" fill="none" stroke="#8b7bff" strokeOpacity="0.25" transform="rotate(-12 210 108)" />
      {links.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="#22c3ff" strokeOpacity="0.35"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 1 ? 7 : 4} fill={i === 1 ? "#ff7a29" : "#22c3ff"} />
      ))}
      <circle cx="330" cy="58" r="16" fill="url(#pv-planet)" />
    </>
  );
}

function Legal() {
  const doc = (x, y, highlight) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="92" height="118" rx="4" fill="#12141b" stroke="#ff9d4d" strokeOpacity="0.35" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect
          key={i}
          x={x + 12}
          y={y + 16 + i * 13}
          width={i % 3 === 2 ? 46 : 68}
          height="4"
          rx="2"
          fill={highlight && i === 3 ? "#ff7a29" : "#a6acbe"}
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
      <path d="M226 87 C 256 87, 262 100, 290 100" fill="none" stroke="#ff7a29" strokeOpacity="0.7" strokeDasharray="4 4" />
      <rect x="292" y="74" width="62" height="52" rx="8" fill="#12141b" stroke="#22c3ff" strokeOpacity="0.55" />
      <circle cx="312" cy="100" r="5" fill="#22c3ff" />
      <rect x="322" y="92" width="22" height="4" rx="2" fill="#22c3ff" fillOpacity="0.7" />
      <rect x="322" y="104" width="16" height="4" rx="2" fill="#22c3ff" fillOpacity="0.4" />
    </>
  );
}

const SCENES = { radar: Radar, space: Space, legal: Legal };

export default function ProjectVisual({ type }) {
  const Scene = SCENES[type];
  if (!Scene) return null;
  return (
    <svg className="project-visual" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Scene />
    </svg>
  );
}
