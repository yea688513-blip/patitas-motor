const Cola = require('../src/Cola');

const cola = new Cola();

cola.enqueue('Firulais');
cola.enqueue('Luna');
cola.enqueue('Max');

console.log('Primero:', cola.front());

console.log('Atendido:', cola.dequeue());
console.log('Atendido:', cola.dequeue());

console.log('Siguiente:', cola.front());
console.log('Pendientes:', cola.tamaño());