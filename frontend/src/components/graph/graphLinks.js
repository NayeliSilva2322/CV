// Relaciones entre ramas de temas distintos y evidencia de cada herramienta.
// Todo sale del contenido del sitio: lo que cada proyecto declara y lo que el
// texto de los puestos, certificaciones y voluntariado nombra.

// Otras formas en que el texto nombra una herramienta
const ALIASES = {
  "Agentic AI": ["agentes de IA", "AI agents", "AI Agent"],
  MCP: ["Model Context Protocol"],
  "Hugging Face Transformers": ["Hugging Face"],
  "Microsoft Azure": ["Azure"],
  OCI: ["Oracle Cloud Infrastructure"],
  "Power Platform": ["Power Apps", "Power Automate"],
};

// "Pandas / NumPy / Dask" -> cada parte; "Modelado de procesos (UML)" -> UML
function namesOf(tool) {
  const inside = tool.match(/\(([^)]+)\)/)?.[1];
  return [...tool.replace(/\s*\([^)]*\)/, "").split(" / "), ...(inside ? [inside] : []), ...(ALIASES[tool] || [])];
}

function matcher(tool) {
  const any = namesOf(tool).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "[\\s-]")).join("|");
  return new RegExp(`(?:^|[^\\p{L}\\d])(?:${any})(?![\\p{L}\\d])`, "iu");
}

// Dónde se usó una herramienta: [{ hub, index, title, meta, text }]
export function evidenceOf(t, tool) {
  const re = matcher(tool);
  const out = [];
  t.projects.forEach((p, index) => {
    if (p.skills?.includes(tool)) out.push({ hub: "proyectos", index, title: p.title, meta: p.period, text: p.summary });
  });
  t.experience.forEach((job, index) => {
    const bullet = job.bullets.find((b) => re.test(b));
    if (bullet) out.push({ hub: "experiencia", index, title: job.role, meta: `${job.company} · ${job.period}`, text: bullet });
  });
  t.volunteering.forEach((v, index) => {
    if (re.test(v.text)) out.push({ hub: "voluntariado", index, title: v.org, meta: v.role, text: v.text });
  });
  const { education, certifications } = t.profile;
  const study = education.find((e) => re.test(e.title));
  if (study) out.push({ hub: "sobre-mi", index: 1, title: study.title, meta: `${study.school} · ${study.period}` });
  const certs = certifications.filter((c) => re.test(c.name));
  if (certs.length) out.push({ hub: "sobre-mi", index: 2, title: certs.map((c) => c.name).join(" · "), meta: t.about.certificationsLabel });
  return out;
}

export const idOf = (e) => `${e.hub}:${e.index}`;

// Si una rama toca MANY o más categorías, se une al tema Skills completo
// (3.er nivel con 2.º nivel) en lugar de repetir la línea.
const MANY = 4;

// Relaciones que el texto cuenta pero los datos no declaran
const STATED = [
  ["proyectos:0", "investigacion:4"], // PiuraNet: tesis financiada por PROCIENCIA
  ["contacto:2", "proyectos"], // GitHub: código de los proyectos
];

export function buildLinks(t, nodes) {
  const pairs = [];
  t.projects.forEach((p, i) => (p.research || []).forEach((r) => pairs.push([`proyectos:${i}`, `investigacion:${r}`])));
  const touched = {}; // rama -> categorías donde hay evidencia
  t.skillGroups.forEach((g, k) => [...g.core, ...g.items].forEach((tool) => {
    evidenceOf(t, tool).forEach((e) => (touched[idOf(e)] ||= new Set()).add(k));
  }));
  Object.entries(touched).forEach(([id, groups]) => {
    if (groups.size >= MANY) pairs.push([id, "skills"]);
    else groups.forEach((k) => pairs.push([id, `skills:${k}`]));
  });
  const known = new Set(nodes.map((n) => n.id));
  return [...pairs, ...STATED].filter(([a, b]) => known.has(a) && known.has(b)).map(([a, b]) => ({ id: `${a}~${b}`, a, b }));
}
