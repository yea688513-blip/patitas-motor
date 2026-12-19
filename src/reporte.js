const RegistroClinico = require('./dominio/RegistroClinico');

function crearRegistroInicial() {
    const registro = new RegistroClinico();

    registro.registrarAtencion('Lola', {
        fecha: '02/02',
        motivo: 'Vacunación anual',
        veterinario: 'Dra. Ríos',
        costo: 85000
    });
    registro.registrarAtencion('Lola', {
        fecha: '15/03',
        motivo: 'Control de peso',
        veterinario: 'Dr. Gómez',
        costo: 40000
    });
    registro.registrarAtencion('Lola', {
        fecha: '20/05',
        motivo: 'Limpieza dental',
        veterinario: 'Dra. Ríos',
        costo: 150000
    });

    registro.registrarAtencion('Toby', {
        fecha: '10/01',
        motivo: 'Consulta por cojera',
        veterinario: 'Dr. Gómez',
        costo: 60000
    });
    registro.registrarAtencion('Toby', {
        fecha: '12/01',
        motivo: 'Radiografía de pata',
        veterinario: 'Dr. Gómez',
        costo: 120000
    });
    registro.registrarAtencion('Toby', {
        fecha: '05/04',
        motivo: 'Vacunación anual',
        veterinario: 'Dra. Ríos',
        costo: 85000
    });

    registro.registrarAtencion('Mía', {
        fecha: '18/02',
        motivo: 'Esterilización',
        veterinario: 'Dra. Ríos',
        costo: 280000
    });
    registro.registrarAtencion('Mía', {
        fecha: '25/02',
        motivo: 'Control posquirúrgico',
        veterinario: 'Dra. Ríos',
        costo: 0
    });

    return registro;
}

function esVacunacion(atencion) {
    if (atencion === null || typeof atencion !== 'object' || typeof atencion.motivo !== 'string') {
        return false;
    }

    return atencion.motivo.toLowerCase().indexOf('vacuna') !== -1;
}

function convertirFechaANumero(fechaTexto) {
    if (typeof fechaTexto !== 'string') {
        return null;
    }

    const partes = fechaTexto.split('/');
    if (partes.length !== 2) {
        return null;
    }

    const dia = Number(partes[0]);
    const mes = Number(partes[1]);
    if (Number.isNaN(dia) || Number.isNaN(mes)) {
        return null;
    }

    return mes * 100 + dia;
}

function esFechaPosterior(fechaCandidata, fechaActual) {
    const valorCandidata = convertirFechaANumero(fechaCandidata);
    const valorActual = convertirFechaANumero(fechaActual);

    if (valorCandidata === null || valorActual === null) {
        return false;
    }

    return valorCandidata > valorActual;
}

function buscarUltimaVacunacion(listaHistorial) {
    if (listaHistorial === null || listaHistorial === undefined || listaHistorial.estaVacia()) {
        return 'sin registro';
    }

    let mejorVacuna = listaHistorial.buscarUltimo(esVacunacion);
    if (mejorVacuna === null) {
        return 'sin registro';
    }

    let otraMasReciente = listaHistorial.buscar(function (atencion) {
        return esVacunacion(atencion) && esFechaPosterior(atencion.fecha, mejorVacuna.fecha);
    });

    while (otraMasReciente !== null) {
        mejorVacuna = otraMasReciente;
        otraMasReciente = listaHistorial.buscar(function (atencion) {
            return esVacunacion(atencion) && esFechaPosterior(atencion.fecha, mejorVacuna.fecha);
        });
    }

    return mejorVacuna.fecha + ' - ' + mejorVacuna.motivo;
}

function generarReporte(registro) {
    const registroUsado = registro || crearRegistroInicial();
    const mascotas = registroUsado.obtenerMascotas();
    const resumen = [];

    console.log('=== REPORTE CLÍNICO PATITAS V0.1 ===');

    for (let i = 0; i < mascotas.length; i++) {
        const mascota = mascotas[i];
        const lista = registroUsado.obtenerLista(mascota);
        const historial = lista.aArreglo();
        const numeroAtenciones = lista.obtenerTamano();

        let costoAcumulado = 0;
        lista.recorrer(function (atencion) {
            costoAcumulado = costoAcumulado + atencion.costo;
        });

        const ultimaVacunacion = buscarUltimaVacunacion(lista);

        console.log('\nMascota: ' + mascota);
        console.log('Número de atenciones: ' + numeroAtenciones);
        console.log('Costo acumulado: $' + costoAcumulado);
        console.log('Última vacunación: ' + ultimaVacunacion);
        console.log('Historial:');

        lista.recorrer(function (atencion, indice) {
            console.log(
                '  ' + (indice + 1) + '. ' +
                atencion.fecha + ' | ' +
                atencion.motivo + ' | ' +
                atencion.veterinario + ' | $' +
                atencion.costo
            );
        });

        resumen.push({
            mascota: mascota,
            numeroAtenciones: numeroAtenciones,
            costoAcumulado: costoAcumulado,
            ultimaVacunacion: ultimaVacunacion,
            historial: historial
        });
    }

    return resumen;
}

if (require.main === module) {
    generarReporte();
}

module.exports = {
    crearRegistroInicial: crearRegistroInicial,
    buscarUltimaVacunacion: buscarUltimaVacunacion,
    generarReporte: generarReporte
};
