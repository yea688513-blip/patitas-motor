const RegistroClinico = require('./dominio/RegistroClinico');

function crearRegistroInicial() {
    const registro = new RegistroClinico();

    registro.registrarAtencion('Lola', {
        fecha: '02/02',
        motivo: 'Vacunación',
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
        fecha: '10/03',
        motivo: 'Revisión de piel',
        veterinario: 'Dr. Gómez',
        costo: 75000
    });
    registro.registrarAtencion('Toby', {
        fecha: '18/04',
        motivo: 'Desparasitación',
        veterinario: 'Dra. Ríos',
        costo: 50000
    });
    registro.registrarAtencion('Toby', {
        fecha: '05/06',
        motivo: 'Curación de herida',
        veterinario: 'Dr. Gómez',
        costo: 140000
    });

    registro.registrarAtencion('Mía', {
        fecha: '01/02',
        motivo: 'Vacunación triple',
        veterinario: 'Dra. Ríos',
        costo: 95000
    });
    registro.registrarAtencion('Mía', {
        fecha: '12/04',
        motivo: 'Vacunación antirrábica',
        veterinario: 'Dra. Ríos',
        costo: 85000
    });
    registro.registrarAtencion('Mía', {
        fecha: '25/05',
        motivo: 'Control dental',
        veterinario: 'Dr. Gómez',
        costo: 100000
    });

    return registro;
}

function buscarUltimaVacunacion(listaHistorial) {
    if (listaHistorial === null || listaHistorial === undefined) {
        return 'sin registro';
    }

    let ultimaVacuna = null;

    listaHistorial.recorrer(function (atencion) {
        if (atencion !== null && typeof atencion.motivo === 'string') {
            if (atencion.motivo.toLowerCase().indexOf('vacuna') !== -1) {
                ultimaVacuna = atencion;
            }
        }
    });

    if (ultimaVacuna === null) {
        return 'sin registro';
    }

    return ultimaVacuna.fecha + ' - ' + ultimaVacuna.motivo;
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
