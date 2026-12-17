const Recepcion = require('./Recepcion');
const Editor = require('./Editor');

function formatearHora(minutosTotales) {
    let horas = Math.floor(minutosTotales / 60);
    let minutos = minutosTotales % 60;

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

function ejecutarSimulacion() {
    const recepcion = new Recepcion();
    const editor = new Editor();

    // Registro de 7 mascotas con hora de llegada (en minutos desde las 00:00),
    // prioridad de urgencia y motivo de atención.
    const llegadas = [
        { nombre: 'Firulais', urgencia: false, horaLlegada: 480, duracion: 15, atencion: 'Vacunación antirrábica' },
        { nombre: 'Luna', urgencia: true, horaLlegada: 485, duracion: 20, atencion: 'Curación de herida' },
        { nombre: 'Max', urgencia: false, horaLlegada: 490, duracion: 15, atencion: 'Control de peso' },
        { nombre: 'Rocky', urgencia: true, horaLlegada: 495, duracion: 25, atencion: 'Dificultad respiratoria' },
        { nombre: 'Milo', urgencia: false, horaLlegada: 500, duracion: 15, atencion: 'Limpieza dental' },
        { nombre: 'Nala', urgencia: true, horaLlegada: 505, duracion: 20, atencion: 'Fractura en pata' },
        { nombre: 'Toby', urgencia: false, horaLlegada: 510, duracion: 15, atencion: 'Desparasitación' }
    ];

    console.log('=== INICIO DE SIMULACIÓN VETERINARIA PATITAS ===');
    console.log('Registrando mascotas en recepción...\n');

    for (let i = 0; i < llegadas.length; i++) {
        let paciente = llegadas[i];
        recepcion.registrar(paciente, paciente.urgencia);

        let tipoPrioridad = 'General';
        if (paciente.urgencia === true) {
            tipoPrioridad = 'Urgencia';
        }

        console.log(
            '- Registrado: ' + paciente.nombre +
            ' | Prioridad: ' + tipoPrioridad +
            ' | Llegada: ' + formatearHora(paciente.horaLlegada)
        );
    }

    console.log('\nTotal en sala de espera: ' + recepcion.tamaño());
    console.log('\n=== ORDEN DE ATENCIÓN ===');

    let relojActual = 480; // 08:00
    let ordenAtencion = [];
    let numeroTurno = 1;

    while (recepcion.tamaño() > 0) {
        let mascotaActual = recepcion.llamarSiguiente();

        if (mascotaActual !== null) {
            if (relojActual < mascotaActual.horaLlegada) {
                relojActual = mascotaActual.horaLlegada;
            }

            let horaAtencion = relojActual;
            let tiempoEspera = horaAtencion - mascotaActual.horaLlegada;

            // Simular un error de registro en el turno 3: se registra la atención en una mascota equivocada
            if (numeroTurno === 3) {
                let mascotaEquivocada = 'Firulais';
                console.log(
                    '\n[!] Error detectado en turno ' + numeroTurno +
                    ': se registró "' + mascotaActual.atencion + '" a ' + mascotaEquivocada +
                    ' en lugar de ' + mascotaActual.nombre + '.'
                );
                editor.agregar(mascotaEquivocada, mascotaActual.atencion);
                editor.deshacer();
                console.log('[✓] Error corregido con deshacer(). Registrando en ' + mascotaActual.nombre + '...\n');
            }

            editor.agregar(mascotaActual.nombre, mascotaActual.atencion);

            let tipo = 'General';
            if (mascotaActual.urgencia === true) {
                tipo = 'Urgencia';
            }

            let registroTurno = {
                turno: numeroTurno,
                nombre: mascotaActual.nombre,
                urgencia: mascotaActual.urgencia,
                horaAtencion: formatearHora(horaAtencion),
                tiempoEspera: tiempoEspera,
                atencion: mascotaActual.atencion
            };

            ordenAtencion.push(registroTurno);

            console.log(
                'Turno ' + numeroTurno + ': ' + mascotaActual.nombre +
                ' (' + tipo + ')' +
                ' | Hora atención: ' + registroTurno.horaAtencion +
                ' | Espera: ' + tiempoEspera + ' min' +
                ' | Atención: ' + mascotaActual.atencion
            );

            relojActual = relojActual + mascotaActual.duracion;
            numeroTurno = numeroTurno + 1;
        }
    }

    // Manejo de recepción vacía
    console.log('\n=== VERIFICACIÓN DE RECEPCIÓN VACÍA ===');
    let siguienteEnVacia = recepcion.llamarSiguiente();
    if (siguienteEnVacia === null) {
        console.log('Recepción vacía: no hay más mascotas por atender (llamarSiguiente() devolvió null).');
    }

    // Historial final de cada mascota
    console.log('\n=== HISTORIAL CLÍNICO FINAL POR MASCOTA ===');
    let historialesFinales = {};
    for (let i = 0; i < llegadas.length; i++) {
        let nombreMascota = llegadas[i].nombre;
        let historial = editor.mostrarHistorial(nombreMascota);
        historialesFinales[nombreMascota] = historial;
        console.log('- ' + nombreMascota + ': ' + JSON.stringify(historial));
    }

    return {
        ordenAtencion: ordenAtencion,
        historialesFinales: historialesFinales,
        recepcionVacia: siguienteEnVacia === null
    };
}

if (require.main === module) {
    ejecutarSimulacion();
}

module.exports = {
    ejecutarSimulacion: ejecutarSimulacion,
    formatearHora: formatearHora
};
