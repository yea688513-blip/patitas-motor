const assert = require('node:assert/strict');
const Cola = require('../src/estructuras/Cola');
const Recepcion = require('../src/dominio/Recepcion');
const Pila = require('../src/estructuras/Pila');
const Editor = require('../src/dominio/Editor');
const { ejecutarSimulacion } = require('../src/simulacion');

function verificar(nombre, prueba) {
    prueba();
    console.log('✓ ' + nombre);
}

verificar('Cola FIFO: encolar, desencolar y frente respetan el orden de llegada', function () {
    const cola = new Cola();
    assert.equal(cola.estaVacia(), true);
    assert.equal(cola.desencolar(), null);
    assert.equal(cola.verFrente(), null);

    cola.encolar('Firulais');
    cola.encolar('Luna');
    cola.encolar('Max');

    assert.equal(cola.tamano(), 3);
    assert.equal(cola.verFrente(), 'Firulais');
    assert.equal(cola.desencolar(), 'Firulais');
    assert.equal(cola.desencolar(), 'Luna');
    assert.equal(cola.desencolar(), 'Max');
    assert.equal(cola.estaVacia(), true);
    assert.equal(cola.desencolar(), null);
    assert.equal(cola.frente, null);
    assert.equal(cola.final, null);
});

verificar('Recepción: atiende primero urgencias y respeta FIFO en cada nivel', function () {
    const recepcion = new Recepcion();
    recepcion.registrar('Firulais', false);
    recepcion.registrar('Luna', true);
    recepcion.registrar('Max', false);
    recepcion.registrar('Rocky', true);

    assert.equal(recepcion.tamano(), 4);
    assert.equal(recepcion.verSiguiente(), 'Luna');
    assert.equal(recepcion.llamarSiguiente(), 'Luna');
    assert.equal(recepcion.llamarSiguiente(), 'Rocky');
    assert.equal(recepcion.llamarSiguiente(), 'Firulais');
    assert.equal(recepcion.llamarSiguiente(), 'Max');
    assert.equal(recepcion.llamarSiguiente(), null);
    assert.equal(recepcion.tamano(), 0);
});

verificar('Pila LIFO: apilar y desapilar respetan el último en entrar, primero en salir', function () {
    const pila = new Pila();
    assert.equal(pila.estaVacia(), true);
    assert.equal(pila.desapilar(), null);
    assert.equal(pila.verTope(), null);

    pila.apilar('A');
    pila.apilar('B');
    pila.apilar('C');

    assert.equal(pila.tamano(), 3);
    assert.equal(pila.verTope(), 'C');
    assert.equal(pila.desapilar(), 'C');
    assert.equal(pila.desapilar(), 'B');
    assert.equal(pila.desapilar(), 'A');
    assert.equal(pila.estaVacia(), true);
    assert.equal(pila.desapilar(), null);
});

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

    editor.agregar('Firulais', 'Limpieza dental');
    assert.equal(editor.rehacer(), null);
    assert.deepEqual(editor.mostrarHistorial('Firulais'), ['Vacunación', 'Control médico', 'Limpieza dental']);

    editor.agregar('Max', 'A');
    editor.agregar('Max', 'B');
    editor.agregar('Max', 'A');
    editor.deshacer();
    assert.deepEqual(editor.mostrarHistorial('Max'), ['A', 'B']);
    editor.rehacer();
    assert.deepEqual(editor.mostrarHistorial('Max'), ['A', 'B', 'A']);
});

verificar('Simulación: 7 atenciones, prioridad de urgencias, corrección con deshacer y recepción vacía', function () {
    const resultado = ejecutarSimulacion();

    assert.equal(resultado.ordenAtencion.length, 7);
    assert.equal(resultado.recepcionVacia, true);
    assert.equal(resultado.errorCorregido, true);

    const nombresOrden = [];
    for (let i = 0; i < resultado.ordenAtencion.length; i++) {
        nombresOrden.push(resultado.ordenAtencion[i].mascota);
    }

    assert.deepEqual(nombresOrden, [
        'Toby',
        'Luna',
        'Kira',
        'Rocky',
        'Max',
        'Simón',
        'Nala'
    ]);

    assert.equal(resultado.promedioUrgencias, 8.33);
    assert.equal(resultado.promedioGenerales, 58.75);
    assert.equal(resultado.historialesFinales['Toby'].length, 1);
    assert.equal(resultado.historialesFinales['Luna'].length, 1);
    assert.equal(resultado.historialesFinales['Luna'][0].motivo, 'Intoxicación');
});

console.log('\nTodas las pruebas automatizadas pasaron correctamente (5/5).');
