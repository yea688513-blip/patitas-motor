const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

function verificar(caso, prueba) {
    prueba();
    console.log('✓ ' + caso);
}

function verificarEstado(lista, esperado) {
    assert.deepEqual(lista.aArreglo(), esperado);
    assert.equal(lista.obtenerTamaño(), esperado.length);
    assert.equal(lista.tamaño, esperado.length);
    assert.equal(lista.estaVacia(), esperado.length === 0);

    if (esperado.length === 0) {
        assert.equal(lista.cabeza, null);
        assert.equal(lista.cola, null);
        return;
    }

    assert.equal(lista.cabeza.dato, esperado[0]);
    assert.equal(lista.cola.dato, esperado[esperado.length - 1]);
    assert.equal(lista.cola.siguiente, null);
    assert.equal(lista.cabeza === lista.cola, esperado.length === 1);
}

function agregarYVerificar(lista, metodo, dato, esperado) {
    lista[metodo](dato);
    verificarEstado(lista, esperado);
}

verificar('agregar al final en una lista vacía', () => {
    const lista = new ListaEnlazada();
    verificarEstado(lista, []);
    agregarYVerificar(lista, 'agregarAlFinal', 'A', ['A']);
});

verificar('agregar al final cuando hay un nodo', () => {
    const lista = new ListaEnlazada();
    agregarYVerificar(lista, 'agregarAlFinal', 'A', ['A']);
    agregarYVerificar(lista, 'agregarAlFinal', 'B', ['A', 'B']);
});

verificar('agregar al final cuando hay varios nodos', () => {
    const lista = new ListaEnlazada();
    agregarYVerificar(lista, 'agregarAlFinal', 'A', ['A']);
    agregarYVerificar(lista, 'agregarAlFinal', 'B', ['A', 'B']);
    agregarYVerificar(lista, 'agregarAlFinal', 'C', ['A', 'B', 'C']);
});

verificar('agregar al inicio en una lista vacía', () => {
    const lista = new ListaEnlazada();
    verificarEstado(lista, []);
    agregarYVerificar(lista, 'agregarAlInicio', 'A', ['A']);
});

verificar('agregar al inicio cuando hay un nodo', () => {
    const lista = new ListaEnlazada();
    agregarYVerificar(lista, 'agregarAlInicio', 'B', ['B']);
    agregarYVerificar(lista, 'agregarAlInicio', 'A', ['A', 'B']);
});

verificar('agregar al inicio cuando hay varios nodos', () => {
    const lista = new ListaEnlazada();
    agregarYVerificar(lista, 'agregarAlInicio', 'C', ['C']);
    agregarYVerificar(lista, 'agregarAlInicio', 'B', ['B', 'C']);
    agregarYVerificar(lista, 'agregarAlInicio', 'A', ['A', 'B', 'C']);
});

verificar('recorrer entrega cada dato y su índice en orden', () => {
    const lista = new ListaEnlazada();
    agregarYVerificar(lista, 'agregarAlFinal', 'A', ['A']);
    agregarYVerificar(lista, 'agregarAlFinal', 'B', ['A', 'B']);
    agregarYVerificar(lista, 'agregarAlFinal', 'C', ['A', 'B', 'C']);

    const recorrido = [];
    lista.recorrer((dato, indice) => recorrido.push([dato, indice]));
    assert.deepEqual(recorrido, [['A', 0], ['B', 1], ['C', 2]]);
});

console.log('Se verificaron los seis casos de inserción y el recorrido.');
