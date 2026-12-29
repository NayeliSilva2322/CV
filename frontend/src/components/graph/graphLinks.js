// Relaciones entre ramas de temas distintos. Salen del propio contenido:
// - proyecto -> publicaciones que declara (`research`)
// - proyecto -> categorías de skills que declara (`skills`)
// - puesto   -> categorías cuyas herramientas nombra en sus logros
// Si una rama se relaciona con MANY o más categorías, se une al tema Skills
// completo (3.er nivel con 2.º nivel) en lugar de repetir la línea.
const MANY = 4;

// Relaciones que el texto cuenta pero los datos no declaran
const STATED = [
  ["proyectos:0", "investigacion:4"], // PiuraNet: tesis financiada por PROCIENCIA
  ["voluntariado:0", "skills:0"], // My Agents LATAM: comunidad de agentes de IA
  ["sobre-mi:1", "skills:1"], // Formación: especialización en Computer Vision
  ["sobre-mi:2", "skills"], // Certificaciones: agentes, SQL, deep learning, cloud
  ["contacto:2", "proyectos"], // GitHub: código de los proyectos
];

const words = (name) => new RegExp(`(?:^|[^\\p{L}\\d])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\d])`, "iu");

export function buildLinks(t, nodes) {
  const groups = t.skillGroups.map((g) => [...g.core, ...g.items]);
  const pairs = [];
  const toSkills = (id, found) => {
    if (found.length >= MANY) pairs.push([id, "skills"]);
    else found.forEach((g) => pairs.push([id, `skills:${g}`]));
  };
  t.projects.forEach((p, i) => {
    (p.research || []).forEach((r) => pairs.push([`proyectos:${i}`, `investigacion:${r}`]));
    toSkills(`proyectos:${i}`, groups.flatMap((g, k) => (g.some((s) => p.skills?.includes(s)) ? [k] : [])));
  });
  t.experience.forEach((job, i) => {
    const text = job.bullets.join(" ");
    toSkills(`experiencia:${i}`, groups.flatMap((g, k) => (g.some((s) => words(s).test(text)) ? [k] : [])));
  });
  const known = new Set(nodes.map((n) => n.id));
  return [...pairs, ...STATED].filter(([a, b]) => known.has(a) && known.has(b)).map(([a, b]) => ({ id: `${a}~${b}`, a, b }));
}
