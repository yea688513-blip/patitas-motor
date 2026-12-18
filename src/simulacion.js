const Recepcion = require('./dominio/Recepcion');
const Editor = require('./dominio/Editor');

function formatearHora(minutosTotales) {
    const horas = Math.floor(minutosTotales / 60);
    const minutos = minutosTotales % 60;

    let textoHoras = String(horas);
    if (horas < 10) {
        textoHoras = '0' + textoHoras;
    }

    let textoMinutos = String(minutos);
    if (minutos < 10) {
        textoMinutos = '0' + textoMinutos;
    }

    return textoHoras + ':' + textoMinutos;
}

function obtenerTurnosOriginales() {
    return [
        { mascota: 'Toby', urgencia: false, tipo: 'General', horaLlegada: 480, motivo: 'Control de vacunas' },
        { mascota: 'Max', urgencia: false, tipo: 'General', horaLlegada: 485, motivo: 'Revisión de piel' },
        { mascota: 'Luna', urgencia: true, tipo: 'Urgencia', horaLlegada: 490, motivo: 'Intoxicación' },
        { mascota: 'Simón', urgencia: false, tipo: 'General', horaLlegada: 500, motivo: 'Corte de uñas' },
        { mascota: 'Kira', urgencia: true, tipo: 'Urgencia', horaLlegada: 505, motivo: 'Herida en pata' },
        { mascota: 'Nala', urgencia: false, tipo: 'General', horaLlegada: 520, motivo: 'Desparasitación' },
        { mascota: 'Rocky', urgencia: true, tipo: 'Urgencia', horaLlegada: 540, motivo: 'Dificultad para respirar' }
    ];
}

function ejecutarSimulacion() {
    const recepcion = new Recepcion();
    const editor = new Editor();
    const llegadas = obtenerTurnosOriginales();
    const duracionConsulta = 20;

    let indiceLlegada = 0;
    let relojActual = llegadas[0].horaLlegada;
    const ordenAtencion = [];
    let numeroTurno = 1;

    let sumaEsperaUrgencias = 0;
    let cantidadUrgencias = 0;
    let sumaEsperaGenerales = 0;
    let cantidadGenerales = 0;
    let errorSimuladoYCorregido = false;

    console.log('=== SIMULACIÓN DE RECEPCIÓN Y ATENCIÓN PATITAS V0.2 ===\n');

    while (indiceLlegada < llegadas.length || recepcion.tamano() > 0) {
        if (recepcion.tamano() === 0 && indiceLlegada < llegadas.length && relojActual < llegadas[indiceLlegada].horaLlegada) {
            relojActual = llegadas[indiceLlegada].horaLlegada;
        }

        while (indiceLlegada < llegadas.length && llegadas[indiceLlegada].horaLlegada <= relojActual) {
            const turnoLlegada = llegadas[indiceLlegada];
            recepcion.registrarLlegada(turnoLlegada);
            console.log(
                '[Llegada ' + formatearHora(turnoLlegada.horaLlegada) + '] ' +
                turnoLlegada.mascota + ' (' + turnoLlegada.tipo + ') - ' + turnoLlegada.motivo
            );
            indiceLlegada++;
        }

        const turnoActual = recepcion.llamarSiguiente();

        if (turnoActual !== null) {
            const horaInicio = relojActual;
            const horaFin = horaInicio + duracionConsulta;
            const tiempoEspera = horaInicio - turnoActual.horaLlegada;

            while (indiceLlegada < llegadas.length && llegadas[indiceLlegada].horaLlegada <= horaFin) {
                const turnoDuranteConsulta = llegadas[indiceLlegada];
                recepcion.registrarLlegada(turnoDuranteConsulta);
                console.log(
                    '[Llegada ' + formatearHora(turnoDuranteConsulta.horaLlegada) + '] ' +
                    turnoDuranteConsulta.mascota + ' (' + turnoDuranteConsulta.tipo + ') - ' + turnoDuranteConsulta.motivo
                );
                indiceLlegada++;
            }

            if (turnoActual.urgencia === true) {
                sumaEsperaUrgencias = sumaEsperaUrgencias + tiempoEspera;
                cantidadUrgencias++;
            } else {
                sumaEsperaGenerales = sumaEsperaGenerales + tiempoEspera;
                cantidadGenerales++;
            }

            if (numeroTurno === 2) {
                const mascotaEquivocada = 'Toby';
                console.log(
                    '\n[!] Error de recepcionista en turno ' + numeroTurno +
                    ': se registró "' + turnoActual.motivo + '" en ' + mascotaEquivocada +
                    ' en lugar de ' + turnoActual.mascota + '.'
                );
                editor.agregar(mascotaEquivocada, {
                    hora: formatearHora(horaInicio),
                    motivo: turnoActual.motivo,
                    tipo: turnoActual.tipo
                });
                editor.deshacer();
                errorSimuladoYCorregido = true;
                console.log('[✓] Error corregido con editor.deshacer(). Registrando en ' + turnoActual.mascota + '...\n');
            }

            editor.agregar(turnoActual.mascota, {
                hora: formatearHora(horaInicio),
                motivo: turnoActual.motivo,
                tipo: turnoActual.tipo
            });

            const detalle = {
                turno: numeroTurno,
                mascota: turnoActual.mascota,
                tipo: turnoActual.tipo,
                urgencia: turnoActual.urgencia,
                horaLlegada: formatearHora(turnoActual.horaLlegada),
                horaAtencion: formatearHora(horaInicio),
                horaFin: formatearHora(horaFin),
                tiempoEspera: tiempoEspera,
                motivo: turnoActual.motivo
            };

            ordenAtencion.push(detalle);
            relojActual = horaFin;
            numeroTurno++;
        }
    }

    console.log('\n=== REPORTE DE ORDEN DE ATENCIÓN ===');
    for (let i = 0; i < ordenAtencion.length; i++) {
        const item = ordenAtencion[i];
        console.log(
            'Turno ' + item.turno + ': ' + item.mascota +
            ' (' + item.tipo + ')' +
            ' | Llegada: ' + item.horaLlegada +
            ' | Inicio: ' + item.horaAtencion +
            ' | Fin: ' + item.horaFin +
            ' | Espera: ' + item.tiempoEspera + ' min' +
            ' | Motivo: ' + item.motivo
        );
    }

    let promedioUrgencias = 0;
    if (cantidadUrgencias > 0) {
        promedioUrgencias = Number((sumaEsperaUrgencias / cantidadUrgencias).toFixed(2));
    }

    let promedioGenerales = 0;
    if (cantidadGenerales > 0) {
        promedioGenerales = Number((sumaEsperaGenerales / cantidadGenerales).toFixed(2));
    }

    console.log('\nEspera promedio urgencias: ' + promedioUrgencias + ' min');
    console.log('Espera promedio consultas generales: ' + promedioGenerales + ' min');

    console.log('\n=== VALIDACIÓN DE RECEPCIÓN VACÍA ===');
    const intentoVacio = recepcion.llamarSiguiente();
    if (intentoVacio === null) {
        console.log('La sala de espera está vacía. No hay más mascotas por atender.');
    }

    console.log('\n=== HISTORIALES CLÍNICOS FINALES ===');
    const historialesFinales = {};
    for (let i = 0; i < llegadas.length; i++) {
        const nombre = llegadas[i].mascota;
        const historial = editor.mostrarHistorial(nombre);
        historialesFinales[nombre] = historial;
        console.log('- ' + nombre + ': ' + JSON.stringify(historial));
    }

    return {
        ordenAtencion: ordenAtencion,
        promedioUrgencias: promedioUrgencias,
        promedioGenerales: promedioGenerales,
        historialesFinales: historialesFinales,
        recepcionVacia: intentoVacio === null,
        errorCorregido: errorSimuladoYCorregido
    };
}

if (require.main === module) {
    ejecutarSimulacion();
}

module.exports = {
    ejecutarSimulacion: ejecutarSimulacion,
    formatearHora: formatearHora,
    obtenerTurnosOriginales: obtenerTurnosOriginales
};
