const fs = require('fs');
const path = require('path');

function ensureFileExists(filePath) {
  const dir = path.dirname(filePath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(
      filePath,
      JSON.stringify({ aluno: [], instrutor: [], cfc: [] }, null, 2)
    );
  }
}

module.exports = {
  saveUser({ ambiente, tipo, usuario }) {
    const filePath = path.join(__dirname, '..', '..', 'fixtures', ambiente, 'users.json');

    ensureFileExists(filePath);

    const fileContent = JSON.parse(fs.readFileSync(filePath, 'utf8'));

    if (!fileContent[tipo]) {
      fileContent[tipo] = [];
    }

    const alreadyExists = fileContent[tipo].some(
      (item) => item.email === usuario.email
    );

    if (!alreadyExists) {
      fileContent[tipo].push(usuario);
      fs.writeFileSync(filePath, JSON.stringify(fileContent, null, 2));
    }

    return null;
  }
};