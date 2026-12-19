const assert = require('node:assert/strict');
const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');
const Catalogo = require('../src/dominio/Catalogo');
const { crearCatalogoBase } = require('../src/dominio/Catalogo');
const { crearRegistroInicial, buscarUltimaVacunacion } = require('../src/reporte');
const { ejecutarSimulacion } = require('../src/simulacion');

let totalPruebas = 0;
let pruebasExitosas = 0;
let pruebasFallidas = 0;

function probar(nombre, funcionPrueba) {
    totalPruebas++;
    try {
        funcionPrueba();
        pruebasExitosas++;
        console.log('OK   | ' + nombre);
    } catch (error) {
        pruebasFallidas++;
        console.log('FALLA| ' + nombre + ' -> ' + error.message);
    }
}

probar('MR1: Nodo almacena dato, siguiente en null y suma manual de Lola ($275.000)', function () {
    const n1 = new Nodo({ fecha: '02/02', motivo: 'Vacunación', veterinario: 'Dra. Ríos', costo: 85000 });
    const n2 = new Nodo({ fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
    const n3 = new Nodo({ fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });

    assert.equal(n1.siguiente, null);
    n1.siguiente = n2;
    n2.siguiente = n3;

    let actual = n1;
    let total = 0;
    let cantidad = 0;
    while (actual !== null) {
        total = total + actual.dato.costo;
        cantidad++;
        actual = actual.siguiente;
    }

    assert.equal(cantidad, 3);
    assert.equal(total, 275000);
    assert.equal(n3.siguiente, null);
});

probar('MR2: ListaEnlazada cumple 6 casos de inserción al inicio y final en O(1)', function () {
    const lista = new ListaEnlazada();
    assert.equal(lista.estaVacia(), true);
    assert.equal(lista.obtenerTamano(), 0);

    lista.agregarAlFinal('B');
    assert.equal(lista.cabeza.dato, 'B');
    assert.equal(lista.cola.dato, 'B');
    assert.equal(lista.cola.siguiente, null);

    lista.agregarAlInicio('A');
    assert.equal(lista.cabeza.dato, 'A');
    assert.equal(lista.cola.dato, 'B');

    lista.agregarAlFinal('C');
    assert.deepEqual(lista.aArreglo(), ['A', 'B', 'C']);
    assert.equal(lista.obtenerTamano(), 3);
    assert.equal(lista.tamano, 3);
    assert.equal(lista.cola.siguiente, null);
});

probar('MR3: ListaEnlazada buscar e insertarDespuesDe (incluyendo después de la cola)', function () {
    const lista = new ListaEnlazada();
    assert.equal(lista.buscar(function (d) { return d === 10; }), null);
    assert.equal(lista.insertarDespuesDe(function (d) { return d === 10; }, 20), false);

    lista.agregarAlFinal(100);
    lista.agregarAlFinal(300);

    assert.equal(lista.insertarDespuesDe(function (d) { return d === 100; }, 200), true);
    assert.deepEqual(lista.aArreglo(), [100, 200, 300]);

    assert.equal(lista.insertarDespuesDe(function (d) { return d === 300; }, 400), true);
    assert.deepEqual(lista.aArreglo(), [100, 200, 300, 400]);
    assert.equal(lista.cola.dato, 400);
    assert.equal(lista.cola.siguiente, null);
    assert.equal(lista.buscar(function (d) { return d === 200; }), 200);
});

probar('MR3: ListaEnlazada eliminar cubre los 6 casos límite sin romper referencias', function () {
    const lista = new ListaEnlazada();
    assert.equal(lista.eliminar(10), null);

    lista.agregarAlFinal(100);
    assert.equal(lista.eliminar(100), 100);
    assert.equal(lista.cabeza, null);
    assert.equal(lista.cola, null);
    assert.equal(lista.obtenerTamano(), 0);

    lista.agregarAlFinal(100);
    lista.agregarAlFinal(200);
    lista.agregarAlFinal(300);
    lista.agregarAlFinal(400);

    assert.equal(lista.eliminar(300), 300);
    assert.deepEqual(lista.aArreglo(), [100, 200, 400]);

    assert.equal(lista.eliminar(100), 100);
    assert.equal(lista.cabeza.dato, 200);
    assert.deepEqual(lista.aArreglo(), [200, 400]);

    assert.equal(lista.eliminar(400), 400);
    assert.equal(lista.cola.dato, 200);
    assert.equal(lista.cola.siguiente, null);
    assert.deepEqual(lista.aArreglo(), [200]);

    assert.equal(lista.eliminar(999), null);
    assert.deepEqual(lista.aArreglo(), [200]);
    assert.equal(lista.obtenerTamano(), 1);
});

probar('MR4: RegistroClinico usa ListaEnlazada y reporte verifica las 8 atenciones oficiales de Riwi', function () {
    const registro = crearRegistroInicial();
    const listaLola = registro.obtenerLista('Lola');
    const listaToby = registro.obtenerLista('Toby');
    const listaMia = registro.obtenerLista('Mía');

    assert.equal(listaLola instanceof ListaEnlazada, true);
    assert.equal(listaToby instanceof ListaEnlazada, true);
    assert.equal(listaMia instanceof ListaEnlazada, true);

    assert.deepEqual(listaLola.aArreglo(), [
        { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
        { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 },
        { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 }
    ]);
    assert.deepEqual(listaToby.aArreglo(), [
        { fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 },
        { fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 },
        { fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 }
    ]);
    assert.deepEqual(listaMia.aArreglo(), [
        { fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 },
        { fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 }
    ]);

    const totalAtenciones = listaLola.obtenerTamano() + listaToby.obtenerTamano() + listaMia.obtenerTamano();
    assert.equal(totalAtenciones, 8);
    assert.equal(listaLola.obtenerTamano(), 3);
    assert.equal(listaToby.obtenerTamano(), 3);
    assert.equal(listaMia.obtenerTamano(), 2);

    assert.equal(listaLola.costoTotalRecursivo(), 275000);
    assert.equal(listaToby.costoTotalRecursivo(), 265000);
    assert.equal(listaMia.costoTotalRecursivo(), 280000);

    assert.equal(buscarUltimaVacunacion(listaLola), '02/02 - Vacunación anual');
    assert.equal(buscarUltimaVacunacion(listaToby), '05/04 - Vacunación anual');
    assert.equal(buscarUltimaVacunacion(listaMia), 'sin registro');
});

probar('MR4 (Búsqueda): buscarUltimo y casos límite de última vacunación', function () {
    assert.equal(buscarUltimaVacunacion(null), 'sin registro');

    const sinHistorial = new ListaEnlazada();
    assert.equal(buscarUltimaVacunacion(sinHistorial), 'sin registro');

    const sinVacunas = new ListaEnlazada();
    sinVacunas.agregarAlFinal({ fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 });
    sinVacunas.agregarAlFinal({ fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 });
    assert.equal(buscarUltimaVacunacion(sinVacunas), 'sin registro');

    const unaVacuna = new ListaEnlazada();
    unaVacuna.agregarAlFinal({ fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });
    assert.equal(buscarUltimaVacunacion(unaVacuna), '05/04 - Vacunación anual');

    const variasEnOrden = new ListaEnlazada();
    variasEnOrden.agregarAlFinal({ fecha: '02/02', motivo: 'Vacunación triple', veterinario: 'Dra. Ríos', costo: 95000 });
    variasEnOrden.agregarAlFinal({ fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
    variasEnOrden.agregarAlFinal({ fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });
    variasEnOrden.agregarAlFinal({ fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });

    assert.equal(variasEnOrden.buscar(function (a) { return a.motivo.indexOf('Vacunación') !== -1; }).fecha, '02/02');
    assert.equal(variasEnOrden.buscarUltimo(function (a) { return a.motivo.indexOf('Vacunación') !== -1; }).fecha, '05/04');
    assert.equal(buscarUltimaVacunacion(variasEnOrden), '05/04 - Vacunación anual');

    const desordenadasPorFecha = new ListaEnlazada();
    desordenadasPorFecha.agregarAlFinal({ fecha: '10/06', motivo: 'Vacunación refuerzo', veterinario: 'Dra. Ríos', costo: 85000 });
    desordenadasPorFecha.agregarAlFinal({ fecha: '12/06', motivo: 'Control general', veterinario: 'Dr. Gómez', costo: 40000 });
    desordenadasPorFecha.agregarAlFinal({ fecha: '03/02', motivo: 'Vacunación previa', veterinario: 'Dra. Ríos', costo: 80000 });
    assert.equal(buscarUltimaVacunacion(desordenadasPorFecha), '10/06 - Vacunación refuerzo');
});

probar('MR5: Cola FIFO basada en nodos limpia frente y final al quedar vacía', function () {
    const cola = new Cola();
    assert.equal(cola.estaVacia(), true);
    assert.equal(cola.desencolar(), null);
    assert.equal(cola.verFrente(), null);

    cola.encolar({ mascota: 'Lola', tutor: 'Ana', hora: '08:00', motivo: 'Vacuna' });
    cola.encolar({ mascota: 'Toby', tutor: 'Luis', hora: '08:05', motivo: 'Control' });
    cola.encolar({ mascota: 'Mía', tutor: 'Sofía', hora: '08:10', motivo: 'Limpieza' });

    assert.equal(cola.tamano(), 3);
    assert.equal(cola.verFrente().mascota, 'Lola');
    assert.equal(cola.desencolar().mascota, 'Lola');
    assert.equal(cola.verFrente().mascota, 'Toby');
    assert.equal(cola.desencolar().mascota, 'Toby');
    assert.equal(cola.desencolar().mascota, 'Mía');
    assert.equal(cola.estaVacia(), true);
    assert.equal(cola.frente, null);
    assert.equal(cola.final, null);
    assert.equal(cola.desencolar(), null);
});

probar('MR6: Recepcion atiende urgencias primero y respeta FIFO en cada cola', function () {
    const recepcion = new Recepcion();
    recepcion.registrarLlegada({ mascota: 'Toby', tipo: 'General' });
    recepcion.registrarLlegada({ mascota: 'Max', tipo: 'General' });
    recepcion.registrarLlegada({ mascota: 'Luna', tipo: 'Urgencia' });
    recepcion.registrarLlegada({ mascota: 'Kira', tipo: 'Urgencia' });

    assert.equal(recepcion.tamano(), 4);
    assert.equal(recepcion.llamarSiguiente().mascota, 'Luna');
    assert.equal(recepcion.llamarSiguiente().mascota, 'Kira');
    assert.equal(recepcion.llamarSiguiente().mascota, 'Toby');
    assert.equal(recepcion.llamarSiguiente().mascota, 'Max');
    assert.equal(recepcion.llamarSiguiente(), null);
});

probar('MR7: Pila LIFO y Editor ejecutan la secuencia obligatoria de 8 pasos', function () {
    const pila = new Pila();
    assert.equal(pila.desapilar(), null);
    assert.equal(pila.verTope(), null);
    pila.apilar(1);
    pila.apilar(2);
    assert.equal(pila.verTope(), 2);
    assert.equal(pila.desapilar(), 2);
    assert.equal(pila.desapilar(), 1);
    assert.equal(pila.estaVacia(), true);

    const editor = new Editor();
    assert.equal(editor.deshacer(), null);
    assert.equal(editor.rehacer(), null);

    editor.agregar('Firulais', 'A');
    editor.agregar('Firulais', 'B');
    editor.eliminar('Firulais', 'A');
    assert.deepEqual(editor.mostrarHistorial('Firulais'), ['B']);

    editor.deshacer();
    assert.deepEqual(editor.mostrarHistorial('Firulais'), ['A', 'B']);

    editor.deshacer();
    assert.deepEqual(editor.mostrarHistorial('Firulais'), ['A']);

    editor.rehacer();
    assert.deepEqual(editor.mostrarHistorial('Firulais'), ['A', 'B']);

    editor.agregar('Firulais', 'C');
    assert.equal(editor.rehacer(), null);
    assert.deepEqual(editor.mostrarHistorial('Firulais'), ['A', 'B', 'C']);
    assert.equal(editor.registro.obtenerLista('Firulais').obtenerTamano(), 3);
});

probar('MR7 (Regresión duplicados): Editor deshace y rehace correctamente con valores y objetos repetidos', function () {
    const editor = new Editor();

    editor.agregar('Max', 'A');
    editor.agregar('Max', 'B');
    editor.agregar('Max', 'A');
    assert.deepEqual(editor.mostrarHistorial('Max'), ['A', 'B', 'A']);

    editor.deshacer();
    assert.deepEqual(editor.mostrarHistorial('Max'), ['A', 'B']);
    assert.equal(editor.registro.obtenerLista('Max').cola.dato, 'B');
    assert.equal(editor.registro.obtenerLista('Max').obtenerTamano(), 2);

    editor.rehacer();
    assert.deepEqual(editor.mostrarHistorial('Max'), ['A', 'B', 'A']);
    assert.equal(editor.registro.obtenerLista('Max').cola.dato, 'A');
    assert.equal(editor.registro.obtenerLista('Max').obtenerTamano(), 3);

    editor.eliminar('Max', 'A');
    assert.deepEqual(editor.mostrarHistorial('Max'), ['B', 'A']);
    assert.equal(editor.registro.obtenerLista('Max').cabeza.dato, 'B');

    editor.deshacer();
    assert.deepEqual(editor.mostrarHistorial('Max'), ['A', 'B', 'A']);
    assert.equal(editor.registro.obtenerLista('Max').cabeza.dato, 'A');

    editor.rehacer();
    assert.deepEqual(editor.mostrarHistorial('Max'), ['B', 'A']);

    const atencion1 = { motivo: 'Control', costo: 40000 };
    const atencion2 = { motivo: 'Vacuna', costo: 85000 };
    const atencion3 = { motivo: 'Control', costo: 40000 };

    editor.agregar('Luna', atencion1);
    editor.agregar('Luna', atencion2);
    editor.agregar('Luna', atencion3);
    editor.agregar('Luna', atencion1);

    editor.deshacer();
    assert.deepEqual(editor.mostrarHistorial('Luna'), [atencion1, atencion2, atencion3]);

    editor.deshacer();
    assert.deepEqual(editor.mostrarHistorial('Luna'), [atencion1, atencion2]);

    editor.rehacer();
    assert.deepEqual(editor.mostrarHistorial('Luna'), [atencion1, atencion2, atencion3]);
});

probar('MR8: Simulación completa integra 7 turnos originales, horarios, promedios y deshacer', function () {
    const resultado = ejecutarSimulacion();

    assert.equal(resultado.ordenAtencion.length, 7);
    assert.equal(resultado.recepcionVacia, true);
    assert.equal(resultado.errorCorregido, true);
    assert.equal(resultado.promedioUrgencias, 8.33);
    assert.equal(resultado.promedioGenerales, 58.75);

    const esperado = [
        { mascota: 'Toby', inicio: '08:00', espera: 0 },
        { mascota: 'Luna', inicio: '08:20', espera: 10 },
        { mascota: 'Kira', inicio: '08:40', espera: 15 },
        { mascota: 'Rocky', inicio: '09:00', espera: 0 },
        { mascota: 'Max', inicio: '09:20', espera: 75 },
        { mascota: 'Simón', inicio: '09:40', espera: 80 },
        { mascota: 'Nala', inicio: '10:00', espera: 80 }
    ];

    for (let i = 0; i < esperado.length; i++) {
        assert.equal(resultado.ordenAtencion[i].mascota, esperado[i].mascota);
        assert.equal(resultado.ordenAtencion[i].horaAtencion, esperado[i].inicio);
        assert.equal(resultado.ordenAtencion[i].tiempoEspera, esperado[i].espera);
        assert.equal(resultado.historialesFinales[esperado[i].mascota].length, 1);
    }
});

probar('MR9: Catalogo recursivo cuenta, lista y calcula profundidad con casos base', function () {
    const catalogo = new Catalogo();
    const raiz = crearCatalogoBase();
    const vacia = { nombre: 'Vacía', servicios: [], subcategorias: [] };

    assert.equal(catalogo.contarServicios(null), 0);
    assert.equal(catalogo.contarServicios(vacia), 0);
    assert.deepEqual(catalogo.listarServicios(vacia), []);
    assert.equal(catalogo.calcularProfundidad(null), 0);
    assert.equal(catalogo.calcularProfundidad(vacia), 1);

    assert.equal(catalogo.contarServicios(raiz), 7);
    assert.equal(catalogo.listarServicios(raiz).length, 7);
    assert.equal(catalogo.calcularProfundidad(raiz), 3);
});

probar('MR10: Rutas, rangos y precioPaquete sin descuento duplicado ($780.000 -> $702.000)', function () {
    const catalogo = new Catalogo();
    const raiz = crearCatalogoBase();

    const servicio = catalogo.buscarServicio(raiz, 'Control de peso');
    assert.equal(servicio.precio, 40000);
    assert.equal(catalogo.buscarServicio(raiz, 'Inexistente'), null);

    assert.deepEqual(
        catalogo.rutaDeServicio(raiz, 'Control de peso'),
        ['Servicios Veterinarios Patitas', 'Medicina Preventiva', 'Control General']
    );
    assert.equal(catalogo.rutaDeServicio(raiz, 'Inexistente'), null);

    const rango = catalogo.serviciosEnRango(raiz, 50000, 150000);
    assert.equal(rango.length, 5);

    assert.equal(catalogo.calcularTotalBruto(raiz), 780000);
    assert.equal(catalogo.precioPaquete(raiz), 702000);

    const sub = raiz.subcategorias[0];
    const sumaSubBruto = catalogo.calcularTotalBruto(sub);
    assert.equal(sumaSubBruto, 250000);
    assert.equal(catalogo.precioPaquete(sub), 225000);
});

probar('MR11: Métodos recursivos en ListaEnlazada coinciden con iterativos y manejan casos borde', function () {
    const vacia = new ListaEnlazada();
    assert.equal(vacia.tamanoRecursivo(), 0);
    assert.equal(vacia.costoTotalRecursivo(), 0);
    assert.equal(vacia.buscarRecursivo(function (d) { return d.costo > 0; }), null);
    const salidaVacia = [];
    vacia.imprimirAlReves(vacia.cabeza, function (dato) { salidaVacia.push(dato); });
    assert.deepEqual(salidaVacia, []);

    const lista = new ListaEnlazada();
    lista.agregarAlFinal({ motivo: 'A', costo: 10000 });
    lista.agregarAlFinal({ motivo: 'B', costo: 20000 });
    lista.agregarAlFinal({ motivo: 'C', costo: 30000 });

    assert.equal(lista.tamanoRecursivo(), lista.obtenerTamano());
    assert.equal(lista.costoTotalRecursivo(), 60000);
    assert.equal(lista.buscarRecursivo(function (d) { return d.motivo === 'B'; }).costo, 20000);
    assert.equal(lista.buscarRecursivo(function (d) { return d.motivo === 'Z'; }), null);

    const salidaAlReves = [];
    lista.imprimirAlReves(lista.cabeza, function (dato) { salidaAlReves.push(dato.motivo); });
    assert.deepEqual(salidaAlReves, ['C', 'B', 'A']);
});

probar('MR11 (Aislado): 100.000 nodos producen desbordamiento recursivo pero iterativo funciona', function () {
    const listaGrande = new ListaEnlazada();
    for (let i = 0; i < 100000; i++) {
        listaGrande.agregarAlFinal({ costo: 1 });
    }

    let totalIterativo = 0;
    listaGrande.recorrer(function (dato) {
        totalIterativo = totalIterativo + dato.costo;
    });
    assert.equal(totalIterativo, 100000);

    let falloDesbordamiento = false;
    try {
        listaGrande.tamanoRecursivo();
    } catch (error) {
        if (error instanceof RangeError) {
            falloDesbordamiento = true;
        }
    }
    assert.equal(falloDesbordamiento, true);
});

console.log('\nRESUMEN FINAL DE PRUEBAS:');
console.log('Total: ' + totalPruebas + ' | OK: ' + pruebasExitosas + ' | FALLA: ' + pruebasFallidas);

if (pruebasFallidas > 0) {
    process.exitCode = 1;
}
