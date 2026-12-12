// Genera el CV en Word (.docx), ES y EN, con los mismos textos y enlaces que el PDF.
// Uso (una vez: npm install, dentro de cv-generator/):
//   python3 -c "import json; from cv_content import CONTENT; json.dump(CONTENT, open('cv.json','w'), ensure_ascii=False)"
//   node build_docx.js cv.json <carpeta_salida>
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, AlignmentType, TabStopType,
  LevelFormat, BorderStyle,
} = require("docx");

const [, , jsonPath, outDir] = process.argv;
const CONTENT = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

const ACCENT = "0B6E99";
const INK = "1A1A1A";
const MUTED = "555555";
const FONT = "Calibri";
const BODY = 21; // 10.5 pt, igual que el PDF
// A4 con márgenes de 16 mm (laterales) y 13 mm (arriba/abajo), como el PDF
const MARGIN_X = 907;
const MARGIN_Y = 737;
const TEXT_W = 11906 - 2 * MARGIN_X;

const decode = (s) => s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");

// Convierte el marcado del contenido (<b>, <i>, <u>, <a href>, <br/>) en runs de Word.
function runs(markup, base = {}) {
  const out = [];
  const re = /<a href="([^"]+)"[^>]*>(.*?)<\/a>|<br\/>|<(\/?)(b|i|u)>|([^<]+)/g;
  const st = { bold: false, italics: false };
  let m;
  const text = (t, extra = {}) => new TextRun({ text: decode(t), font: FONT, size: BODY, color: INK, ...base, bold: base.bold || st.bold, italics: base.italics || st.italics, ...extra });
  while ((m = re.exec(markup))) {
    if (m[1]) {
      const label = m[2].replace(/<\/?u>/g, "");
      out.push(new ExternalHyperlink({ link: m[1], children: [text(label, { color: ACCENT, underline: {} })] }));
    } else if (m[0] === "<br/>") {
      out.push(new TextRun({ break: 1 }));
    } else if (m[4]) {
      const on = m[3] !== "/";
      if (m[4] === "b") st.bold = on;
      if (m[4] === "i") st.italics = on;
    } else if (m[5]) {
      out.push(text(m[5]));
    }
  }
  return out;
}

const section = (title) => new Paragraph({
  keepNext: true,
  spacing: { before: 140, after: 60 },
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 1 } },
  children: [new TextRun({ text: title.toUpperCase(), font: FONT, size: 23, bold: true, color: ACCENT })],
});

const bullet = (markup) => new Paragraph({
  numbering: { reference: "dots", level: 0 },
  spacing: { after: 20 },
  children: runs(markup),
});

function entry(item) {
  const ps = [
    new Paragraph({
      keepNext: true,
      tabStops: [{ type: TabStopType.RIGHT, position: TEXT_W }],
      spacing: { before: 60 },
      children: [...runs(item.title, { bold: true }), new TextRun({ text: `\t${decode(item.date || "")}`, font: FONT, size: 20, color: MUTED })],
    }),
  ];
  if (item.sub) ps.push(new Paragraph({ keepNext: true, children: runs(item.sub, { italics: true, color: MUTED }) }));
  (item.bullets || []).forEach((b) => ps.push(bullet(b)));
  return ps;
}

function build(lang) {
  const c = CONTENT[lang];
  const kids = [
    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: c.name, font: FONT, size: 44, bold: true, color: INK })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 40 }, children: runs(c.headline, { size: 22, color: ACCENT }) }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 40, after: 60 }, children: runs(c.contact, { size: 19, color: MUTED }) }),
    section(c.labels.summary),
    new Paragraph({ alignment: AlignmentType.JUSTIFIED, children: runs(c.summary) }),
    section(c.labels.experience), ...c.experience.flatMap(entry),
    section(c.labels.projects), ...c.projects.flatMap(entry),
    section(c.labels.education), ...c.education.flatMap(entry),
    section(c.labels.recognition), ...c.recognition.map(bullet),
    section(c.labels.certifications), ...c.certifications.map(bullet),
    section(c.labels.community), ...c.community.map(bullet),
    section(c.labels.skills), ...c.skills.map(([k, v]) => bullet(`<b>${k}:</b> ${v}`)),
  ];
  const doc = new Document({
    creator: "Cyndi Silva Abanto",
    title: c.meta_title,
    styles: { default: { document: { run: { font: FONT, size: BODY } } } },
    numbering: {
      config: [{
        reference: "dots",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 200 } }, run: { color: ACCENT } } }],
      }],
    },
    sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: MARGIN_Y, bottom: MARGIN_Y, left: MARGIN_X, right: MARGIN_X } } }, children: kids }],
  });
  // Solo el nombre del archivo: nunca se escribe fuera de la carpeta de salida
  const out = path.join(outDir, path.basename(c.filename).replace(/\.pdf$/, ".docx"));
  return Packer.toBuffer(doc).then((buf) => { fs.writeFileSync(out, buf); console.log("OK", out); });
}

fs.mkdirSync(outDir, { recursive: true });
Promise.all(Object.keys(CONTENT).map(build));
