const Editor = require('../src/dominio/Editor');

const editor = new Editor();

function mostrarEstado() {
    console.log('Historial:', editor.mostrarHistorial('Firulais'));

    console.log('Pila deshacer:', editor.pilaDeshacer.elementos);

    console.log('Pila rehacer:', editor.pilaRehacer.elementos);

    console.log('----------------------------');
}

console.log('1. Agregar atención A');

editor.agregar('Firulais', 'Vacunación');
mostrarEstado();


console.log('2. Agregar atención B');

editor.agregar('Firulais', 'Control médico');
mostrarEstado();


console.log('3. Eliminar atención A');

editor.eliminar('Firulais', 'Vacunación');
mostrarEstado();


console.log('4. Deshacer');

editor.deshacer();
mostrarEstado();


console.log('5. Deshacer');

editor.deshacer();
mostrarEstado();


console.log('6. Rehacer');

editor.rehacer();
mostrarEstado();



console.log('7. Agregar atención C');

editor.agregar('Firulais', 'Limpieza dental');
mostrarEstado();


console.log('8. Intentar rehacer');

let resultado = editor.rehacer();

if (resultado === null) {
    console.log('No hay acciones para rehacer');
} else {
    console.log('Acción recuperada:', resultado);
}

mostrarEstado();

console.log('9. Regresión valores repetidos: A -> B -> A -> deshacer -> rehacer');
const editorRepetidos = new Editor();
editorRepetidos.agregar('Max', 'A');
editorRepetidos.agregar('Max', 'B');
editorRepetidos.agregar('Max', 'A');
console.log('Inicial:', editorRepetidos.mostrarHistorial('Max'));
editorRepetidos.deshacer();
console.log('Después de deshacer:', editorRepetidos.mostrarHistorial('Max'));
editorRepetidos.rehacer();
console.log('Después de rehacer:', editorRepetidos.mostrarHistorial('Max'));
