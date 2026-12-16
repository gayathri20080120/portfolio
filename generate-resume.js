const fs = require('fs');
const path = require('path');

/**
 * Generates a clean, valid single-page PDF resume for Gayathri with zero external dependencies.
 */
function buildPdfBuffer() {
  const lines = [
    { text: 'GAYATHRI', font: 'F2', size: 22, x: 54, y: 748, color: '0.07 0.11 0.24' },
    { text: 'B.E. Computer Science Engineering Student | Aspiring Full Stack Developer', font: 'F1', size: 11, x: 54, y: 728, color: '0.25 0.35 0.55' },
    { text: 'Email: gayathri20080120@gmail.com  |  LinkedIn: linkedin.com/in/gayathri-loganathan-', font: 'F1', size: 9.2, x: 54, y: 710, color: '0.35 0.42 0.52' },
    { text: 'GitHub: github.com/gayathri20080120/Fullstak-development', font: 'F1', size: 9.2, x: 54, y: 697, color: '0.35 0.42 0.52' },

    { text: 'EDUCATION', font: 'F2', size: 12, x: 54, y: 675, color: '0.06 0.45 0.65' },
    { text: 'Bachelor of Engineering (B.E.) in Computer Science & Engineering', font: 'F2', size: 10.5, x: 54, y: 656, color: '0.1 0.14 0.22' },
    { text: 'Focus: Full Stack Web Development, Data Structures & Algorithms, Database Management Systems', font: 'F1', size: 9.8, x: 54, y: 641, color: '0.25 0.3 0.38' },

    { text: 'TECHNICAL SKILLS', font: 'F2', size: 12, x: 54, y: 606, color: '0.06 0.45 0.65' },
    { text: 'Frontend: HTML5, CSS3, JavaScript (ES6+), Responsive Web Design, React', font: 'F1', size: 10, x: 54, y: 587, color: '0.15 0.2 0.28' },
    { text: 'Backend & Database: Node.js, Express.js, MongoDB, RESTful APIs', font: 'F1', size: 10, x: 54, y: 571, color: '0.15 0.2 0.28' },
    { text: 'Programming Languages: C, C++, JavaScript', font: 'F1', size: 10, x: 54, y: 555, color: '0.15 0.2 0.28' },

    { text: 'INTERNSHIP EXPERIENCE', font: 'F2', size: 12, x: 54, y: 520, color: '0.06 0.45 0.65' },
    { text: 'Full Stack Development Intern (MERN Stack)', font: 'F2', size: 10.5, x: 54, y: 501, color: '0.1 0.14 0.22' },
    { text: '- Built responsive user interfaces using React, HTML5, CSS3, and modern JavaScript.', font: 'F1', size: 9.8, x: 64, y: 485, color: '0.22 0.27 0.35' },
    { text: '- Developed RESTful backend APIs with Node.js and Express.js for full CRUD operations.', font: 'F1', size: 9.8, x: 64, y: 470, color: '0.22 0.27 0.35' },
    { text: '- Designed MongoDB schemas and integrated end-to-end frontend-to-database workflows.', font: 'F1', size: 9.8, x: 64, y: 455, color: '0.22 0.27 0.35' },

    { text: 'PROJECTS', font: 'F2', size: 12, x: 54, y: 420, color: '0.06 0.45 0.65' },
    { text: 'Personal Portfolio Website (Personal Project) - HTML, CSS, JavaScript', font: 'F2', size: 10, x: 54, y: 401, color: '0.1 0.14 0.22' },
    { text: 'A modern and responsive personal portfolio website designed to showcase educational', font: 'F1', size: 9.6, x: 64, y: 386, color: '0.25 0.3 0.38' },
    { text: 'background, technical skills, internship experience, and projects.', font: 'F1', size: 9.6, x: 64, y: 372, color: '0.25 0.3 0.38' }
  ];

  const escapePdf = (str) => str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  let content = '0.06 0.45 0.65 RG 1.2 w 54 688 m 558 688 l S\n';
  for (const l of lines) {
    content += `BT /${l.font} ${l.size} Tf ${l.color} rg 1 0 0 1 ${l.x} ${l.y} Tm (${escapePdf(l.text)}) Tj ET\n`;
  }

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${Buffer.byteLength(content, 'utf8')} >>\nstream\n${content}endstream\nendobj\n`
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }

  const xrefPos = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

  return Buffer.from(pdf, 'utf8');
}

const outDir = path.join(__dirname, '..', 'assets');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'Gayathri_Resume.pdf');
fs.writeFileSync(outPath, buildPdfBuffer());
console.log('Generated resume PDF at:', outPath);
