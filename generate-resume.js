const fs = require('fs');
const path = require('path');

/**
 * Generates a clean single-page PDF resume for L. Gayathri (zero dependencies).
 * Layout is automatic: text wraps and y-position moves down by itself.
 */

// ---------- RESUME CONTENT (edit here) ----------
const R = {
  name: 'L. GAYATHRI',
  contact: '8667749412 | gayathri20080120@gmail.com |https://github.com/gayathri20080120| Salem, Tamil Nadu',
  summary:
    'Second-year B.E. Computer Science and Engineering student interested in full-stack web development. Completed internship training in MERN Stack development at Livewire, Salem. Built a personal portfolio website and continuing to improve practical skills in frontend, backend, and database technologies.',
  skills: [
    ['Core Skills', 'Problem-solving, logical thinking, teamwork, time management, adaptability, quick learning'],
    ['Technical Skills', 'HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, MongoDB, Python, C, C++, Git and GitHub']
  ],
  internship: {
    title: 'Livewire, Salem | Full Stack Development (MERN Stack) | November–December 2026',
    points: [
      'Practised HTML fundamentals, webpage structure, forms, and basic frontend development.',
      'Created practice webpages, including a personal profile page and a student registration form.',
      'Learned frontend and backend concepts using MERN Stack technologies.',
      'Practised basic server-side work with Node.js and Express.js, and MongoDB database operations.'
    ]
  },
  projects: [
    {
      title: 'Personal Portfolio Website',
      points: ['Created a personal website to present profile details, technical skills, and project information using HTML and CSS.']
    },
    {
      title: 'Hospital Management System (Planned)',
      points: ['Planned as a web-based project using Model–View–Controller (MVC) architecture; development has not yet started.']
    }
  ],
  education: [
    'B.E. Computer Science and Engineering — Mahendra College of Engineering | 2025–Present',
    'HSC (12th) — Government Girls Higher Secondary School, Salem | 2025 | 59.17%',
    'SSLC (10th) — Government Girls Higher Secondary School, Salem | 2023 | 70.20%'
  ],
  languages: 'Tamil, English'
};
// -------------------------------------------------

const BLUE = '0.06 0.45 0.65';
const DARK = '0.1 0.14 0.22';
const BODY = '0.15 0.2 0.28';
const MUTED = '0.35 0.42 0.52';
const LEFT = 54, RIGHT = 558;
const BODY_SIZE = 10.5;

const items = [];
const rules = [];
let y = 760;

function wrap(t, size, maxW) {
  const maxChars = Math.floor(maxW / (size * 0.5));
  const words = t.split(' ');
  const out = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > maxChars) { out.push(line); line = w; }
    else line = (line + ' ' + w).trim();
  }
  if (line) out.push(line);
  return out;
}

function text(t, { font = 'F1', size = BODY_SIZE, color = BODY, x = LEFT, gap = 3, center = false,shift=0 } = {}) {
  y -= size;
  let px = x;
  if (center) px = (LEFT + RIGHT) / 2 - (t.length * size * 0.5) / 2-shift;
  items.push({ text: t, font, size, x: px, y, color });
  y -= gap;
}

function para(t, opts = {}) {
  const size = opts.size || BODY_SIZE;
  for (const l of wrap(t, size, RIGHT - LEFT)) text(l, opts);
}

function bullet(t, size = BODY_SIZE) {
  wrap(t, size, RIGHT - 78).forEach((l, i) => {
    if (i === 0) text('• ' + l, { size, x: 66, gap: 2 });
    else text(l, { size, x: 76, gap: 2 });
  });
}

function heading(t) {
  y -= 8;
  text(t, { font: 'F2', size: 12, color: BLUE, gap: 2 });
  rules.push(y);
  y -= 3;
}

// ---------- BUILD CONTENT ----------
text(R.name, { font: 'F2', size: 22, color: '0.07 0.11 0.24', gap: 3, center: true });
text(R.contact, { size: 9.5, color: MUTED, gap: 2, center: true ,text-align:center,shift:15});

heading('PROFESSIONAL SUMMARY');
para(R.summary);

heading('SKILLS');
for (const [label, val] of R.skills) para(`${label}: ${val}`);

heading('INTERNSHIP EXPERIENCE');
text(R.internship.title, { font: 'F2', size: 10.5, color: DARK });
R.internship.points.forEach((p) => bullet(p));

heading('PROJECTS');
R.projects.forEach((p, i) => {
  if (i) y -= 3;
  text(p.title, { font: 'F2', size: 10.5, color: DARK });
  p.points.forEach((pt) => bullet(pt));
});

heading('EDUCATION');
R.education.forEach((e) => para(e));

heading('LANGUAGES');
para(R.languages);

if (y < 30) console.warn('WARNING: Content one page ku mela pogudhu. BODY_SIZE kuraichchu paaru.');

// ---------- PDF WRITER ----------
// Standard PDF encoding: map special characters to octal codes
const esc = (s) =>
  s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
   .replace(/•/g, '\\267').replace(/–/g, '\\261').replace(/—/g, '\\320');

function buildPdfBuffer() {
  let content = `${BLUE} RG 0.8 w\n`;
  for (const ry of rules) content += `${LEFT} ${ry} m ${RIGHT} ${ry} l S\n`;
  for (const l of items) {
    content += `BT /${l.font} ${l.size} Tf ${l.color} rg 1 0 0 1 ${l.x.toFixed(1)} ${l.y.toFixed(1)} Tm (${esc(l.text)}) Tj ET\n`;
  }

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}endstream\nendobj\n`
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'latin1'));
    pdf += obj;
  }
  const xrefPos = Buffer.byteLength(pdf, 'latin1');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return Buffer.from(pdf, 'latin1');
}

const outDir = path.join(__dirname, '..', 'assets');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'Gayathri_Resume.pdf');
fs.writeFileSync(outPath, buildPdfBuffer());
console.log('Generated resume PDF at:', outPath, '| last y =', y.toFixed(0));
