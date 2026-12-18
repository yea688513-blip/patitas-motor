const Cola = require('../estructuras/Cola');

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        let esUrgencia = false;

        if (turno !== null && typeof turno === 'object') {
            if (turno.urgencia === true || turno.tipo === 'Urgencia') {
                esUrgencia = true;
            }
        }

        if (esUrgencia === true) {
            this.urgencias.encolar(turno);
        } else {
            this.generales.encolar(turno);
        }
    }

    registrar(mascota, urgencia) {
        if (urgencia === true) {
            this.urgencias.encolar(mascota);
        } else {
            this.generales.encolar(mascota);
        }
    }

    llamarSiguiente() {
        if (this.urgencias.estaVacia() === false) {
            return this.urgencias.desencolar();
        } else if (this.generales.estaVacia() === false) {
            return this.generales.desencolar();
        } else {
            return null;
        }
    }

    verSiguiente() {
        if (this.urgencias.estaVacia() === false) {
            return this.urgencias.verFrente();
        } else if (this.generales.estaVacia() === false) {
            return this.generales.verFrente();
        } else {
            return null;
        }
    }

    tamaño() {
        return this.urgencias.tamano() + this.generales.tamano();
    }

    tamano() {
        return this.tamaño();
    }
}

module.exports = Recepcion;
