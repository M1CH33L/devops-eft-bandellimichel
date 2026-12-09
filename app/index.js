const http = require('http');

function saludar(nombre = 'DevOps') {
  return `Hola ${nombre}, servicio activo`;
}

function crearServidor() {
  return http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', mensaje: saludar('EFT') }));
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  crearServidor().listen(port, () => {
    console.log(`Servidor escuchando en puerto ${port}`);
  });
}

module.exports = { saludar, crearServidor };
