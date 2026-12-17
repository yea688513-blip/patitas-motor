const assert = require('node:assert/strict');
const Cola = require('../src/Cola');
const Recepcion = require('../src/Recepcion');
const Pila = require('../src/Pila');
const Editor = require('../src/Editor');
const { ejecutarSimulacion } = require('../src/simulacion');

function verificar(nombre, prueba) {
    prueba();
    console.log('✓ ' + nombre);
}

// 1. Cola FIFO
verificar('Cola FIFO: encolar, desencolar y frente respetan el orden de llegada', function () {
    const cola = new Cola();
    assert.equal(cola.estaVacia(), true);
    assert.equal(cola.dequeue(), null);
    assert.equal(cola.front(), null);

    cola.enqueue('Firulais');
    cola.enqueue('Luna');
    cola.enqueue('Max');

    assert.equal(cola.tamaño(), 3);
    assert.equal(cola.front(), 'Firulais');
    assert.equal(cola.dequeue(), 'Firulais');
    assert.equal(cola.dequeue(), 'Luna');
    assert.equal(cola.dequeue(), 'Max');
    assert.equal(cola.estaVacia(), true);
    assert.equal(cola.dequeue(), null);
});

// 2. Prioridad de urgencias
verificar('Recepción: atiende primero urgencias y respeta FIFO en cada nivel', function () {
    const recepcion = new Recepcion();
    recepcion.registrar('Firulais', false);
    recepcion.registrar('Luna', true);
    recepcion.registrar('Max', false);
    recepcion.registrar('Rocky', true);

    assert.equal(recepcion.tamaño(), 4);
    assert.equal(recepcion.verSiguiente(), 'Luna');
    assert.equal(recepcion.llamarSiguiente(), 'Luna');
    assert.equal(recepcion.llamarSiguiente(), 'Rocky');
    assert.equal(recepcion.llamarSiguiente(), 'Firulais');
    assert.equal(recepcion.llamarSiguiente(), 'Max');
    assert.equal(recepcion.llamarSiguiente(), null);
    assert.equal(recepcion.tamaño(), 0);
});

// 3. Pila LIFO
verificar('Pila LIFO: apilar y desapilar respetan el último en entrar, primero en salir', function () {
    const pila = new Pila();
    assert.equal(pila.estaVacia(), true);
    assert.equal(pila.desapilar(), null);
    assert.equal(pila.verTope(), null);

    pila.apilar('A');
    pila.apilar('B');
    pila.apilar('C');

    assert.equal(pila.tamaño(), 3);
    assert.equal(pila.verTope(), 'C');
    assert.equal(pila.desapilar(), 'C');
    assert.equal(pila.desapilar(), 'B');
    assert.equal(pila.desapilar(), 'A');
    assert.equal(pila.estaVacia(), true);
    assert.equal(pila.desapilar(), null);
});

// 4. Deshacer y rehacer
verificar('Editor: deshacer y rehacer agregan, eliminan y restauran historiales correctamente', function () {
    const editor = new Editor();

    editor.agregar('Firulais', 'Vacunación');
    editor.agregar('Firulais', 'Control médico');
    assert.deepEqual(editor.mostrarHistorial('Firulais'), ['Vacunación', 'Control médico']);

    editor.eliminar('Firulais', 'Vacunación');
    assert.deepEqual(editor.mostrarHistorial('Firulais'), ['Control médico']);

    editor.deshacer();
    assert.deepEqual(editor.mostrarHistorial('Firulais'), ['Vacunación', 'Control médico']);

    editor.deshacer();
    assert.deepEqual(editor.mostrarHistorial('Firulais'), ['Vacunación']);

    editor.rehacer();
    assert.deepEqual(editor.mostrarHistorial('Firulais'), ['Vacunación', 'Control médico']);

    // Nueva acción limpia la pila de rehacer
    editor.agregar('Firulais', 'Limpieza dental');
    assert.equal(editor.rehacer(), null);
    assert.deepEqual(editor.mostrarHistorial('Firulais'), ['Vacunación', 'Control médico', 'Limpieza dental']);
});

// 5. Integración de la simulación
verificar('Simulación: 7 atenciones, prioridad de urgencias, corrección con deshacer y recepción vacía', function () {
    const resultado = ejecutarSimulacion();

    assert.equal(resultado.ordenAtencion.length, 7);
    assert.equal(resultado.recepcionVacia, true);

    const nombresOrden = [];
    for (let i = 0; i < resultado.ordenAtencion.length; i++) {
        nombresOrden.push(resultado.ordenAtencion[i].nombre);
    }

    assert.deepEqual(nombresOrden, [
        'Luna',
        'Rocky',
        'Nala',
        'Firulais',
        'Max',
        'Milo',
        'Toby'
    ]);

    assert.deepEqual(resultado.historialesFinales['Firulais'], ['Vacunación antirrábica']);
    assert.deepEqual(resultado.historialesFinales['Nala'], ['Fractura en pata']);
});

console.log('\nTodas las pruebas automatizadas pasaron correctamente (5/5).');
