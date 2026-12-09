const fs = require('fs');
const path = require('path');

const filesToCheck = ['app/index.js', 'tests/index.test.js', 'Dockerfile'];
const forbiddenPatterns = [
  /AKIA[0-9A-Z]{16}/,
  /-----BEGIN (RSA|EC|DSA|OPENSSH) PRIVATE KEY-----/,
  /password\s*=\s*['"][^'"]{6,}['"]/i
];

let failed = false;

for (const relPath of filesToCheck) {
  const fullPath = path.join(process.cwd(), relPath);
  if (!fs.existsSync(fullPath)) {
    console.error(`ERROR CRITICO: Falta el archivo requerido ${relPath}`);
    failed = true;
    continue;
  }
  const content = fs.readFileSync(fullPath, 'utf8');
  for (const pattern of forbiddenPatterns) {
    if (pattern.test(content)) {
      console.error(`ERROR CRITICO DE SEGURIDAD: Patron sensible detectado en ${relPath}`);
      failed = true;
    }
  }
}

if (failed) {
  process.exit(1);
}

console.log('Chequeo de calidad y seguridad basico OK');
