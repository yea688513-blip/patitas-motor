const Recepcion = require('../src/dominio/Recepcion');

const recepcion = new Recepcion();

recepcion.registrar('Firulais', false);
recepcion.registrar('Luna', true);
recepcion.registrar('Max', false);
recepcion.registrar('Rocky', true);
recepcion.registrar('Milo', false);

console.log('Mascotas esperando: ', recepcion.tamaño());

console.log('Siguiente mascota: ', recepcion.verSiguiente());

let mascota1 = recepcion.llamarSiguiente();
console.log('Mascota atendida: ', mascota1);

let mascota2 = recepcion.llamarSiguiente();
console.log('Mascota atendida: ', mascota2);

let mascota3 = recepcion.llamarSiguiente();
console.log('Mascota atendida: ', mascota3);

let mascota4 = recepcion.llamarSiguiente();
console.log('Mascota atendida: ', mascota4);

let mascota5 = recepcion.llamarSiguiente();
console.log('Mascota atendida: ', mascota5);

console.log('Mascotas restantes: ', recepcion.tamaño());

let mascota6 = recepcion.llamarSiguiente();
console.log('Sala vacía: ', mascota6);