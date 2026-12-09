const assert = require('assert');
const { saludar } = require('../app/index');

assert.strictEqual(saludar('DOY0101'), 'Hola DOY0101, servicio activo');
assert.strictEqual(saludar(), 'Hola DevOps, servicio activo');

console.log('Pruebas unitarias OK');
