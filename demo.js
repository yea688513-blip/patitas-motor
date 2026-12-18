const Catalogo = require('./src/dominio/Catalogo');
const { crearCatalogoBase } = require('./src/dominio/Catalogo');
const Editor = require('./src/dominio/Editor');
const { ejecutarSimulacion } = require('./src/simulacion');
const { crearRegistroInicial, buscarUltimaVacunacion } = require('./src/reporte');

function ejecutarDemo() {
    const catalogo = new Catalogo();
    const raizCatalogo = crearCatalogoBase();

    console.log('====================================================');
    console.log('          PATITAS V1.0 — DEMOSTRACIÓN FINAL         ');
    console.log('====================================================\n');

    console.log('SECCIÓN 1 — CATÁLOGO');
    console.log('----------------------------------------------------');
    catalogo.recorrerCatalogo(raizCatalogo, function (categoria, nivel) {
        let sangria = '';
        for (let i = 0; i < nivel; i++) {
            sangria = sangria + '  ';
        }
        console.log(sangria + '+ ' + categoria.nombre);
        if (Array.isArray(categoria.servicios)) {
            for (let j = 0; j < categoria.servicios.length; j++) {
                const servicio = categoria.servicios[j];
                console.log(sangria + '  - ' + servicio.nombre + ' ($' + servicio.precio + ')');
            }
        }
    });
    console.log('Total de servicios en catálogo: ' + catalogo.contarServicios(raizCatalogo));
    console.log('Profundidad máxima del catálogo: ' + catalogo.calcularProfundidad(raizCatalogo) + ' niveles\n');

    console.log('SECCIÓN 2 — RECEPCIÓN');
    console.log('----------------------------------------------------');
    const resultadoSimulacion = ejecutarSimulacion();
    console.log('');

    console.log('SECCIÓN 3 — CORRECCIÓN');
    console.log('----------------------------------------------------');
    const editorDemo = new Editor();
    editorDemo.agregar('Luna', 'Observación inicial');
    editorDemo.agregar('Luna', 'Error de dosis registrada');
    console.log('Antes de deshacer:', editorDemo.mostrarHistorial('Luna'));
    editorDemo.deshacer();
    console.log('Después de deshacer:', editorDemo.mostrarHistorial('Luna'));
    editorDemo.rehacer();
    console.log('Después de rehacer:', editorDemo.mostrarHistorial('Luna'));
    editorDemo.deshacer();
    editorDemo.agregar('Luna', 'Alta médica');
    console.log('Historial corregido final:', editorDemo.mostrarHistorial('Luna'));
    console.log('Intentar rehacer tras nueva acción:', editorDemo.rehacer());
    console.log('');

    console.log('SECCIÓN 4 — HISTORIALES');
    console.log('----------------------------------------------------');
    const registroHistorico = crearRegistroInicial();
    const mascotasHistoricas = registroHistorico.obtenerMascotas();
    for (let i = 0; i < mascotasHistoricas.length; i++) {
        const nombreMascota = mascotasHistoricas[i];
        const lista = registroHistorico.obtenerLista(nombreMascota);
        console.log(
            '- ' + nombreMascota +
            ' | Atenciones: ' + lista.tamanoRecursivo() +
            ' | Costo acumulado: $' + lista.costoTotalRecursivo() +
            ' | Última vacuna: ' + buscarUltimaVacunacion(lista)
        );
    }
    console.log('Total de mascotas en simulación del día: ' + resultadoSimulacion.ordenAtencion.length + '\n');

    console.log('SECCIÓN 5 — BÚSQUEDA Y FACTURACIÓN');
    console.log('----------------------------------------------------');
    const servicioBuscado = 'Curación de herida';
    const encontrado = catalogo.buscarServicio(raizCatalogo, servicioBuscado);
    const ruta = catalogo.rutaDeServicio(raizCatalogo, servicioBuscado);
    console.log('Servicio encontrado:', encontrado);
    console.log('Ruta jerárquica:', ruta.join(' > '));

    const enRango = catalogo.serviciosEnRango(raizCatalogo, 50000, 150000);
    console.log('Servicios entre $50.000 y $150.000:');
    for (let i = 0; i < enRango.length; i++) {
        console.log('  * ' + enRango[i].nombre + ': $' + enRango[i].precio);
    }

    const totalBruto = catalogo.calcularTotalBruto(raizCatalogo);
    const totalPaquete = catalogo.precioPaquete(raizCatalogo);
    console.log('Valor original del paquete completo: $' + totalBruto);
    console.log('Valor paquete con descuento único del 10%: $' + totalPaquete);
    console.log('\n====================================================');
}

if (require.main === module) {
    ejecutarDemo();
}

module.exports = {
    ejecutarDemo: ejecutarDemo
};
